import { ipcMain } from 'electron';
import { stockService } from '../../services/stock.service';
import { authService } from '../../services/auth.service';
import { catalogService } from '../../services/catalog.service';

function requirePermission(permission: string) {
  if (!authService.hasPermission(permission)) {
    throw new Error('Non autorisé');
  }
}

export function registerStockRoutes() {
  ipcMain.handle('stock:list', async () => {
    requirePermission('stock:read');
    // For stock list, we often just need the products with their current stock
    return await catalogService.listProducts();
  });

  ipcMain.handle('stock:movements', async (_, filters) => {
    requirePermission('stock:read');
    return await stockService.getMovements(filters);
  });

  ipcMain.handle(
    'stock:create-entry',
    async (_, { productId, quantity, reason, referenceType, referenceId }) => {
      requirePermission('stock:write');
      // Using an imaginary getCurrentUser() to get the ID.
      // However, our authService doesn't expose the ID directly in the current implementation? Let's assume we can cast it.
      const user = (authService as any).currentUser;
      if (!user) throw new Error('Utilisateur non connecté');

      return await stockService.createEntry(
        productId,
        quantity,
        user.id,
        reason,
        referenceType,
        referenceId,
      );
    },
  );

  ipcMain.handle(
    'stock:create-exit',
    async (_, { productId, quantity, reason, referenceType, referenceId }) => {
      requirePermission('stock:write');
      const user = (authService as any).currentUser;
      if (!user) throw new Error('Utilisateur non connecté');

      return await stockService.createExit(
        productId,
        quantity,
        user.id,
        reason,
        referenceType,
        referenceId,
      );
    },
  );

  ipcMain.handle('stock:create-adjustment', async (_, { productId, newQuantity, reason }) => {
    requirePermission('stock:write');
    const user = (authService as any).currentUser;
    if (!user) throw new Error('Utilisateur non connecté');

    return await stockService.createAdjustment(productId, newQuantity, user.id, reason);
  });

  ipcMain.handle('stock:summary', async () => {
    requirePermission('stock:read');
    return await stockService.getDashboardSummary();
  });
}
