import { prisma } from '../services/prisma';
import { enqueueSyncAction } from './sync.repository';
import crypto from 'crypto';

export interface CreateSaleInput {
  saleNumber: string;
  userId: string;
  customerId?: string | null;
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  amountPaid: number;
  paymentMethod: string;
  items: {
    productId: string;
    quantity: number;
    unitPrice: number;
    discount: number;
    subTotal: number;
  }[];
  overrideCredit?: boolean;
}

export const saleRepository = {
  async createSaleTransaction(input: CreateSaleInput) {
    return prisma.$transaction(async (tx) => {
      const saleId = crypto.randomUUID();
      const operationId = crypto.randomUUID();

      // 1. Verify stock for all items
      for (const item of input.items) {
        const product = await tx.product.findUnique({
          where: { id: item.productId },
        });

        if (!product) {
          throw new Error(`Produit introuvable: ${item.productId}`);
        }

        if (product.stockCurrent < item.quantity) {
          throw new Error(
            `Stock insuffisant pour le produit: ${product.name} (Demande: ${item.quantity}, Disponible: ${product.stockCurrent})`,
          );
        }
      }

      // 1.5. Calcul du statut de paiement et vérification du crédit
      let paymentStatus = 'PAID';
      const debtAmount = input.total - input.amountPaid;
      if (debtAmount > 0) {
        paymentStatus = input.amountPaid > 0 ? 'PARTIAL' : 'UNPAID';
        
        if (!input.customerId) {
          throw new Error('Un client doit être sélectionné pour une vente à crédit.');
        }

        const customer = await tx.customer.findUnique({ where: { id: input.customerId } });
        if (!customer) throw new Error('Client introuvable');

        // Calculer la balance actuelle du client.
        const prevSales = await tx.sale.aggregate({
          where: { customerId: input.customerId, status: 'COMPLETED' },
          _sum: { total: true }
        });
        const prevPayments = await tx.payment.aggregate({
          where: { 
            status: 'COMPLETED',
            OR: [ { customerId: input.customerId }, { sale: { customerId: input.customerId } } ]
          },
          _sum: { amount: true }
        });
        
        const currentBalance = (prevSales._sum.total || 0) - (prevPayments._sum.amount || 0);
        const newBalance = currentBalance + debtAmount;

        // Si le client a une limite de crédit et que le nouveau solde la dépasse
        if (customer.creditLimit > 0 && newBalance > customer.creditLimit) {
          if (!input.overrideCredit) {
             throw new Error(`Limite de crédit dépassée (Nouveau solde: ${newBalance}, Limite: ${customer.creditLimit})`);
          } else {
             const auditLog = await tx.auditLog.create({
               data: {
                 userId: input.userId,
                 action: 'CREDIT_LIMIT_OVERRIDE',
                 entity: 'Sale',
                 entityId: saleId,
                 details: `Vente ${input.saleNumber}: Dépassement autorisé (Nouveau solde: ${newBalance}, Limite: ${customer.creditLimit})`
               }
             });
             await enqueueSyncAction(tx as any, 'AuditLog', auditLog.id, 'INSERT', auditLog);
          }
        }
      }

      // 2. Create Sale
      const sale = await tx.sale.create({
        data: {
          id: saleId,
          saleNumber: input.saleNumber,
          userId: input.userId,
          customerId: input.customerId,
          subtotal: input.subtotal,
          discount: input.discount,
          tax: input.tax,
          total: input.total,
          amountPaid: input.amountPaid,
          paymentMethod: input.paymentMethod,
          status: 'COMPLETED',
          paymentStatus: paymentStatus,
          operationId: operationId,
        },
      });

      await enqueueSyncAction(tx as any, 'Sale', sale.id, 'INSERT', sale);

      // 3. Create SaleItems and StockMovements
      for (const item of input.items) {
        const itemId = crypto.randomUUID();
        const itemOperationId = crypto.randomUUID();

        const saleItem = await tx.saleItem.create({
          data: {
            id: itemId,
            saleId: sale.id,
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            unitCost: product.pricePurchase, // <- Geler le coût unitaire
            discount: item.discount,
            subTotal: item.subTotal,
            operationId: itemOperationId,
          },
        });

        await enqueueSyncAction(tx as any, 'SaleItem', saleItem.id, 'INSERT', saleItem);

        // Fetch product again within tx to ensure we have latest stock for decrement
        const product = await tx.product.findUnique({ where: { id: item.productId } });
        if (!product) throw new Error(`Produit introuvable lors du mouvement: ${item.productId}`);

        const previousStock = product.stockCurrent;
        const newStock = previousStock - item.quantity;

        // Update product stock
        const updatedProduct = await tx.product.update({
          where: { id: item.productId },
          data: { stockCurrent: newStock },
        });

        await enqueueSyncAction(tx as any, 'Product', product.id, 'UPDATE', updatedProduct);

        // Create stock movement
        const movId = crypto.randomUUID();
        const movOperationId = crypto.randomUUID();
        const movement = await tx.stockMovement.create({
          data: {
            id: movId,
            productId: item.productId,
            type: 'SALE',
            quantity: -item.quantity, // Negative for sale
            previousStock,
            newStock,
            reason: `Vente ${input.saleNumber}`,
            referenceType: 'SALE',
            referenceId: sale.id,
            operationId: movOperationId,
            userId: input.userId,
          },
        });

        await enqueueSyncAction(tx as any, 'StockMovement', movement.id, 'INSERT', movement);
      }

      // 4. Create Payment if amount > 0
      if (input.amountPaid > 0) {
        const paymentId = crypto.randomUUID();
        const paymentOperationId = crypto.randomUUID();
        const payment = await tx.payment.create({
          data: {
            id: paymentId,
            saleId: sale.id,
            customerId: input.customerId,
            amount: input.amountPaid,
            method: input.paymentMethod,
            status: 'COMPLETED',
            receivedBy: input.userId,
            operationId: paymentOperationId,
          },
        });

        await enqueueSyncAction(tx as any, 'Payment', payment.id, 'INSERT', payment);

        // 5. Create CashMovement
        const cashMoveId = crypto.randomUUID();
        const cashMoveOpId = crypto.randomUUID();
        const cashMovement = await tx.cashMovement.create({
          data: {
            id: cashMoveId,
            type: 'SALE',
            amount: input.amountPaid,
            referenceType: 'SALE_PAYMENT',
            referenceId: payment.id,
            userId: input.userId,
            description: `Paiement Vente ${input.saleNumber}`,
            operationId: cashMoveOpId
          }
        });
        await enqueueSyncAction(tx as any, 'CashMovement', cashMovement.id, 'INSERT', cashMovement);
      }

        const audit = await tx.auditLog.create({
          data: {
            userId: input.userId,
            action: 'SALE_CREATE',
            entity: 'Sale',
            entityId: sale.id,
            details: `Vente ${sale.saleNumber} créée (${sale.total} F)`
          }
        });
        await enqueueSyncAction(tx as any, 'AuditLog', audit.id, 'INSERT', audit);

        return sale;
    });
  },

  async listSales(filters?: {
    startDate?: Date;
    endDate?: Date;
    userId?: string;
    customerId?: string;
  }) {
    const where: any = {};
    if (filters?.startDate || filters?.endDate) {
      where.date = {};
      if (filters.startDate) where.date.gte = filters.startDate;
      if (filters.endDate) where.date.lte = filters.endDate;
    }
    if (filters?.userId) where.userId = filters.userId;
    if (filters?.customerId) where.customerId = filters.customerId;

    return prisma.sale.findMany({
      where,
      include: {
        user: { select: { id: true, name: true } },
        customer: { select: { id: true, name: true } },
        payment: true,
      },
      orderBy: { date: 'desc' },
      take: 50,
    });
  },

  async getSaleById(saleId: string) {
    return prisma.sale.findUnique({
      where: { id: saleId },
      include: {
        items: {
          include: {
            product: { select: { id: true, name: true, sku: true } },
          },
        },
        user: { select: { id: true, name: true } },
        customer: { select: { id: true, name: true } },
        payment: true,
      },
    });
  },
};
