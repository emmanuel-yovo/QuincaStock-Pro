import { ipcMain } from 'electron';
import { z } from 'zod';
import { supplierPaymentService } from '../../services/supplier-payment.service';
import { authService } from '../../services/auth.service';

const createSupplierPaymentSchema = z.object({
  supplierId: z.string().min(1),
  purchaseId: z.string().optional(),
  amount: z.number().positive(),
  paymentMethod: z.string().min(1),
  reference: z.string().optional(),
});

export function registerSupplierPaymentRoutes() {
  ipcMain.handle('supplier-payment:list', async (_, supplierId?: string) => {
    try {
      if (!authService.getCurrentUser()) throw new Error('Non authentifié');
      return await supplierPaymentService.getPayments(supplierId);
    } catch (e: any) {
      throw { message: e.message };
    }
  });

  ipcMain.handle('supplier-payment:create', async (_, data: any) => {
    try {
      if (!authService.getCurrentUser()) throw new Error('Non authentifié');
      const parsed = createSupplierPaymentSchema.parse(data);
      return await supplierPaymentService.createPayment(parsed);
    } catch (e: any) {
      throw { message: e.message };
    }
  });
}
