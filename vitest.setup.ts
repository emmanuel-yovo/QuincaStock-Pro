import { vi } from 'vitest';

vi.mock('electron', () => ({
  app: {
    isPackaged: false,
    getPath: vi.fn().mockReturnValue('/mock/userData'),
    on: vi.fn(),
    quit: vi.fn(),
  },
  ipcMain: {
    handle: vi.fn(),
    on: vi.fn(),
  },
  dialog: {
    showSaveDialog: vi.fn(),
    showMessageBox: vi.fn(),
  },
  BrowserWindow: vi.fn(),
}));

import { beforeEach } from 'vitest';
import { prisma } from './electron/services/prisma';

beforeEach(async () => {
  const tables = [
    'syncQueue',
    'auditLog',
    'supplierPayment',
    'purchaseItem',
    'purchase',
    'inventoryCount',
    'inventorySession',
    'stockMovement',
    'cashMovement',
    'payment',
    'saleItem',
    'sale',
    'expense',
    'expenseCategory',
    'supplier',
    'customer',
    'product',
    'category',
    'user',
    'role',
  ];
  for (const table of tables) {
    try {
      await (prisma as any)[table]?.deleteMany();
    } catch (e) {
      // ignore
    }
  }
});
