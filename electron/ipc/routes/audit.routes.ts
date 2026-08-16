import { ipcMain } from 'electron';
import { prisma } from '../../services/prisma';

export function registerAuditRoutes() {
  ipcMain.handle('audit:list', async () => {
    return prisma.auditLog.findMany({
      orderBy: { timestamp: 'desc' },
      take: 100, // Limite à 100 pour l'UI pour l'instant
      include: {
        user: { select: { name: true } },
      },
    });
  });
}
