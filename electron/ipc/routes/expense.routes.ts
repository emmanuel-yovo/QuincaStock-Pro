import { z } from 'zod';
import { registerIpcRoute } from '../router';
import { expenseCategoryService } from '../../services/expense-category.service';
import { expenseService } from '../../services/expense.service';

const createCategorySchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
});

const updateCategorySchema = z.object({
  id: z.string().uuid(),
  data: z.object({
    name: z.string().optional(),
    description: z.string().optional(),
    isActive: z.boolean().optional(),
  }),
});

const createExpenseSchema = z.object({
  categoryId: z.string().uuid(),
  amount: z.number().positive(),
  paymentMethod: z.string(),
  description: z.string().optional(),
  supplierId: z.string().uuid().optional(),
  reference: z.string().optional(),
  notes: z.string().optional(),
});

export function registerExpenseRoutes() {
  // Categories
  registerIpcRoute({
    channel: 'expense-category:list',
    handler: () => expenseCategoryService.list(),
  });

  registerIpcRoute({
    channel: 'expense-category:create',
    schema: createCategorySchema,
    handler: (data) => expenseCategoryService.create(data),
    requirePermission: 'expense:write', // Assume setup
  });

  registerIpcRoute({
    channel: 'expense-category:update',
    schema: updateCategorySchema,
    handler: ({ id, data }) => expenseCategoryService.update(id, data),
    requirePermission: 'expense:write',
  });

  registerIpcRoute({
    channel: 'expense-category:disable',
    schema: z.string().uuid(),
    handler: (id) => expenseCategoryService.disable(id),
    requirePermission: 'expense:write',
  });

  // Expenses
  registerIpcRoute({
    channel: 'expense:list',
    handler: () => expenseService.list(),
    requirePermission: 'expense:read',
  });

  registerIpcRoute({
    channel: 'expense:get',
    schema: z.string().uuid(),
    handler: (id) => expenseService.getById(id),
    requirePermission: 'expense:read',
  });

  registerIpcRoute({
    channel: 'expense:create',
    schema: createExpenseSchema,
    handler: (data) => expenseService.create(data),
    requirePermission: 'expense:write',
  });

  registerIpcRoute({
    channel: 'expense:cancel',
    schema: z.string().uuid(),
    handler: (id) => expenseService.cancel(id),
    requirePermission: 'expense:cancel',
  });
}
