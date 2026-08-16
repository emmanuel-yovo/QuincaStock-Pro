import { prisma } from '../services/prisma';
import { enqueueSyncAction } from './sync.repository';
import { v4 as uuidv4 } from 'uuid';

export interface CreateSupplierPaymentInput {
  supplierId: string;
  purchaseId?: string;
  amount: number;
  paymentMethod: string;
  reference?: string;
  userId: string;
}

export const supplierPaymentRepository = {
  async getPayments(supplierId?: string) {
    const where = supplierId ? { supplierId } : {};
    return prisma.supplierPayment.findMany({
      where,
      orderBy: { date: 'desc' },
      include: {
        supplier: true,
        purchase: true,
        user: true,
      },
    });
  },

  async createPayment(data: CreateSupplierPaymentInput) {
    return prisma.$transaction(async (tx) => {
      const operationId = uuidv4();

      const payment = await tx.supplierPayment.create({
        data: {
          supplierId: data.supplierId,
          purchaseId: data.purchaseId,
          amount: data.amount,
          paymentMethod: data.paymentMethod,
          reference: data.reference,
          userId: data.userId,
          operationId,
        },
      });
      await enqueueSyncAction(tx as any, 'SupplierPayment', payment.id, 'INSERT', payment);

      // Si le paiement est lié à un achat spécifique, on peut mettre à jour le statut de paiement
      if (data.purchaseId) {
        const purchase = await tx.purchase.findUnique({
          where: { id: data.purchaseId },
          include: { payments: true },
        });

        if (purchase) {
          const totalPaid =
            purchase.payments.reduce((sum, p) => sum + p.amount, 0) + payment.amount;
          let paymentStatus = 'UNPAID';
          if (totalPaid >= purchase.total) {
            paymentStatus = 'PAID';
          } else if (totalPaid > 0) {
            paymentStatus = 'PARTIAL';
          }

          const updatedPurchase = await tx.purchase.update({
            where: { id: data.purchaseId },
            data: {
              paymentStatus,
              operationId: uuidv4(),
            },
          });
          await enqueueSyncAction(
            tx as any,
            'Purchase',
            updatedPurchase.id,
            'UPDATE',
            updatedPurchase,
          );
        }
      }

      // 6. Generate CashMovement
      const cashMoveId = uuidv4();
      const cashMovement = await tx.cashMovement.create({
        data: {
          id: cashMoveId,
          type: 'PURCHASE_PAYMENT',
          amount: data.amount,
          referenceType: 'PURCHASE_PAYMENT',
          referenceId: payment.id,
          userId: data.userId,
          description: `Paiement fournisseur`,
          operationId: uuidv4(),
        },
      });
      await enqueueSyncAction(tx as any, 'CashMovement', cashMovement.id, 'INSERT', cashMovement);

      return payment;
    });
  },
};
