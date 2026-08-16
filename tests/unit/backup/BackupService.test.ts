import { describe, it, expect, vi, beforeEach } from 'vitest';
import { backupService } from '../../../electron/services/backup.service';
import { prisma } from '../../../electron/services/prisma';
import fs from 'node:fs';
import path from 'node:path';

// Mock Electron app
vi.mock('electron', () => ({
  app: {
    getPath: vi.fn().mockReturnValue('/mock/userData'),
  },
}));

// Mock Prisma
vi.mock('../../../electron/services/prisma', () => ({
  prisma: {
    $executeRawUnsafe: vi.fn().mockResolvedValue(undefined),
  },
}));

// Mock FS
vi.mock('node:fs', async (importOriginal) => {
  const actual = await importOriginal<typeof import('node:fs')>();
  const mockedFunctions = {
    existsSync: vi.fn().mockReturnValue(true),
    mkdirSync: vi.fn(),
    readdirSync: vi.fn().mockReturnValue(['quincastock-2023-01-01.db', 'old-file.txt']),
    statSync: vi.fn().mockReturnValue({ mtimeMs: 0 }), // Very old file
    unlinkSync: vi.fn(),
    copyFileSync: vi.fn(),
  };
  return {
    ...actual,
    ...mockedFunctions,
    default: {
      ...actual,
      ...mockedFunctions,
    }
  };
});

describe('BackupService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('devrait créer un backup via VACUUM INTO', async () => {
    const backupPath = await backupService.createBackup();

    expect(backupPath).toMatch(/quincastock-.*\.db$/);
    expect(prisma.$executeRawUnsafe).toHaveBeenCalledWith(expect.stringContaining('VACUUM INTO'));
  });

  it('devrait nettoyer les anciens backups', async () => {
    await backupService.cleanOldBackups();

    // Le mock readdirSync renvoie 'quincastock-2023-01-01.db' et 'old-file.txt'
    // Seul le .db devrait être unlinké
    expect(fs.unlinkSync).toHaveBeenCalledWith(
      expect.stringContaining('quincastock-2023-01-01.db'),
    );
    expect(fs.unlinkSync).not.toHaveBeenCalledWith(expect.stringContaining('old-file.txt'));
  });
});
