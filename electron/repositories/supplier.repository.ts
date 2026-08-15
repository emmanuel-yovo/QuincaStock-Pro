import { prisma } from '../services/prisma';
import { enqueueSyncAction } from './sync.repository';
import { v4 as uuidv4 } from 'uuid';

export interface CreateSupplierInput {
  code?: string;
  name: string;
  companyName?: string;
  phone?: string;
  email?: string;
  address?: string;
  city?: string;
  country?: string;
  taxNumber?: string;
  notes?: string;
}

export interface UpdateSupplierInput extends Partial<CreateSupplierInput> {
  isActive?: boolean;
}

export const supplierRepository = {
  async getSuppliers() {
    return prisma.supplier.findMany({
      where: { isActive: true },
      orderBy: { name: 'asc' },
    });
  },

  async getAllSuppliers() {
    return prisma.supplier.findMany({
      orderBy: { name: 'asc' },
    });
  },

  async getSupplierById(id: string) {
    return prisma.supplier.findUnique({
      where: { id },
      include: {
        purchases: {
          orderBy: { date: 'desc' },
        },
        supplierPayments: {
          orderBy: { date: 'desc' },
        },
      },
    });
  },

  async createSupplier(data: CreateSupplierInput) {
    return prisma.$transaction(async (tx) => {
      const operationId = uuidv4();
      const supplier = await tx.supplier.create({
        data: {
          ...data,
          operationId,
        },
      });
      await enqueueSyncAction(tx as any, 'Supplier', supplier.id, 'INSERT', supplier);
      return supplier;
    });
  },

  async updateSupplier(id: string, data: UpdateSupplierInput) {
    return prisma.$transaction(async (tx) => {
      const operationId = uuidv4();
      const supplier = await tx.supplier.update({
        where: { id },
        data: {
          ...data,
          operationId,
        },
      });
      await enqueueSyncAction(tx as any, 'Supplier', supplier.id, 'UPDATE', supplier);
      return supplier;
    });
  },

  async disableSupplier(id: string) {
    return this.updateSupplier(id, { isActive: false });
  },

  async getSupplierDebt(id: string) {
    // Calcul de la dette: Total des achats validés/réceptionnés - Total des paiements
    const supplier = await prisma.supplier.findUnique({
      where: { id },
      include: {
        purchases: {
          where: {
            status: { in: ['RECEIVED', 'PARTIALLY_RECEIVED'] },
          },
        },
        supplierPayments: {
          where: { status: 'COMPLETED' },
        },
      },
    });

    if (!supplier) throw new Error('Fournisseur introuvable');

    const totalPurchases = supplier.purchases.reduce((sum, p) => sum + p.total, 0);
    const totalPayments = supplier.supplierPayments.reduce((sum, sp) => sum + sp.amount, 0);

    return totalPurchases - totalPayments;
  },
};
