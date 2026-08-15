import { prisma } from '../services/prisma';
import { Prisma } from '@prisma/client';
import { enqueueSyncAction } from './sync.repository';
import { randomUUID } from 'crypto';

export class StockRepository {
  /**
   * Crée un mouvement de stock et met à jour le cache (stockCurrent) dans une transaction atomique.
   */
  async createMovement(
    data: Omit<
      Prisma.StockMovementUncheckedCreateInput,
      'id' | 'operationId' | 'previousStock' | 'newStock'
    >,
  ) {
    return await prisma.$transaction(async (tx) => {
      // 1. Verrouiller le produit en lecture (si possible, SQLite n'a pas de SELECT FOR UPDATE, mais la transaction serialize l'accès)
      const product = await tx.product.findUnique({
        where: { id: data.productId },
      });

      if (!product) {
        throw new Error('Produit introuvable');
      }

      const previousStock = product.stockCurrent;
      const newStock = previousStock + data.quantity;

      // Générer une clé d'idempotence unique (UUID)
      const operationId = randomUUID();

      // 2. Créer le mouvement
      const movement = await tx.stockMovement.create({
        data: {
          ...data,
          previousStock,
          newStock,
          operationId,
        },
      });

      // 3. Mettre à jour le cache
      const updatedProduct = await tx.product.update({
        where: { id: product.id },
        data: { stockCurrent: newStock },
      });

      // 4. Ajouter à la SyncQueue (APPEND-ONLY, INSERT uniquement)
      await enqueueSyncAction(tx as any, 'StockMovement', movement.id, 'INSERT', movement);
      // Mettre à jour le produit dans SyncQueue pour maintenir le cache distant (optionnel mais utile si on veut afficher le cache sur les autres postes sans recalculer)
      await enqueueSyncAction(tx as any, 'Product', updatedProduct.id, 'UPDATE', updatedProduct);

      return movement;
    });
  }

  async listMovements(filters?: {
    productId?: string;
    type?: string;
    userId?: string;
    startDate?: Date;
    endDate?: Date;
  }) {
    const where: Prisma.StockMovementWhereInput = { deletedAt: null };

    if (filters?.productId) where.productId = filters.productId;
    if (filters?.type) where.type = filters.type;
    if (filters?.userId) where.userId = filters.userId;
    if (filters?.startDate || filters?.endDate) {
      where.date = {};
      if (filters.startDate) where.date.gte = filters.startDate;
      if (filters.endDate) where.date.lte = filters.endDate;
    }

    return await prisma.stockMovement.findMany({
      where,
      include: {
        product: true,
        user: true,
      },
      orderBy: { date: 'desc' },
    });
  }

  async getLowStockProducts() {
    return await prisma.product.findMany({
      where: {
        deletedAt: null,
        stockCurrent: {
          lte: prisma.product.fields.stockMin,
        },
      },
      include: {
        category: true,
        supplier: true,
      },
      orderBy: { stockCurrent: 'asc' },
    });
  }

  async getOutOfStockProducts() {
    return await prisma.product.findMany({
      where: {
        deletedAt: null,
        stockCurrent: {
          lte: 0,
        },
      },
      include: {
        category: true,
        supplier: true,
      },
      orderBy: { name: 'asc' },
    });
  }
}

export const stockRepository = new StockRepository();
