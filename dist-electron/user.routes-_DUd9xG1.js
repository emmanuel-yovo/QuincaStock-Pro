import { a as e, i as t, n, t as r } from './router-Ca8iE8aa.js';
import { n as i, t as a } from './bcryptjs-BSaggnaa.js';
var o = new (class {
  async listUsers() {
    return (await i.listUsers()).map((e) => {
      let { passwordHash: t, ...n } = e;
      return n;
    });
  }
  async createUser(e) {
    let t = await a.hash(e.passwordPlain, 10),
      { passwordHash: n, ...r } = await i.createUser({
        name: e.name,
        email: e.email,
        roleId: e.roleId,
        passwordHash: t,
        active: !0,
      });
    return r;
  }
  async updateUser(e, t) {
    let { passwordHash: n, ...r } = await i.updateUser(e, t);
    return r;
  }
  async listRoles() {
    return await i.listRoles();
  }
})();
//#endregion
//#region electron/ipc/routes/user.routes.ts
function s() {
  (r({
    channel: 'users:list',
    requirePermission: 'users:read',
    handler: async () => await o.listUsers(),
  }),
    r({
      channel: 'users:create',
      requirePermission: 'users:write',
      schema: t({
        name: e().min(2),
        email: e().email(),
        roleId: e().uuid(),
        passwordPlain: e().min(6),
      }),
      handler: async (e) => await o.createUser(e),
    }),
    r({
      channel: 'users:update',
      requirePermission: 'users:write',
      schema: t({
        id: e().uuid(),
        name: e().min(2).optional(),
        email: e().email().optional(),
        roleId: e().uuid().optional(),
        active: n().optional(),
      }),
      handler: async (e) => {
        let { id: t, ...n } = e;
        return await o.updateUser(t, n);
      },
    }),
    r({
      channel: 'roles:list',
      requirePermission: 'users:read',
      handler: async () => await o.listRoles(),
    }));
}
//#endregion
export { s as registerUserRoutes };
