import { expenseCategoryRepository } from '../repositories/expense-category.repository';
import { syncEngine } from './sync.engine';

export class ExpenseCategoryService {
  async list() {
    return expenseCategoryRepository.list();
  }

  async getById(id: string) {
    const category = await expenseCategoryRepository.getById(id);
    if (!category) throw new Error('Catégorie introuvable');
    return category;
  }

  async create(data: { name: string; description?: string }) {
    if (!data.name) throw new Error('Le nom est requis');
    
    const category = await expenseCategoryRepository.create({
      name: data.name,
      description: data.description || null
    });
    
    syncEngine.sync();
    return category;
  }

  async update(id: string, data: { name?: string; description?: string; isActive?: boolean }) {
    const category = await expenseCategoryRepository.update(id, data);
    syncEngine.sync();
    return category;
  }

  async disable(id: string) {
    return this.update(id, { isActive: false });
  }
}

export const expenseCategoryService = new ExpenseCategoryService();
