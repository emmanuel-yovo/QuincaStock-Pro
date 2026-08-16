import { expenseRepository } from '../repositories/expense.repository';
import { syncEngine } from './sync.engine';
import { authService } from './auth.service';

export class ExpenseService {
  async list() {
    return expenseRepository.list();
  }

  async getById(id: string) {
    const expense = await expenseRepository.getById(id);
    if (!expense) throw new Error('Dépense introuvable');
    return expense;
  }

  async create(data: {
    categoryId: string;
    amount: number;
    paymentMethod: string;
    description?: string;
    supplierId?: string;
    reference?: string;
    notes?: string;
  }) {
    if (data.amount <= 0) throw new Error('Le montant doit être supérieur à zéro');
    if (!data.categoryId) throw new Error('La catégorie est requise');

    const user = authService.getCurrentUser();
    if (!user) throw new Error('Utilisateur non authentifié');

    const expense = await expenseRepository.create({
      ...data,
      userId: user.id,
    });

    syncEngine.sync();
    return expense;
  }

  async cancel(id: string) {
    const user = authService.getCurrentUser();
    if (!user) throw new Error('Utilisateur non authentifié');

    const expense = await expenseRepository.cancel(id, user.id);
    syncEngine.sync();
    return expense;
  }
}

export const expenseService = new ExpenseService();
