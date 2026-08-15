import { prisma } from '../services/prisma';
import { enqueueSyncAction } from './sync.repository';
import { v4 as uuidv4 } from 'uuid';

export interface CreateCustomerPaymentInput {
  customerId: string;
  saleId?: string;
  amount: number;
  paymentMethod: string;
  reference?: string;
  userId: string;
}

export class CustomerPaymentRepository {
  async createPayment(data: CreateCustomerPaymentInput) {
    return prisma.$transaction(async (tx) => {
      const paymentId = uuidv4();
      const operationId = uuidv4();

      const payment = await tx.payment.create({
        data: {
          id: paymentId,
          customerId: data.customerId,
          saleId: data.saleId,
          amount: data.amount,
          method: data.paymentMethod,
          reference: data.reference,
          receivedBy: data.userId,
          operationId
        }
      });

      await enqueueSyncAction(tx as any, 'Payment', payment.id, 'INSERT', payment);

      // Si le paiement est lié à une vente spécifique, on met à jour son statut
      if (data.saleId) {
        const sale = await tx.sale.findUnique({
          where: { id: data.saleId },
          include: { payments: true }
        });

        if (sale) {
          const totalPaid = sale.payments.reduce((sum, p) => sum + p.amount, 0) + payment.amount;
          let paymentStatus = 'UNPAID';
          if (totalPaid >= sale.total) {
            paymentStatus = 'PAID';
          } else if (totalPaid > 0) {
            paymentStatus = 'PARTIAL';
          }

          const updatedSale = await tx.sale.update({
            where: { id: data.saleId },
            data: {
              paymentStatus,
              operationId: uuidv4()
            }
          });
          
          await enqueueSyncAction(tx as any, 'Sale', updatedSale.id, 'UPDATE', updatedSale);
        }
      }

      // Generate CashMovement
      if (data.amount > 0) {
        const cashMoveId = uuidv4();
        const cashMovement = await tx.cashMovement.create({
          data: {
            id: cashMoveId,
            type: 'SALE_PAYMENT', // Paiement client global ou sur vente
            amount: data.amount,
            referenceType: 'CUSTOMER_PAYMENT',
            referenceId: payment.id,
            userId: data.userId,
            description: `Paiement Client ${data.reference || ''}`,
            operationId: uuidv4()
          }
        });
        await enqueueSyncAction(tx as any, 'CashMovement', cashMovement.id, 'INSERT', cashMovement);
      }

      return payment;
    });
  }

  async list(customerId?: string) {
    const where = customerId ? { customerId } : {};
    return prisma.payment.findMany({
      where,
      orderBy: { date: 'desc' },
      include: {
        customer: true,
        sale: { select: { saleNumber: true, total: true } },
        user: { select: { name: true } }
      }
    });
  }
}

export const customerPaymentRepository = new CustomerPaymentRepository();
