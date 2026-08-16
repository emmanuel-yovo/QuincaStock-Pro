import { ipcMain } from 'electron';
import { z } from 'zod';
import { inventoryRepository } from '../../repositories/inventory.repository';
import { authService } from '../../services/auth.service';

const createSessionSchema = z.object({
  notes: z.string().optional(),
});

const addCountSchema = z.object({
  sessionId: z.string().uuid(),
  productId: z.string().uuid(),
  countedQuantity: z.number().int().min(0),
  reason: z.string().optional(),
});

export function registerInventoryRoutes() {
  ipcMain.handle('inventory:list', async () => {
    return inventoryRepository.listSessions();
  });

  ipcMain.handle('inventory:get', async (_, sessionId: string) => {
    return inventoryRepository.getSession(sessionId);
  });

  ipcMain.handle('inventory:create', async (_, data: unknown) => {
    const parsed = createSessionSchema.parse(data);
    const user = authService.getCurrentUser();
    if (!user) throw new Error('Non autorisé');

    return inventoryRepository.createSession({
      userId: user.id,
      notes: parsed.notes,
    });
  });

  ipcMain.handle('inventory:count', async (_, data: unknown) => {
    const parsed = addCountSchema.parse(data);
    const user = authService.getCurrentUser();
    if (!user) throw new Error('Non autorisé');

    return inventoryRepository.addCount({
      ...parsed,
      userId: user.id,
    });
  });

  ipcMain.handle(
    'inventory:validate',
    async (_, { sessionId, override }: { sessionId: string; override?: boolean }) => {
      const user = authService.getCurrentUser();
      if (!user) throw new Error('Non autorisé');

      return inventoryRepository.validateSession(sessionId, user.id, override);
    },
  );

  ipcMain.handle('inventory:cancel', async (_, sessionId: string) => {
    const user = authService.getCurrentUser();
    if (!user) throw new Error('Non autorisé');

    return inventoryRepository.cancelSession(sessionId, user.id);
  });
}
