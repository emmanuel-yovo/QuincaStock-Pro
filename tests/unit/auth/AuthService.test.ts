import { describe, it, expect, vi, beforeEach } from 'vitest';
import { authService } from '../../../electron/services/auth.service';
import { userRepository } from '../../../electron/repositories/user.repository';
import { supabaseDataSource } from '../../../electron/services/supabase.service';
import { connectivityService } from '../../../electron/services/connectivity.service';
import bcrypt from 'bcryptjs';

vi.mock('../../../electron/repositories/user.repository');
vi.mock('../../../electron/services/supabase.service');
vi.mock('../../../electron/services/prisma', () => ({
  prisma: { user: { update: vi.fn() } },
}));
vi.mock('bcryptjs');

// On ne mocke pas globalement connectivityService avec vi.mock car on veut espionner son getter
describe('AuthService (Offline/Online Auth)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const validLocalUser = {
    id: 'user-1',
    email: 'admin@quincastock.local',
    passwordHash: 'hashed_password',
    active: true,
    deletedAt: null,
    lastOnlineAuth: new Date(),
    role: { permissions: [{ permission: { name: 'admin:all' } }] },
  };

  it('devrait se connecter online via Supabase et mettre à jour lastOnlineAuth', async () => {
    vi.spyOn(connectivityService, 'isOnline', 'get').mockReturnValue(true);
    vi.mocked(userRepository.findByEmail).mockResolvedValue(validLocalUser as any);
    vi.mocked(supabaseDataSource.signInWithPassword).mockResolvedValue({
      data: {},
      error: null,
    } as any);
    vi.mocked(bcrypt.compare).mockResolvedValue(true as never);

    const user = await authService.login('admin@quincastock.local', 'password');

    expect(supabaseDataSource.signInWithPassword).toHaveBeenCalledWith(
      'admin@quincastock.local',
      'password',
    );
    expect(user.permissions).toContain('admin:all');
  });

  it('devrait se connecter offline si lastOnlineAuth est < 7 jours', async () => {
    vi.spyOn(connectivityService, 'isOnline', 'get').mockReturnValue(false);

    const recentDate = new Date();
    recentDate.setDate(recentDate.getDate() - 3); // Il y a 3 jours
    const offlineUser = { ...validLocalUser, lastOnlineAuth: recentDate };

    vi.mocked(userRepository.findByEmail).mockResolvedValue(offlineUser as any);
    vi.mocked(bcrypt.compare).mockResolvedValue(true as never);

    const user = await authService.login('admin@quincastock.local', 'password');

    expect(supabaseDataSource.signInWithPassword).not.toHaveBeenCalled();
    expect(user.email).toBe('admin@quincastock.local');
  });

  it('devrait REJETER la connexion offline si lastOnlineAuth est > 7 jours', async () => {
    vi.spyOn(connectivityService, 'isOnline', 'get').mockReturnValue(false);

    const oldDate = new Date();
    oldDate.setDate(oldDate.getDate() - 8); // Il y a 8 jours
    const offlineUser = { ...validLocalUser, lastOnlineAuth: oldDate };

    vi.mocked(userRepository.findByEmail).mockResolvedValue(offlineUser as any);
    vi.mocked(bcrypt.compare).mockResolvedValue(true as never);

    await expect(authService.login('admin@quincastock.local', 'password')).rejects.toThrow(
      /Connexion refusée.*plus de 7 jours/,
    );
  });
});
