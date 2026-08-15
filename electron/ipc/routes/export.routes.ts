import { ipcMain } from 'electron';
import { exportService } from '../../services/export.service';
import { authService } from '../../services/auth.service';

export function registerExportRoutes() {
  ipcMain.handle('sales:export', async (_, filters?: any) => {
    try {
      const currentUser = authService.getCurrentUser();
      if (!currentUser) throw new Error('Non authentifié');

      // TODO: uncomment with roles
      // if (!authService.hasPermission('sales:export')) {
      //   throw new Error('Permission refusée (sales:export)');
      // }

      return await exportService.exportSalesToCSV(filters);
    } catch (error: any) {
      throw { message: error.message };
    }
  });
}
