import { prisma, Prisma } from '../services/prisma';

export class ExpenseCategoryRepository {
  async create(
    data: Omit<
      Prisma.ExpenseCategoryUncheckedCreateInput,
      'id' | 'operationId' | 'createdAt' | 'updatedAt'
    >,
  ) {
    return prisma.$transaction(async (tx) => {
      const category = await tx.expenseCategory.create({
        data,
      });

      await tx.syncQueue.create({
        data: {
          entity: 'ExpenseCategory',
          entityId: category.id,
          operation: 'INSERT',
          payload: JSON.stringify(category),
        },
      });

      return category;
    });
  }

  async update(id: string, data: Partial<Prisma.ExpenseCategoryUncheckedUpdateInput>) {
    return prisma.$transaction(async (tx) => {
      const category = await tx.expenseCategory.update({
        where: { id },
        data,
      });

      await tx.syncQueue.create({
        data: {
          entity: 'ExpenseCategory',
          entityId: category.id,
          operation: 'UPDATE',
          payload: JSON.stringify(category),
        },
      });

      return category;
    });
  }

  async list() {
    return prisma.expenseCategory.findMany({
      where: { deletedAt: null },
      orderBy: { name: 'asc' },
    });
  }

  async getById(id: string) {
    return prisma.expenseCategory.findUnique({
      where: { id },
    });
  }
}

export const expenseCategoryRepository = new ExpenseCategoryRepository();
