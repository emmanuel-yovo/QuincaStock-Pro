import { t as e } from './prisma-CJLiqeTB.js';
import { n as t, t as n } from './connectivity.service-CJc7Vmxq.js';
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
    let t = /* @__PURE__ */ new Date();
    (t.setDate(t.getDate() - 7),
      await e.syncQueue.deleteMany({
        where: {
          status: 'DONE',
          updatedAt: { lt: t },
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
        r = await e.syncQueue.findMany({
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
            await e.syncQueue.update({
              where: { id: n.id },
              data: {
                status: 'PROCESSING',
                lastAttemptAt: /* @__PURE__ */ new Date(),
              },
            });
            let r = JSON.parse(n.payload),
              i = t.getClient(),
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
            await e.syncQueue.update({
              where: { id: n.id },
              data: {
                status: 'DONE',
                error: null,
              },
            });
          } catch (t) {
            (console.error(`Erreur Push [${n.entity}]`, t), i.add(n.entityId));
            let r = this.calculateNextRetry(n.retryCount);
            await e.syncQueue.update({
              where: { id: n.id },
              data: {
                status: n.retryCount >= this.MAX_RETRIES ? 'FAILED' : 'RETRY',
                error: t.message || 'Unknown error',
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
      let n = await e.settings.findUnique({ where: { key: 'LAST_PULL_SYNC' } }),
        r = n?.value ? new Date(n.value).toISOString() : /* @__PURE__ */ new Date(0).toISOString(),
        i = /* @__PURE__ */ new Date().toISOString(),
        a = t.getClient(),
        o = 1e3;
      for (let t of ['products', 'categories', 'suppliers', 'users']) {
        let n = !0,
          s = 0;
        for (; n;) {
          let { data: c, error: l } = await a
            .from(t)
            .select('*')
            .gt('updatedAt', r)
            .order('updatedAt', { ascending: !0 })
            .range(s, s + o - 1);
          if (l) {
            (console.error(`Erreur Pull pagination ${t}`, l), (n = !1));
            break;
          }
          if (!c || c.length === 0) {
            n = !1;
            break;
          }
          (await e.$transaction(async (e) => {
            for (let n of c) {
              let r = t === 'categories' ? 'category' : t.endsWith('s') ? t.slice(0, -1) : t,
                a = await e[r].findUnique({ where: { id: n.id } });
              a
                ? new Date(n.updatedAt) > new Date(a.updatedAt) &&
                  (await e[r].update({
                    where: { id: n.id },
                    data: {
                      ...n,
                      syncedAt: new Date(i),
                    },
                  }))
                : await e[r].create({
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
      await e.settings.upsert({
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
