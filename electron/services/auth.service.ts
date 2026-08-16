import { userRepository } from '../repositories/user.repository';
import { supabaseDataSource } from './supabase.service';
import { connectivityService } from './connectivity.service';
import { prisma } from './prisma';
import bcrypt from 'bcryptjs';
import { safeStorage, app } from 'electron';
import fs from 'node:fs';
import { pathService } from './path.service';

function parseJwt(token: string) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join(''),
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
}

export class AuthService {
  private currentUser: any = null;
  private OFFLINE_AUTH_MAX_DAYS = 7;
  private authFilePath = pathService.getAuthFilePath();

  async login(email: string, passwordPlain: string) {
    const isOnline = connectivityService.isOnline;
    const userLocal = await userRepository.findByEmail(email);
    let onlineSuccess = false;

    if (isOnline) {
      try {
        const { data, error } = await supabaseDataSource.signInWithPassword(email, passwordPlain);
        if (error) {
          throw new Error(`Supabase Auth Error: ${error.message}`);
        }

        if (!userLocal) {
          throw new Error("Utilisateur reconnu en ligne mais aucun rôle local n'est assigné.");
        }
        onlineSuccess = true;

        // Stockage sécurisé du JWT
        if (data.session?.access_token) {
          this.saveTokenSecurely(data.session.access_token);
          await supabaseDataSource.setAuthToken(
            data.session.access_token,
            data.session.refresh_token || '',
          );
        }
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

    // Validation Hors Ligne via safeStorage JWT si disponible
    let jwtDecoded = null;
    const savedToken = this.getTokenSecurely();
    if (savedToken) {
      jwtDecoded = parseJwt(savedToken);
      if (jwtDecoded && jwtDecoded.exp * 1000 > Date.now()) {
        await supabaseDataSource.setAuthToken(savedToken);
      } else if (!onlineSuccess) {
        // Token expiré et offline -> on retombe sur la logique locale
        console.warn('JWT expiré hors ligne');
      }
    }

    if (!onlineSuccess) {
      if (!userLocal.lastOnlineAuth) {
        throw new Error('Connexion réseau requise pour la première authentification.');
      }

      const now = new Date();
      const diffTime = Math.abs(now.getTime() - new Date(userLocal.lastOnlineAuth).getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays > this.OFFLINE_AUTH_MAX_DAYS) {
        throw new Error(
          `Connexion refusée : votre dernière connexion en ligne remonte à plus de ${this.OFFLINE_AUTH_MAX_DAYS} jours.`,
        );
      }
    } else {
      await prisma.user.update({
        where: { id: userLocal.id },
        data: { lastOnlineAuth: new Date() },
      });
    }

    const { passwordHash, ...userWithoutPassword } = userLocal;
    const permissions = (userLocal.role?.permissions || []).map((p: any) => p.permission?.name).filter(Boolean);

    // Si on a un JWT, on l'attache (ou au moins ses rôles si définis dans app_metadata)
    // Supabase JWT claims contient souvent { app_metadata: { role: ... } } ou autre
    // Pour l'instant on garde les rôles locaux pour la compatibilité, mais on pourrait
    // utiliser le JWT pour valider.

    const loggedUser = {
      ...userWithoutPassword,
      permissions,
      token_exp: jwtDecoded ? jwtDecoded.exp : null,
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
    if (fs.existsSync(this.authFilePath)) {
      fs.unlinkSync(this.authFilePath);
    }
  }

  private saveTokenSecurely(token: string) {
    if (safeStorage.isEncryptionAvailable()) {
      const encrypted = safeStorage.encryptString(token);
      fs.writeFileSync(this.authFilePath, encrypted);
    } else {
      console.warn('safeStorage non disponible, le token ne sera pas stocké');
    }
  }

  private getTokenSecurely(): string | null {
    if (!fs.existsSync(this.authFilePath)) return null;
    if (!safeStorage.isEncryptionAvailable()) return null;

    try {
      const encrypted = fs.readFileSync(this.authFilePath);
      return safeStorage.decryptString(encrypted);
    } catch (e) {
      console.error('Erreur de décryptage du token', e);
      return null;
    }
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
