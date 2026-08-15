import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

process.env.APP_ROOT = path.join(__dirname, '..');
export const VITE_DEV_SERVER_URL = process.env['VITE_DEV_SERVER_URL'];
export const MAIN_DIST = path.join(process.env.APP_ROOT, 'dist-electron');
export const RENDERER_DIST = path.join(process.env.APP_ROOT, 'dist');

process.env.VITE_PUBLIC = VITE_DEV_SERVER_URL
  ? path.join(process.env.APP_ROOT, 'public')
  : RENDERER_DIST;

import { logger } from './services/log.service';
import { autoUpdater } from 'electron-updater';

autoUpdater.logger = logger;
autoUpdater.autoDownload = false; // Ne pas forcer le téléchargement si réseau faible

process.on('uncaughtException', (error) => {
  logger.error('Uncaught Exception:', error);
});

process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

let win: BrowserWindow | null;

function createWindow() {
  win = new BrowserWindow({
    width: 1200,
    height: 800,
    title: 'QuincaStock Pro',
    webPreferences: {
      preload: path.join(__dirname, 'preload.mjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
    },
  });

  if (VITE_DEV_SERVER_URL) {
    win.loadURL(VITE_DEV_SERVER_URL);
    // win.webContents.openDevTools();
  } else {
    win.loadFile(path.join(RENDERER_DIST, 'index.html'));
  }
}

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
    win = null;
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

app.whenReady().then(async () => {
  createWindow();

  // Enregistrement des routes IPC
  const { registerAuthRoutes } = await import('./ipc/routes/auth.routes.js');
  const { registerUserRoutes } = await import('./ipc/routes/user.routes.js');
  const { registerCatalogRoutes } = await import('./ipc/routes/catalog.routes.js');
  const { registerStockRoutes } = await import('./ipc/routes/stock.routes.js');
  registerAuthRoutes();
  registerUserRoutes();
  registerCatalogRoutes();
  registerStockRoutes();

  // Initialisation de la base de données (si vide)
  const { authService } = await import('./services/auth.service.js');
  await authService.setupInitialAdmin();

  // Démarrage du SyncEngine (Background)
  const { syncEngine } = await import('./services/sync.engine.js');
  syncEngine.sync(); // Lancement d'une première tentative

  createWindow();
});

// Basic IPC ping-pong for testing
ipcMain.handle('system:ping', () => {
  return 'pong';
});
