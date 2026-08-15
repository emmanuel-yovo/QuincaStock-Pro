import { ipcMain } from 'electron';
import { dashboardService } from '../../services/dashboard.service';

export function registerDashboardRoutes() {
  ipcMain.handle('dashboard:get', async () => {
    return dashboardService.getDashboardData();
  });
}
