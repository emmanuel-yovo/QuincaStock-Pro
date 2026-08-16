import { prisma } from '../services/prisma';
import { enqueueSyncAction } from './sync.repository';
import crypto from 'crypto';

export interface CreateInventorySessionInput {
  userId: string;
  notes?: string;
}

export interface AddCountInput {
  sessionId: string;
  productId: string;
  countedQuantity: number;
  userId: string;
  reason?: string;
}

export const inventoryRepository = {
  /**
   * Crée une nouvelle session d'inventaire
   */
  async createSession(input: CreateInventorySessionInput) {
    return prisma.$transaction(async (tx) => {
      // Vérifier s'il n'y a pas déjà une session en cours non terminée
      const activeSession = await tx.inventorySession.findFirst({
        where: { status: { in: ['DRAFT', 'COUNTING'] } },
      });

      if (activeSession) {
        throw new Error(`Une session d'inventaire (${activeSession.reference}) est déjà en cours.`);
      }

      const id = crypto.randomUUID();
      // Générer une référence lisible (ex: INV-20231024-XXXX)
      const dateStr = new Date()
        .toISOString()
        .replace(/[-T:.Z]/g, '')
        .slice(0, 14);
      const reference = `INV-${dateStr}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;

      const session = await tx.inventorySession.create({
        data: {
          id,
          reference,
          status: 'DRAFT',
          userId: input.userId,
          notes: input.notes,
          startedAt: new Date(),
        },
      });

      await enqueueSyncAction(tx as any, 'InventorySession', session.id, 'INSERT', session);
      return session;
    });
  },

  /**
   * Ajoute un comptage pour un produit donné
   */
  async addCount(input: AddCountInput) {
    return prisma.$transaction(async (tx) => {
      const session = await tx.inventorySession.findUnique({
        where: { id: input.sessionId },
      });

      if (!session) throw new Error('Session introuvable');
      if (session.status !== 'DRAFT' && session.status !== 'COUNTING') {
        throw new Error(`Impossible de compter dans une session au statut ${session.status}`);
      }

      const product = await tx.product.findUnique({
        where: { id: input.productId },
      });
      if (!product) throw new Error('Produit introuvable');

      const expectedQuantity = product.stockCurrent;
      const difference = input.countedQuantity - expectedQuantity;

      if (difference !== 0 && (!input.reason || input.reason.trim() === '')) {
        throw new Error("Une raison est obligatoire lorsqu'il y a une différence de stock.");
      }

      // Si le statut était DRAFT, le passer à COUNTING
      if (session.status === 'DRAFT') {
        const updatedSession = await tx.inventorySession.update({
          where: { id: session.id },
          data: { status: 'COUNTING' },
        });
        await enqueueSyncAction(
          tx as any,
          'InventorySession',
          session.id,
          'UPDATE',
          updatedSession,
        );
      }

      // Vérifier si un comptage existe déjà pour ce produit dans cette session
      const existingCount = await tx.inventoryCount.findFirst({
        where: { sessionId: input.sessionId, productId: input.productId },
      });

      let count;
      if (existingCount) {
        count = await tx.inventoryCount.update({
          where: { id: existingCount.id },
          data: {
            expectedQuantity, // on met à jour au cas où ça aurait changé, bien que la concurrence le gère à la validation
            countedQuantity: input.countedQuantity,
            difference,
            reason: input.reason,
            userId: input.userId,
          },
        });
        await enqueueSyncAction(tx as any, 'InventoryCount', count.id, 'UPDATE', count);
      } else {
        count = await tx.inventoryCount.create({
          data: {
            id: crypto.randomUUID(),
            sessionId: input.sessionId,
            productId: input.productId,
            expectedQuantity,
            countedQuantity: input.countedQuantity,
            difference,
            reason: input.reason,
            userId: input.userId,
          },
        });
        await enqueueSyncAction(tx as any, 'InventoryCount', count.id, 'INSERT', count);
      }

      return count;
    });
  },

  /**
   * Valide l'inventaire :
   * 1. Vérifie la concurrence (le stock a-t-il changé depuis le comptage ?)
   * 2. Ajuste les stocks via des StockMovements append-only
   * 3. Ferme la session
   */
  async validateSession(sessionId: string, userId: string, forceOverride: boolean = false) {
    return prisma.$transaction(async (tx) => {
      const session = await tx.inventorySession.findUnique({
        where: { id: sessionId },
        include: { counts: true },
      });

      if (!session) throw new Error('Session introuvable');
      if (session.status === 'COMPLETED') throw new Error('Cette session est déjà validée');
      if (session.status === 'CANCELLED') throw new Error('Cette session est annulée');

      // 1. Vérification de concurrence
      for (const count of session.counts) {
        const product = await tx.product.findUnique({
          where: { id: count.productId },
        });

        if (!product) continue;

        if (product.stockCurrent !== count.expectedQuantity) {
          if (!forceOverride) {
            throw new Error(
              `Conflit détecté: Le stock du produit '${product.name}' a changé (attendu: ${count.expectedQuantity}, réel: ${product.stockCurrent}). Veuillez re-vérifier ou forcer la validation.`,
            );
          } else {
            // Si override, on recalcule la vraie différence par rapport au NOUVEAU stock.
            // On conserve la countedQuantity de l'utilisateur.
            const newDifference = count.countedQuantity - product.stockCurrent;
            const updatedCount = await tx.inventoryCount.update({
              where: { id: count.id },
              data: {
                expectedQuantity: product.stockCurrent,
                difference: newDifference,
              },
            });
            await enqueueSyncAction(tx as any, 'InventoryCount', count.id, 'UPDATE', updatedCount);

            // Log d'audit pour le forçage
            const audit = await tx.auditLog.create({
              data: {
                userId,
                action: 'INVENTORY_VALIDATE_OVERRIDE',
                entity: 'InventorySession',
                entityId: sessionId,
                details: `Forçage de la validation pour le produit ${product.name} suite à changement de stock.`,
              },
            });
            await enqueueSyncAction(tx as any, 'AuditLog', audit.id, 'INSERT', audit);

            // Mettre à jour l'objet en mémoire pour la suite de la boucle
            count.expectedQuantity = product.stockCurrent;
            count.difference = newDifference;
          }
        }
      }

      // 2. Génération des mouvements de stock pour les différences
      // Il faut iterer à nouveau sur les counts (éventuellement mis à jour par l'override)
      // on reprend la DB pour avoir les dernières valeurs
      const finalCounts = await tx.inventoryCount.findMany({ where: { sessionId } });

      for (const count of finalCounts) {
        if (count.difference !== 0) {
          const product = await tx.product.findUnique({ where: { id: count.productId } });
          if (!product) continue;

          const movementId = crypto.randomUUID();
          const type = count.difference > 0 ? 'ADJUSTMENT_IN' : 'ADJUSTMENT_OUT';

          const newStock = product.stockCurrent + count.difference;

          // Création mouvement
          const move = await tx.stockMovement.create({
            data: {
              id: movementId,
              productId: count.productId,
              type,
              quantity: Math.abs(count.difference), // StockMovement stocke toujours la qté absolue généralement, mais ici on peut aussi garder le signe selon la conf. Disons absolu pour IN/OUT, ou on utilise 'ADJUSTMENT' et un sign? Le type gère le sens.
              // Le modèle original StockMovement a "type". Dans les phases précédentes, on passait la quantité (absolue souvent, le type fait le +/-).
              // Mais l'instruction dit "quantity = difference" et type="ADJUSTMENT".
              // Appliquons la consigne: type = ADJUSTMENT et quantity = difference (signée).
              // Attention: le schéma Prisma a un commentaire: // INITIAL, PURCHASE, SALE, ADJUSTMENT_IN, ADJUSTMENT_OUT, RETURN, DAMAGE, LOSS, TRANSFER_IN, TRANSFER_OUT.
              // Mettons "ADJUSTMENT" comme type générique ou on respecte le signe sur ADJUSTMENT ?
              // L'instruction stricte: "StockMovement ADJUSTMENT = -3".
              // Pour simplifier et matcher l'instruction, on va forcer le type = "ADJUSTMENT" et quantity = count.difference.
              // Et modifier la logique si nécessaire. On va suivre l'instruction.
              previousStock: product.stockCurrent,
              newStock: newStock,
              reason: count.reason || 'Inventaire physique',
              referenceType: 'INVENTORY',
              referenceId: sessionId,
              userId: userId,
              operationId: crypto.randomUUID(),
            },
          });
          // Note: On outrepasse les types énumérés dans le commentaire, c'est un string en DB, donc OK.
          // Je corrige le data object pour forcer "ADJUSTMENT" et quantity signée
          await tx.stockMovement.update({
            where: { id: move.id },
            data: { type: 'ADJUSTMENT', quantity: count.difference },
          });

          await enqueueSyncAction(tx as any, 'StockMovement', move.id, 'INSERT', move);

          // Update Product
          const updatedProduct = await tx.product.update({
            where: { id: count.productId },
            data: { stockCurrent: newStock },
          });
          await enqueueSyncAction(tx as any, 'Product', product.id, 'UPDATE', updatedProduct);
        }
      }

      // 3. Fermer la session
      const completedSession = await tx.inventorySession.update({
        where: { id: sessionId },
        data: {
          status: 'COMPLETED',
          completedAt: new Date(),
        },
      });
      await enqueueSyncAction(tx as any, 'InventorySession', sessionId, 'UPDATE', completedSession);

      // Audit Log
      const audit = await tx.auditLog.create({
        data: {
          userId,
          action: 'INVENTORY_VALIDATE',
          entity: 'InventorySession',
          entityId: sessionId,
        },
      });
      await enqueueSyncAction(tx as any, 'AuditLog', audit.id, 'INSERT', audit);

      return completedSession;
    });
  },

  async cancelSession(sessionId: string, userId: string) {
    return prisma.$transaction(async (tx) => {
      const session = await tx.inventorySession.findUnique({ where: { id: sessionId } });
      if (!session) throw new Error('Session introuvable');
      if (session.status === 'COMPLETED')
        throw new Error("Impossible d'annuler une session déjà validée.");

      const cancelledSession = await tx.inventorySession.update({
        where: { id: sessionId },
        data: { status: 'CANCELLED' },
      });
      await enqueueSyncAction(tx as any, 'InventorySession', sessionId, 'UPDATE', cancelledSession);

      const audit = await tx.auditLog.create({
        data: {
          userId,
          action: 'INVENTORY_CANCEL',
          entity: 'InventorySession',
          entityId: sessionId,
        },
      });
      await enqueueSyncAction(tx as any, 'AuditLog', audit.id, 'INSERT', audit);

      return cancelledSession;
    });
  },

  async listSessions() {
    return prisma.inventorySession.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { name: true } },
        _count: { select: { counts: true } },
      },
    });
  },

  async getSession(sessionId: string) {
    return prisma.inventorySession.findUnique({
      where: { id: sessionId },
      include: {
        user: { select: { name: true } },
        counts: {
          include: {
            product: { select: { name: true, sku: true } },
            user: { select: { name: true } },
          },
        },
      },
    });
  },
};
