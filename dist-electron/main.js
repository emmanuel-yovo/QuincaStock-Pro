import { BrowserWindow as e, app as t, ipcMain as n } from 'electron';
import r from 'node:path';
import { fileURLToPath as i } from 'node:url';
//#region electron/main.ts
var a = r.dirname(i(import.meta.url));
process.env.APP_ROOT = r.join(a, '..');
var o = process.env.VITE_DEV_SERVER_URL,
  s = r.join(process.env.APP_ROOT, 'dist-electron'),
  c = r.join(process.env.APP_ROOT, 'dist');
process.env.VITE_PUBLIC = o ? r.join(process.env.APP_ROOT, 'public') : c;
var l;
function u() {
  ((l = new e({
    width: 1200,
    height: 800,
    title: 'QuincaStock Pro',
    webPreferences: {
      preload: r.join(a, 'preload.mjs'),
      contextIsolation: !0,
      nodeIntegration: !1,
    },
  })),
    o ? l.loadURL(o) : l.loadFile(r.join(c, 'index.html')));
}
(t.on('window-all-closed', () => {
  process.platform !== 'darwin' && (t.quit(), (l = null));
}),
  t.on('activate', () => {
    e.getAllWindows().length === 0 && u();
  }),
  t.whenReady().then(async () => {
    u();
    let { registerAuthRoutes: e } = await import('./auth.routes-BqjBJMhG.js').then((e) => e.t),
      { registerUserRoutes: t } = await import('./auth.routes-BqjBJMhG.js').then((e) => e.r),
      { registerCatalogRoutes: n } = await import('./auth.routes-BqjBJMhG.js').then((e) => e.n),
      { registerStockRoutes: r } = await import('./stock.routes-C3Y5nroy.js').then((e) => e.t);
    (e(), t(), n(), r());
    let { authService: i } = await import('./auth.service-DHBktraq.js').then((e) => e.n);
    await i.setupInitialAdmin();
    let { syncEngine: a } = await import('./sync.engine-lw6xa4D8.js');
    (a.sync(), u());
  }),
  n.handle('system:ping', () => 'pong'));
//#endregion
export { s as MAIN_DIST, c as RENDERER_DIST, o as VITE_DEV_SERVER_URL };
