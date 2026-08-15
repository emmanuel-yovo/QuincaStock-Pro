import { PrismaClient } from '@prisma/client';
import path from 'node:path';
import { app } from 'electron';

// Dans un environnement packagé (production), la base de données doit être dans le dossier utilisateur.
// En développement, on peut la laisser à la racine du projet.
const dbPath = app.isPackaged
  ? path.join(app.getPath('userData'), 'database.db')
  : path.join(process.cwd(), 'dev.db');

export const prisma = new PrismaClient({
  datasourceUrl: `file:${dbPath}`,
});
