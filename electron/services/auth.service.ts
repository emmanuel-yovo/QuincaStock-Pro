import { userRepository } from '../repositories/user.repository';
import { supabaseDataSource } from './supabase.service';
import { connectivityService } from './connectivity.service';
import { prisma } from './prisma';
import bcrypt from 'bcryptjs';

export class AuthService {
  private currentUser: any = null;
  private OFFLINE_AUTH_MAX_DAYS = 7;

  /**
   * Hybrid Login: Online (Supabase) fallback to Offline (Local SQLite)
   */
  async login(email: string, passwordPlain: string) {
    const isOnline = connectivityService.isOnline;
    const userLocal = await userRepository.findByEmail(email);
    let onlineSuccess = false;

    if (isOnline) {
      try {
        // Online: attempt Supabase Auth
        const { data, error } = await supabaseDataSource.signInWithPassword(email, passwordPlain);
        if (error) {
          throw new Error(`Supabase Auth Error: ${error.message}`);
        }

        // Ensure local user exists to match permissions
        if (!userLocal) {
          throw new Error("Utilisateur reconnu en ligne mais aucun rôle local n'est assigné.");
        }
        onlineSuccess = true;
      } catch (err: any) {
        console.warn('Online login failed, falling back to local auth if possible', err);
      }
    }

    if (!userLocal) {
      throw new Error('Identifiants invalides');
    }

    if (!userLocal.active || userLocal.deletedAt) {
      throw new Error('Ce compte utilisateur est désactivé');
    }

    const isMatch = await bcrypt.compare(passwordPlain, userLocal.passwordHash);
    if (!isMatch) {
      throw new Error('Identifiants invalides');
    }

    // Check Offline Expiration
    if (!onlineSuccess) {
      if (!userLocal.lastOnlineAuth) {
        throw new Error('Connexion réseau requise pour la première authentification.');
      }

      const now = new Date();
      const diffTime = Math.abs(now.getTime() - new Date(userLocal.lastOnlineAuth).getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays > this.OFFLINE_AUTH_MAX_DAYS) {
        throw new Error(
          `Connexion refusée : votre dernière connexion en ligne remonte à plus de ${this.OFFLINE_AUTH_MAX_DAYS} jours. Veuillez vous reconnecter à Internet.`,
        );
      }
    } else {
      // Update lastOnlineAuth locally on successful online login
      await prisma.user.update({
        where: { id: userLocal.id },
        data: { lastOnlineAuth: new Date() },
      });
    }

    const { passwordHash, ...userWithoutPassword } = userLocal;
    const permissions = userLocal.role.permissions.map((p: any) => p.permission.name);

    const loggedUser = {
      ...userWithoutPassword,
      permissions,
    };

    this.currentUser = loggedUser;
    return loggedUser;
  }

  hasPermission(permissionName: string): boolean {
    if (!this.currentUser) return false;
    return this.currentUser.permissions.includes(permissionName);
  }

  logout() {
    this.currentUser = null;
  }

  async setupInitialAdmin() {
    const count = await userRepository.count();
    if (count === 0) {
      const passwordHash = await bcrypt.hash('admin123', 10);
      await userRepository.createAdminRoleAndPermissions(passwordHash);
      console.log('Utilisateur admin créé avec succès (admin@quincastock.local / admin123)');
    }
  }
}

export const authService = new AuthService();
