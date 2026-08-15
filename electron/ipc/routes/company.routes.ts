import { ipcMain } from 'electron';
import { z } from 'zod';
import { companyService } from '../../services/company.service';
import { authService } from '../../services/auth.service';

const updateCompanySchema = z.object({
  companyName: z.string().min(1),
  logo: z.string().optional().nullable(),
  address: z.string().optional().nullable(),
  city: z.string().optional().nullable(),
  country: z.string().optional().nullable(),
  phone: z.string().optional().nullable(),
  email: z.string().optional().nullable(),
  taxNumber: z.string().optional().nullable(),
  currency: z.string().optional().nullable(),
  receiptFooter: z.string().optional().nullable(),
  receiptHeader: z.string().optional().nullable(),
});

export function registerCompanyRoutes() {
  ipcMain.handle('company:get', async () => {
    try {
      const currentUser = authService.getCurrentUser();
      if (!currentUser) throw new Error('Non authentifié');
      // On suppose company:read ou accessible à tous les connectés
      return await companyService.getSettings();
    } catch (error: any) {
      throw { message: error.message };
    }
  });

  ipcMain.handle('company:update', async (_, data) => {
    try {
      const currentUser = authService.getCurrentUser();
      if (!currentUser) throw new Error('Non authentifié');
      // TODO: Uncomment quand les permissions admin sont définies
      // if (!authService.hasPermission('company:update')) {
      //   throw new Error('Permission refusée (company:update)');
      // }

      const parsed = updateCompanySchema.parse(data);
      return await companyService.updateSettings(parsed as any);
    } catch (error: any) {
      throw { message: error.message };
    }
  });
}
