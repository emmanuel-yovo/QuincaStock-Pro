import { app, BrowserWindow, ipcMain, dialog } from 'electron';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Compatible CJS (__dirname natif) et ESM (import.meta.url)
const currentDir = typeof __dirname !== 'undefined'
  ? __dirname
  : path.dirname(fileURLToPath(import.meta.url));

process.env.APP_ROOT = path.join(currentDir, '..');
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

function showErrorDialog(title: string, error: unknown) {
  const message = error instanceof Error ? error.stack || error.message : String(error);
  if (app.isPackaged) {
    dialog.showErrorBox(title, message);
  }
}

process.on('uncaughtException', (error) => {
  logger.error('Uncaught Exception:', error);
  showErrorDialog('Erreur Critique (Uncaught Exception)', error);
});

process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Rejection at:', promise, 'reason:', reason);
  showErrorDialog('Erreur Critique (Unhandled Rejection)', reason);
});

let win: BrowserWindow | null;

function createWindow() {
  logger.info('[BOOT] BrowserWindow created');
  win = new BrowserWindow({
    width: 1200,
    height: 800,
    title: 'QuincaStock Pro',
    webPreferences: {
      preload: path.join(currentDir, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
    },
  });

  logger.info('[BOOT] Renderer loading');
  if (VITE_DEV_SERVER_URL) {
    win.loadURL(VITE_DEV_SERVER_URL);
  } else {
    win.loadFile(path.join(RENDERER_DIST, 'index.html'));
  }

  win.webContents.on('did-finish-load', () => {
    logger.info('[BOOT] Renderer loaded');
  });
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
  logger.info('[BOOT] Electron starting');
  logger.info('[BOOT] App ready');

  createWindow();

  try {
    // Enregistrement des routes IPC
    const { registerAllIpcRoutes } = await import('./ipc/router.js');
    registerAllIpcRoutes();
    logger.info('[BOOT] Services initialized');

    // Initialisation de la base de données (si vide)
    const { authService } = await import('./services/auth.service.js');
    await authService.setupInitialAdmin();
    logger.info('[BOOT] Database initialized');

    // Démarrage du SyncEngine (Background)
    const { syncEngine } = await import('./services/sync.engine.js');
    syncEngine.sync(); // Lancement d'une première tentative
  } catch (e) {
    logger.error('Error during initialization:', e);
    showErrorDialog('Erreur Initialisation', e);
  }
});

// Basic IPC ping-pong for testing
ipcMain.handle('system:ping', () => {
  return 'pong';
});
