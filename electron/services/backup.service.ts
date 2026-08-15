import { app } from 'electron';
import path from 'node:path';
import fs from 'node:fs';
import { prisma } from './prisma';
import { logger } from './log.service';

export class BackupService {
  private backupDir: string;
  private retentionDays: number = 30;

  constructor() {
    // Dans les tests, app peut ne pas être défini immédiatement
    const userDataPath = app ? app.getPath('userData') : path.join(process.cwd(), '.temp_userData');
    this.backupDir = path.join(userDataPath, 'backups');
    if (!fs.existsSync(this.backupDir)) {
      fs.mkdirSync(this.backupDir, { recursive: true });
    }
  }

  async createBackup(): Promise<string> {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backupFileName = `quincastock-${timestamp}.db`;
    // SQLite sous Windows nécessite des chemins standard pour VACUUM INTO
    const backupPath = path.join(this.backupDir, backupFileName).replace(/\\/g, '/');

    try {
      logger.info(`Démarrage du backup vers ${backupPath}`);
      await prisma.$executeRawUnsafe(`VACUUM INTO '${backupPath}'`);
      logger.info('Backup terminé avec succès.');
      
      await this.cleanOldBackups();
      
      return backupPath;
    } catch (err) {
      logger.error('Erreur lors du backup SQLite', err);
      // Fallback à copyFileSync si VACUUM INTO échoue (ex: version SQLite obsolète ou db fermée)
      try {
        const dbPath = path.join(this.backupDir, '..', 'dev.db'); // Chemin approximatif si Prisma ne l'expose pas
        if (fs.existsSync(dbPath)) {
          fs.copyFileSync(dbPath, backupPath);
          logger.info(`Backup de secours (copyFileSync) terminé vers ${backupPath}`);
          return backupPath;
        }
      } catch (fallbackErr) {
        logger.error('Erreur lors du fallback copyFileSync', fallbackErr);
      }
      throw err;
    }
  }

  async cleanOldBackups() {
    try {
      const files = fs.readdirSync(this.backupDir);
      const now = Date.now();
      const maxAgeMs = this.retentionDays * 24 * 60 * 60 * 1000;

      for (const file of files) {
        if (!file.endsWith('.db')) continue;
        
        const filePath = path.join(this.backupDir, file);
        const stats = fs.statSync(filePath);
        
        if (now - stats.mtimeMs > maxAgeMs) {
          fs.unlinkSync(filePath);
          logger.info(`Backup ancien supprimé : ${file}`);
        }
      }
    } catch (err) {
      logger.error('Erreur lors du nettoyage des backups', err);
    }
  }
}

export const backupService = new BackupService();
