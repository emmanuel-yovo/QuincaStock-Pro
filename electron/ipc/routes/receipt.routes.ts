import { ipcMain } from 'electron';
import { receiptService } from '../../services/receipt.service';
import { authService } from '../../services/auth.service';

export function registerReceiptRoutes() {
  ipcMain.handle('receipt:preview', async (_, saleId: string) => {
    try {
      const currentUser = authService.getCurrentUser();
      if (!currentUser) throw new Error('Non authentifié');
      return await receiptService.generateReceiptHTML(saleId);
    } catch (error: any) {
      throw { message: error.message };
    }
  });

  ipcMain.handle(
    'receipt:print',
    async (_, { saleId, deviceName }: { saleId: string; deviceName?: string }) => {
      try {
        const currentUser = authService.getCurrentUser();
        if (!currentUser) throw new Error('Non authentifié');
        return await receiptService.printReceipt(saleId, deviceName);
      } catch (error: any) {
        throw { message: error.message };
      }
    },
  );

  ipcMain.handle('receipt:pdf', async (_, saleId: string) => {
    try {
      const currentUser = authService.getCurrentUser();
      if (!currentUser) throw new Error('Non authentifié');
      return await receiptService.generatePDF(saleId);
    } catch (error: any) {
      throw { message: error.message };
    }
  });
}
