import { ipcMain } from 'electron';
import { z } from 'zod';
import { cashSessionRepository } from '../../repositories/cash-session.repository';
import { authService } from '../../services/auth.service';

const openSessionSchema = z.object({
  openingBalance: z.number().min(0),
  notes: z.string().optional(),
});

const closeSessionSchema = z.object({
  sessionId: z.string().uuid(),
  actualBalance: z.number().min(0),
  notes: z.string().optional(),
});

export function registerCashSessionRoutes() {
  ipcMain.handle('cash:list', async () => {
    return cashSessionRepository.listSessions();
  });

  ipcMain.handle('cash:open', async (_, data: unknown) => {
    const parsed = openSessionSchema.parse(data);
    const user = authService.getCurrentUser();
    if (!user) throw new Error('Non autorisé');

    return cashSessionRepository.openSession({
      userId: user.id,
      ...parsed,
    });
  });

  ipcMain.handle('cash:summary', async (_, sessionId: string) => {
    return cashSessionRepository.getSummary(sessionId);
  });

  ipcMain.handle('cash:close', async (_, data: unknown) => {
    const parsed = closeSessionSchema.parse(data);
    const user = authService.getCurrentUser();
    if (!user) throw new Error('Non autorisé');

    return cashSessionRepository.closeSession({
      userId: user.id,
      ...parsed,
    });
  });
}
