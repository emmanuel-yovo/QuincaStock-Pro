import { prisma } from '../services/prisma';
import { enqueueSyncAction } from './sync.repository';
import { v4 as uuidv4 } from 'uuid';

export interface CreatePurchaseItemInput {
  productId: string;
  quantityOrdered: Int;
  unitCost: number;
  discount?: number;
}

export interface CreatePurchaseInput {
  supplierId: string;
  userId: string;
  items: CreatePurchaseItemInput[];
  notes?: string;
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
}

export interface ReceivePurchaseItemInput {
  purchaseItemId: string;
  quantityReceived: number; // delta to add
}

export const purchaseRepository = {
  async getPurchases() {
    return prisma.purchase.findMany({
      orderBy: { date: 'desc' },
      include: {
        supplier: true,
        user: true,
      },
    });
  },

  async getPurchaseById(id: string) {
    return prisma.purchase.findUnique({
      where: { id },
      include: {
        supplier: true,
        user: true,
        items: {
          include: { product: true },
        },
        payments: true,
      },
    });
  },

  async createPurchase(data: CreatePurchaseInput) {
    return prisma.$transaction(async (tx) => {
      const operationId = uuidv4();
      const purchaseNumber = `ACH-${Date.now()}`;

      const purchase = await tx.purchase.create({
        data: {
          purchaseNumber,
          supplierId: data.supplierId,
          userId: data.userId,
          subtotal: data.subtotal,
          discount: data.discount,
          tax: data.tax,
          total: data.total,
          status: 'ORDERED',
          paymentStatus: 'UNPAID',
          notes: data.notes,
          operationId,
          items: {
            create: data.items.map((i) => ({
              productId: i.productId,
              quantityOrdered: i.quantityOrdered,
              quantityReceived: 0,
              unitCost: i.unitCost,
              discount: i.discount || 0,
              subtotal: i.quantityOrdered * i.unitCost - (i.discount || 0),
              operationId: uuidv4(),
            })),
          },
        },
        include: { items: true },
      });

      await enqueueSyncAction(tx as any, 'Purchase', purchase.id, 'INSERT', purchase);
      for (const item of purchase.items) {
        await enqueueSyncAction(tx as any, 'PurchaseItem', item.id, 'INSERT', item);
      }

      return purchase;
    });
  },

  async receivePurchase(
    purchaseId: string,
    itemsReceived: ReceivePurchaseItemInput[],
    userId: string,
  ) {
    return prisma.$transaction(async (tx) => {
      const purchase = await tx.purchase.findUnique({
        where: { id: purchaseId },
        include: { items: true },
      });

      if (!purchase) throw new Error('Achat introuvable');
      if (purchase.status === 'RECEIVED' || purchase.status === 'CANCELLED') {
        throw new Error('Cet achat ne peut plus être réceptionné.');
      }

      let allFullyReceived = true;
      let atLeastOneReceived = false;

      for (const input of itemsReceived) {
        if (input.quantityReceived <= 0) continue;

        const item = purchase.items.find((i) => i.id === input.purchaseItemId);
        if (!item) throw new Error(`Ligne d'achat ${input.purchaseItemId} introuvable`);

        const newReceived = item.quantityReceived + input.quantityReceived;
        if (newReceived > item.quantityOrdered) {
          throw new Error(
            `Quantité reçue supérieure à la quantité commandée pour le produit ${item.productId}`,
          );
        }

        atLeastOneReceived = true;

        // 1. Mettre à jour la ligne d'achat
        const updatedItem = await tx.purchaseItem.update({
          where: { id: item.id },
          data: {
            quantityReceived: newReceived,
            operationId: uuidv4(), // Nouvelle opération
          },
        });
        await enqueueSyncAction(tx as any, 'PurchaseItem', item.id, 'UPDATE', updatedItem);

        // 2. Récupérer le produit et son stock actuel
        const product = await tx.product.findUnique({ where: { id: item.productId } });
        if (!product) throw new Error('Produit introuvable');

        // 3. Créer le mouvement de stock
        const stockOpId = uuidv4();
        const movement = await tx.stockMovement.create({
          data: {
            productId: item.productId,
            type: 'PURCHASE',
            quantity: input.quantityReceived, // delta positif
            previousStock: product.stockCurrent,
            newStock: product.stockCurrent + input.quantityReceived,
            reason: `Réception de l'achat ${purchase.purchaseNumber}`,
            referenceType: 'PURCHASE',
            referenceId: purchase.id,
            userId,
            operationId: stockOpId,
          },
        });
        await enqueueSyncAction(tx as any, 'StockMovement', movement.id, 'INSERT', movement);

        // 4. Mettre à jour le stock du produit
        const updatedProduct = await tx.product.update({
          where: { id: product.id },
          data: {
            stockCurrent: product.stockCurrent + input.quantityReceived,
          },
        });
        await enqueueSyncAction(tx as any, 'Product', product.id, 'UPDATE', updatedProduct);

        if (newReceived < item.quantityOrdered) {
          allFullyReceived = false;
        }
      }

      // Vérifier les autres lignes non mentionnées dans la réception
      for (const item of purchase.items) {
        const input = itemsReceived.find((ir) => ir.purchaseItemId === item.id);
        const finalReceived = input
          ? item.quantityReceived + input.quantityReceived
          : item.quantityReceived;
        if (finalReceived < item.quantityOrdered) {
          allFullyReceived = false;
        }
      }

      if (!atLeastOneReceived) {
        throw new Error('Aucune quantité valide à réceptionner.');
      }

      const newStatus = allFullyReceived ? 'RECEIVED' : 'PARTIALLY_RECEIVED';
      const updatedPurchase = await tx.purchase.update({
        where: { id: purchaseId },
        data: {
          status: newStatus,
          operationId: uuidv4(),
        },
        include: { items: true },
      });
      await enqueueSyncAction(tx as any, 'Purchase', updatedPurchase.id, 'UPDATE', updatedPurchase);

      return updatedPurchase;
    });
  },

  async cancelPurchase(purchaseId: string) {
    return prisma.$transaction(async (tx) => {
      const purchase = await tx.purchase.findUnique({
        where: { id: purchaseId },
        include: { items: true },
      });
      if (!purchase) throw new Error('Achat introuvable');

      const hasReceived = purchase.items.some((i) => i.quantityReceived > 0);
      if (hasReceived) {
        throw new Error("Impossible d'annuler un achat ayant déjà eu des réceptions.");
      }

      const updated = await tx.purchase.update({
        where: { id: purchaseId },
        data: {
          status: 'CANCELLED',
          operationId: uuidv4(),
        },
      });
      await enqueueSyncAction(tx as any, 'Purchase', updated.id, 'UPDATE', updated);

      return updated;
    });
  },
};
