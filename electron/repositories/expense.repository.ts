import { prisma, Prisma } from '../services/prisma';
import { v4 as uuidv4 } from 'uuid';

export class ExpenseRepository {
  async create(
    data: Omit<
      Prisma.ExpenseUncheckedCreateInput,
      'id' | 'expenseNumber' | 'operationId' | 'createdAt' | 'updatedAt' | 'status'
    > & { status?: string },
  ) {
    return prisma.$transaction(async (tx) => {
      const today = new Date();
      const count = await tx.expense.count({
        where: {
          createdAt: {
            gte: new Date(today.getFullYear(), today.getMonth(), today.getDate()),
          },
        },
      });

      const expenseNumber = `EXP-${today.getFullYear()}${(today.getMonth() + 1).toString().padStart(2, '0')}${today.getDate().toString().padStart(2, '0')}-${(count + 1).toString().padStart(3, '0')}`;
      const status = data.status || 'PAID';

      const expense = await tx.expense.create({
        data: {
          ...data,
          expenseNumber,
          status,
          operationId: uuidv4(),
        },
        include: {
          category: true,
          supplier: true,
        },
      });

      await tx.syncQueue.create({
        data: {
          entity: 'Expense',
          entityId: expense.id,
          operation: 'INSERT',
          payload: JSON.stringify(expense),
        },
      });

      // Si c'est payé, on crée un mouvement de caisse
      if (status === 'PAID') {
        const cashMovement = await tx.cashMovement.create({
          data: {
            type: 'EXPENSE',
            amount: expense.amount,
            referenceType: 'EXPENSE',
            referenceId: expense.id,
            userId: data.userId,
            description: `Dépense: ${expense.description || expenseNumber}`,
            operationId: uuidv4(),
          },
        });

        await tx.syncQueue.create({
          data: {
            entity: 'CashMovement',
            entityId: cashMovement.id,
            operation: 'INSERT',
            payload: JSON.stringify(cashMovement),
          },
        });
      }

      return expense;
    });
  }

  async cancel(id: string, userId: string) {
    return prisma.$transaction(async (tx) => {
      const expense = await tx.expense.findUnique({ where: { id } });
      if (!expense) throw new Error('Dépense introuvable');
      if (expense.status === 'CANCELLED') throw new Error('Dépense déjà annulée');

      // Update Expense
      const updatedExpense = await tx.expense.update({
        where: { id },
        data: { status: 'CANCELLED' },
      });

      await tx.syncQueue.create({
        data: {
          entity: 'Expense',
          entityId: updatedExpense.id,
          operation: 'UPDATE',
          payload: JSON.stringify(updatedExpense),
        },
      });

      // S'il était payé, on génère un Refund
      if (expense.status === 'PAID') {
        const cashMovement = await tx.cashMovement.create({
          data: {
            type: 'REFUND',
            amount: expense.amount, // En positif, c'est un remboursement vers la caisse. Wait! Un remboursement de dépense signifie qu'on remet l'argent dans la caisse, ou au moins un mouvement de compensation.
            // Dans le rapport de caisse, on fera: Solde = Encaissements ventes - Refund(Ventes) - Dépenses CASH + Refund(Dépenses)
            // Pour être clair, mettons type = 'REFUND' et referenceType = 'EXPENSE'
            referenceType: 'EXPENSE',
            referenceId: expense.id,
            userId: userId,
            description: `Annulation dépense: ${expense.expenseNumber}`,
            operationId: uuidv4(),
          },
        });

        await tx.syncQueue.create({
          data: {
            entity: 'CashMovement',
            entityId: cashMovement.id,
            operation: 'INSERT',
            payload: JSON.stringify(cashMovement),
          },
        });
      }

      return updatedExpense;
    });
  }

  async list() {
    return prisma.expense.findMany({
      include: {
        category: true,
        supplier: true,
        user: { select: { id: true, name: true } },
      },
      orderBy: { date: 'desc' },
    });
  }

  async getById(id: string) {
    return prisma.expense.findUnique({
      where: { id },
      include: {
        category: true,
        supplier: true,
        user: { select: { id: true, name: true } },
      },
    });
  }
}

export const expenseRepository = new ExpenseRepository();
