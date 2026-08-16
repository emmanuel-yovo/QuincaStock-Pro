import { authService } from '../services/auth.service';
import { ipcMain } from 'electron';
import { z } from 'zod';
import { logger } from '../services/log.service';
import { registerAuthRoutes } from './routes/auth.routes';
import { registerUserRoutes } from './routes/user.routes';
import { registerCatalogRoutes } from './routes/catalog.routes';
import { registerStockRoutes } from './routes/stock.routes';
import { registerPosRoutes } from './routes/pos.routes';
import { registerCompanyRoutes } from './routes/company.routes';
import { registerReceiptRoutes } from './routes/receipt.routes';
import { registerExportRoutes } from './routes/export.routes';
import { registerSupplierRoutes } from './routes/supplier.routes';
import { registerPurchaseRoutes } from './routes/purchase.routes';
import { registerSupplierPaymentRoutes } from './routes/supplier-payment.routes';
import { registerExpenseRoutes } from './routes/expense.routes';
import { registerFinanceRoutes } from './routes/finance.routes';
import { registerCustomerRoutes } from './routes/customer.routes';
import { registerInventoryRoutes } from './routes/inventory.routes';
import { registerCashSessionRoutes } from './routes/cash-session.routes';
import { registerDashboardRoutes } from './routes/dashboard.routes';
import { registerAuditRoutes } from './routes/audit.routes';

// Format de réponse standard
export type IpcResponse<T = any> = { success: true; data: T } | { success: false; error: string };

// Définition d'un Handler
export interface IpcRoute<T = any, R = any> {
  channel: string;
  schema?: z.ZodSchema<T>;
  handler: (data: T, event: Electron.IpcMainInvokeEvent) => Promise<R> | R;
  requirePermission?: string;
}

export function registerAllIpcRoutes() {
  console.log('[IPC] Registering all routes...');

  registerAuthRoutes();
  registerUserRoutes();
  registerCatalogRoutes();
  registerStockRoutes();
  registerPosRoutes();
  registerCompanyRoutes();
  registerReceiptRoutes();
  registerExportRoutes();
  registerSupplierRoutes();
  registerPurchaseRoutes();
  registerSupplierPaymentRoutes();
  registerExpenseRoutes();
  registerFinanceRoutes();
  registerCustomerRoutes();
  registerInventoryRoutes();
  registerCashSessionRoutes();
  registerDashboardRoutes();
  registerAuditRoutes();

  console.log('[IPC] All routes registered.');
}

export function registerIpcRoute<T, R>(route: IpcRoute<T, R>) {
  ipcMain.handle(route.channel, async (event, data) => {
    // Sécurité: Vérification stricte du sender
    if (!event.senderFrame) {
      console.error('IPC annulé: SenderFrame manquant');
      throw new Error('Invalid sender frame');
    }
    try {
      // 1. Validation des données avec Zod si le schéma est fourni
      let parsedData = data;
      if (route.schema) {
        parsedData = route.schema.parse(data);
      }

      // 2. Vérification des permissions avec l'id de la fenêtre (Sender)
      // Note: Dans une architecture Electron complète, on lie souvent la fenêtre ou un token à la session.
      // Puisque l'application est Desktop, la session est unique par instance en général.
      // Le front-end enverra-t-il un jeton ? Pour simplifier en desktop local, on peut
      // passer un token ou simplement s'assurer que le user courant a les droits (géré globalement).
      // Dans cette V1, la sécurité stricte exige que le Main process vérifie.
      // Une approche simple : stocker l'utilisateur connecté dans le service d'authentification.
      // On l'implémentera via une validation de session si nécessaire.
      if (route.requirePermission) {
        if (!authService.hasPermission(route.requirePermission)) {
          throw new Error('Accès refusé : permission manquante');
        }
      }

      // 3. Exécution de la logique métier
      const result = await route.handler(parsedData, event);

      return { success: true, data: result } as IpcResponse<R>;
    } catch (error: any) {
      // Logging d'erreur avec electron-log
      logger.error(`[IPC Error] ${route.channel}:`, error);

      // Gestion des erreurs Zod
      if (error instanceof z.ZodError) {
        return {
          success: false,
          error: 'Données invalides : ' + error.issues.map((e: any) => e.message).join(', '),
        };
      }

      // Erreur serveur
      return { success: false, error: error.message || 'Une erreur interne est survenue' };
    }
  });
}
