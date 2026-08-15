import { ipcMain } from 'electron';
import { z } from 'zod';
import { supplierService } from '../../services/supplier.service';
import { authService } from '../../services/auth.service';

const createSupplierSchema = z.object({
  code: z.string().optional(),
  name: z.string().min(1),
  companyName: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  country: z.string().optional(),
  taxNumber: z.string().optional(),
  notes: z.string().optional(),
});

const updateSupplierSchema = createSupplierSchema.partial().extend({
  isActive: z.boolean().optional(),
});

export function registerSupplierRoutes() {
  ipcMain.handle('supplier:list', async () => {
    try {
      if (!authService.getCurrentUser()) throw new Error('Non authentifié');
      return await supplierService.getAllSuppliers();
    } catch (e: any) {
      throw { message: e.message };
    }
  });

  ipcMain.handle('supplier:get', async (_, id: string) => {
    try {
      if (!authService.getCurrentUser()) throw new Error('Non authentifié');
      return await supplierService.getSupplierById(id);
    } catch (e: any) {
      throw { message: e.message };
    }
  });

  ipcMain.handle('supplier:create', async (_, data: any) => {
    try {
      if (!authService.getCurrentUser()) throw new Error('Non authentifié');
      const parsed = createSupplierSchema.parse(data);
      return await supplierService.createSupplier(parsed);
    } catch (e: any) {
      throw { message: e.message };
    }
  });

  ipcMain.handle('supplier:update', async (_, { id, data }: { id: string; data: any }) => {
    try {
      if (!authService.getCurrentUser()) throw new Error('Non authentifié');
      const parsed = updateSupplierSchema.parse(data);
      return await supplierService.updateSupplier(id, parsed);
    } catch (e: any) {
      throw { message: e.message };
    }
  });

  ipcMain.handle('supplier:disable', async (_, id: string) => {
    try {
      if (!authService.getCurrentUser()) throw new Error('Non authentifié');
      return await supplierService.disableSupplier(id);
    } catch (e: any) {
      throw { message: e.message };
    }
  });
}
