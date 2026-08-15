import { a as e, i as t, t as n } from './router-Ca8iE8aa.js';
import { authService as r } from './auth.service-D-a8XPi0.js';
//#region electron/ipc/routes/auth.routes.ts
function i() {
  (n({
    channel: 'auth:login',
    schema: t({
      email: e().email(),
      password: e().min(1),
    }),
    handler: async (e) => await r.login(e.email, e.password),
  }),
    n({
      channel: 'auth:setupAdmin',
      handler: async () => (await r.setupInitialAdmin(), !0),
    }),
    n({
      channel: 'auth:logout',
      handler: () => (r.logout(), !0),
    }));
}
//#endregion
export { i as registerAuthRoutes };
