import { t as e } from './prisma-CKkXeCDg.js';
import { n as t, t as n } from './bcryptjs-C6Cm64ln.js';
import { n as r, t as i } from './connectivity.service-29W2n4ks.js';
var a = new (class {
  currentUser = null;
  OFFLINE_AUTH_MAX_DAYS = 7;
  async login(a, o) {
    let s = i.isOnline,
      c = await t.findByEmail(a),
      l = !1;
    if (s)
      try {
        let { data: e, error: t } = await r.signInWithPassword(a, o);
        if (t) throw Error(`Supabase Auth Error: ${t.message}`);
        if (!c) throw Error("Utilisateur reconnu en ligne mais aucun rôle local n'est assigné.");
        l = !0;
      } catch (e) {
        console.warn('Online login failed, falling back to local auth if possible', e);
      }
    if (!c) throw Error('Identifiants invalides');
    if (!c.active || c.deletedAt) throw Error('Ce compte utilisateur est désactivé');
    if (!(await n.compare(o, c.passwordHash))) throw Error('Identifiants invalides');
    if (l)
      await e.user.update({
        where: { id: c.id },
        data: { lastOnlineAuth: /* @__PURE__ */ new Date() },
      });
    else {
      if (!c.lastOnlineAuth)
        throw Error('Connexion réseau requise pour la première authentification.');
      let e = Math.abs(/* @__PURE__ */ new Date().getTime() - new Date(c.lastOnlineAuth).getTime());
      if (Math.ceil(e / 864e5) > this.OFFLINE_AUTH_MAX_DAYS)
        throw Error(
          `Connexion refusée : votre dernière connexion en ligne remonte à plus de ${this.OFFLINE_AUTH_MAX_DAYS} jours. Veuillez vous reconnecter à Internet.`,
        );
    }
    let { passwordHash: u, ...d } = c,
      f = c.role.permissions.map((e) => e.permission.name),
      p = {
        ...d,
        permissions: f,
      };
    return ((this.currentUser = p), p);
  }
  hasPermission(e) {
    return this.currentUser ? this.currentUser.permissions.includes(e) : !1;
  }
  logout() {
    this.currentUser = null;
  }
  async setupInitialAdmin() {
    if ((await t.count()) === 0) {
      let e = await n.hash('admin123', 10);
      (await t.createAdminRoleAndPermissions(e),
        console.log('Utilisateur admin créé avec succès (admin@quincastock.local / admin123)'));
    }
  }
})();
//#endregion
export { a as authService };
