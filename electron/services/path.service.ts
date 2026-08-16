import { app } from 'electron';
import path from 'node:path';

// Le module `app` n'est défini que dans le processus principal d'Electron.
const isProd = app?.isPackaged ?? false;
const userDataPath = app?.getPath('userData') ?? path.join(process.cwd(), '.temp_userData');
const resourcesPath = process?.resourcesPath ?? process.cwd();

export const pathService = {
  getDbPath() {
    return isProd
      ? path.join(userDataPath, 'database.db')
      : path.join(process.cwd(), 'prisma', 'dev.db');
  },
  
  getTemplateDbPath() {
    return isProd
      ? path.join(resourcesPath, 'prisma', 'template.db')
      : path.join(process.cwd(), 'prisma', 'template.db');
  },

  getBackupsPath() {
    return path.join(userDataPath, 'backups');
  },

  getLogsPath() {
    return path.join(userDataPath, 'logs');
  },

  getAuthFilePath() {
    return path.join(userDataPath, 'auth.json');
  },

  getDownloadsPath() {
    return app?.getPath('downloads') ?? path.join(process.cwd(), 'downloads');
  }
};
