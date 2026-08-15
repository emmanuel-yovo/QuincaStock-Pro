import { Prisma } from '@prisma/client';
import { prisma } from '../services/prisma';
import { enqueueSyncAction } from './sync.repository';
import { v4 as uuidv4 } from 'uuid';

export class CustomerRepository {
  async create(data: Omit<Prisma.CustomerUncheckedCreateInput, 'id' | 'operationId' | 'createdAt' | 'updatedAt'>) {
    return prisma.$transaction(async (tx) => {
      // Générer le publicId séquentiel
      const today = new Date();
      const count = await tx.customer.count();
      const publicId = `CLI-${today.getFullYear()}${(today.getMonth() + 1).toString().padStart(2, '0')}-${(count + 1).toString().padStart(4, '0')}`;

      const customer = await tx.customer.create({
        data: {
          ...data,
          publicId,
          operationId: uuidv4()
        }
      });

      await enqueueSyncAction(tx as any, 'Customer', customer.id, 'INSERT', customer);
      return customer;
    });
  }

  async update(id: string, data: Partial<Prisma.CustomerUncheckedUpdateInput>) {
    return prisma.$transaction(async (tx) => {
      const customer = await tx.customer.update({
        where: { id },
        data: {
          ...data,
          operationId: uuidv4()
        }
      });

      await enqueueSyncAction(tx as any, 'Customer', customer.id, 'UPDATE', customer);
      return customer;
    });
  }

  async disable(id: string) {
    return this.update(id, { isActive: false });
  }

  async list() {
    // Calcul dynamique de la dette ? Non, pour la liste c'est lourd. 
    // Wait! In SQLite, we can aggregate.
    // Or we just get customers and their basic fields. We might need a separate call or a raw query.
    // Let's just fetch all, we can calculate balances on the fly if there aren't too many.
    return prisma.customer.findMany({
      where: { deletedAt: null },
      orderBy: { name: 'asc' }
    });
  }

  async getById(id: string) {
    return prisma.customer.findUnique({
      where: { id }
    });
  }

  async getBalance(id: string) {
    // Dette = Total ventes à crédit - Total paiements
    // Un paiement peut être lié à une vente (payment.saleId) ou global (payment.customerId)
    
    // Total des ventes (total)
    // Seules les ventes qui ont été faites par ce client.
    const sales = await prisma.sale.aggregate({
      where: { customerId: id, status: 'COMPLETED' },
      _sum: { total: true }
    });

    const payments = await prisma.payment.aggregate({
      where: { 
        status: 'COMPLETED',
        OR: [
          { customerId: id },
          { sale: { customerId: id } }
        ]
      },
      _sum: { amount: true }
    });

    const totalSales = sales._sum.total || 0;
    const totalPayments = payments._sum.amount || 0;

    return {
      totalSales,
      totalPayments,
      balance: totalSales - totalPayments
    };
  }

  async getHistory(id: string) {
    const sales = await prisma.sale.findMany({
      where: { customerId: id },
      orderBy: { date: 'desc' }
    });

    const payments = await prisma.payment.findMany({
      where: {
        OR: [
          { customerId: id },
          { sale: { customerId: id } }
        ]
      },
      orderBy: { date: 'desc' },
      include: {
        sale: { select: { saleNumber: true } }
      }
    });

    return { sales, payments };
  }
}

export const customerRepository = new CustomerRepository();
