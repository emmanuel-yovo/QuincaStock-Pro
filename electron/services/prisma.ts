import PrismaDefault from '@prisma/client';
const { PrismaClient, Prisma } = PrismaDefault;
export { Prisma };
import path from 'node:path';
import { app } from 'electron';
import fs from 'node:fs';

import { pathService } from './path.service';

const isProd = app?.isPackaged;

const dbPath = pathService.getDbPath();

if (isProd) {
  const needsTemplate = !fs.existsSync(dbPath) || fs.statSync(dbPath).size < 16384;
  if (needsTemplate) {
    const templatePath = pathService.getTemplateDbPath();
    if (fs.existsSync(templatePath)) {
      fs.copyFileSync(templatePath, dbPath);
    }
  }
}

export const prisma = new PrismaClient({
  ...(isProd ? { datasourceUrl: `file:${dbPath}` } : {}),
});
