import { ipcMain } from 'electron';
import { z } from 'zod';
import { posService } from '../../services/pos.service';
import { authService } from '../../services/auth.service';

const processSaleSchema = z.object({
  customerId: z.string().optional(),
  items: z
    .array(
      z.object({
        productId: z.string().uuid(),
        quantity: z.number().int().positive(),
        discount: z.number().min(0).default(0),
      }),
    )
    .min(1),
  discount: z.number().min(0).default(0),
  tax: z.number().min(0).default(0),
  amountPaid: z.number().min(0),
  paymentMethod: z.string(),
});

export function registerPosRoutes() {
  ipcMain.handle('pos:process-sale', async (_, data) => {
    try {
      const currentUser = authService.getCurrentUser();
      if (!currentUser) throw new Error('Non authentifié');
      if (!authService.hasPermission('sales:create')) {
        throw new Error('Permission refusée (sales:create)');
      }

      const parsed = processSaleSchema.parse(data);

      return await posService.processSale({
        ...parsed,
        userId: currentUser.id,
      });
    } catch (error: any) {
      console.error('IPC Error (pos:process-sale):', error);
      throw { message: error.message || 'Erreur lors du traitement de la vente' };
    }
  });

  ipcMain.handle('pos:search-sales', async (_, filters) => {
    try {
      const currentUser = authService.getCurrentUser();
      if (!currentUser) throw new Error('Non authentifié');
      if (!authService.hasPermission('sales:read')) {
        throw new Error('Permission refusée (sales:read)');
      }

      return await posService.getSales(filters);
    } catch (error: any) {
      throw { message: error.message };
    }
  });

  ipcMain.handle('pos:get-sale', async (_, id: string) => {
    try {
      const currentUser = authService.getCurrentUser();
      if (!currentUser) throw new Error('Non authentifié');
      if (!authService.hasPermission('sales:read')) {
        throw new Error('Permission refusée (sales:read)');
      }

      return await posService.getSaleDetails(id);
    } catch (error: any) {
      throw { message: error.message };
    }
  });
}
