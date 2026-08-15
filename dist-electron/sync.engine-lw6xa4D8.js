import { n as e, r as t, t as n } from './connectivity.service-CoUXWP2w.js';
var r = new (class {
  isPushing = !1;
  isPulling = !1;
  MAX_RETRIES = 5;
  constructor() {
    n.on('online', () => {
      (console.log('Connexion restaurée : Déclenchement de la synchronisation...'), this.sync());
    });
  }
  async sync() {
    n.isOnline && (this.isPushing || (await this.push()), this.isPulling || (await this.pull()));
  }
  async cleanupQueue() {
    let e = /* @__PURE__ */ new Date();
    (e.setDate(e.getDate() - 7),
      await t.syncQueue.deleteMany({
        where: {
          status: 'DONE',
          updatedAt: { lt: e },
        },
      }));
  }
  calculateNextRetry(e) {
    let t = /* @__PURE__ */ new Date(),
      n = 5;
    return (
      e === 1 ? (n = 15) : e === 2 ? (n = 30) : e === 3 ? (n = 60) : e >= 4 && (n = 120),
      new Date(t.getTime() + n * 1e3)
    );
  }
  async push() {
    this.isPushing = !0;
    try {
      await this.cleanupQueue();
      let n = /* @__PURE__ */ new Date(),
        r = await t.syncQueue.findMany({
          where: {
            status: { in: ['PENDING', 'RETRY'] },
            OR: [{ nextRetryAt: null }, { nextRetryAt: { lte: n } }],
          },
          orderBy: { createdAt: 'asc' },
          take: 50,
        }),
        i = /* @__PURE__ */ new Set();
      for (let n of r)
        if (!i.has(n.entityId))
          try {
            await t.syncQueue.update({
              where: { id: n.id },
              data: {
                status: 'PROCESSING',
                lastAttemptAt: /* @__PURE__ */ new Date(),
              },
            });
            let r = JSON.parse(n.payload),
              i = e.getClient(),
              a = n.entity.toLowerCase() + 's',
              o = n.entity === 'Category' ? 'categories' : a;
            if (
              [
                'User',
                'Role',
                'Permission',
                'RolePermission',
                'Category',
                'Product',
                'Supplier',
                'Customer',
              ].includes(n.entity)
            ) {
              if (
                n.operation === 'INSERT' ||
                n.operation === 'UPDATE' ||
                n.operation === 'DELETE'
              ) {
                let { error: e } = await i.from(o).upsert(r, { onConflict: 'id' });
                if (e) throw Error(e.message);
              }
            } else if (n.operation === 'INSERT') {
              let { error: e } = await i.from(o).upsert(r, { onConflict: 'id' });
              if (e) throw Error(e.message);
            } else {
              let { error: e } = await i.from(o).upsert(r, { onConflict: 'id' });
              if (e) throw Error(e.message);
            }
            await t.syncQueue.update({
              where: { id: n.id },
              data: {
                status: 'DONE',
                error: null,
              },
            });
          } catch (e) {
            (console.error(`Erreur Push [${n.entity}]`, e), i.add(n.entityId));
            let r = this.calculateNextRetry(n.retryCount);
            await t.syncQueue.update({
              where: { id: n.id },
              data: {
                status: n.retryCount >= this.MAX_RETRIES ? 'FAILED' : 'RETRY',
                error: e.message || 'Unknown error',
                retryCount: n.retryCount + 1,
                nextRetryAt: r,
              },
            });
          }
    } catch (e) {
      console.error('Erreur critique dans SyncEngine Push', e);
    } finally {
      this.isPushing = !1;
    }
  }
  async pull() {
    this.isPulling = !0;
    try {
      let n = await t.settings.findUnique({ where: { key: 'LAST_PULL_SYNC' } }),
        r = n?.value ? new Date(n.value).toISOString() : /* @__PURE__ */ new Date(0).toISOString(),
        i = /* @__PURE__ */ new Date().toISOString(),
        a = e.getClient(),
        o = 1e3;
      for (let e of ['products', 'categories', 'suppliers', 'users']) {
        let n = !0,
          s = 0;
        for (; n;) {
          let { data: c, error: l } = await a
            .from(e)
            .select('*')
            .gt('updatedAt', r)
            .order('updatedAt', { ascending: !0 })
            .range(s, s + o - 1);
          if (l) {
            (console.error(`Erreur Pull pagination ${e}`, l), (n = !1));
            break;
          }
          if (!c || c.length === 0) {
            n = !1;
            break;
          }
          (await t.$transaction(async (t) => {
            for (let n of c) {
              let r = e === 'categories' ? 'category' : e.endsWith('s') ? e.slice(0, -1) : e,
                a = await t[r].findUnique({ where: { id: n.id } });
              a
                ? new Date(n.updatedAt) > new Date(a.updatedAt) &&
                  (await t[r].update({
                    where: { id: n.id },
                    data: {
                      ...n,
                      syncedAt: new Date(i),
                    },
                  }))
                : await t[r].create({
                    data: {
                      ...n,
                      syncedAt: new Date(i),
                    },
                  });
            }
          }),
            (s += o),
            c.length < o && (n = !1));
        }
      }
      await t.settings.upsert({
        where: { key: 'LAST_PULL_SYNC' },
        update: { value: i },
        create: {
          key: 'LAST_PULL_SYNC',
          value: i,
        },
      });
    } catch (e) {
      console.error('Erreur critique dans SyncEngine Pull', e);
    } finally {
      this.isPulling = !1;
    }
  }
})();
//#endregion
export { r as syncEngine };
