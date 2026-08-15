import { ipcMain } from 'electron';
import { z } from 'zod';
import { purchaseService } from '../../services/purchase.service';
import { authService } from '../../services/auth.service';

const createPurchaseItemSchema = z.object({
  productId: z.string().min(1),
  quantityOrdered: z.number().int().positive(),
  unitCost: z.number().positive(),
  discount: z.number().nonnegative().optional(),
});

const createPurchaseSchema = z.object({
  supplierId: z.string().min(1),
  items: z.array(createPurchaseItemSchema).min(1),
  subtotal: z.number().nonnegative(),
  discount: z.number().nonnegative(),
  tax: z.number().nonnegative(),
  total: z.number().nonnegative(),
  notes: z.string().optional(),
});

const receiveItemSchema = z.object({
  purchaseItemId: z.string().min(1),
  quantityReceived: z.number().int().nonnegative(),
});

export function registerPurchaseRoutes() {
  ipcMain.handle('purchase:list', async () => {
    try {
      if (!authService.getCurrentUser()) throw new Error('Non authentifié');
      return await purchaseService.getPurchases();
    } catch (e: any) {
      throw { message: e.message };
    }
  });

  ipcMain.handle('purchase:get', async (_, id: string) => {
    try {
      if (!authService.getCurrentUser()) throw new Error('Non authentifié');
      return await purchaseService.getPurchaseById(id);
    } catch (e: any) {
      throw { message: e.message };
    }
  });

  ipcMain.handle('purchase:create', async (_, data: any) => {
    try {
      const user = authService.getCurrentUser();
      if (!user) throw new Error('Non authentifié');
      const parsed = createPurchaseSchema.parse(data);
      return await purchaseService.createPurchase({ ...parsed, userId: user.id });
    } catch (e: any) {
      throw { message: e.message };
    }
  });

  ipcMain.handle('purchase:receive', async (_, { id, items }: { id: string; items: any[] }) => {
    try {
      if (!authService.getCurrentUser()) throw new Error('Non authentifié');
      const parsed = z.array(receiveItemSchema).min(1).parse(items);
      return await purchaseService.receivePurchase(id, parsed);
    } catch (e: any) {
      throw { message: e.message };
    }
  });

  ipcMain.handle('purchase:cancel', async (_, id: string) => {
    try {
      if (!authService.getCurrentUser()) throw new Error('Non authentifié');
      return await purchaseService.cancelPurchase(id);
    } catch (e: any) {
      throw { message: e.message };
    }
  });
}
