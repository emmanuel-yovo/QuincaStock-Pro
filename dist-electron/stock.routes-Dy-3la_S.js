import { t as e } from './prisma-CJLiqeTB.js';
import { t } from './sync.repository-DTuULF0j.js';
import { authService as n } from './auth.service-Bau5V4OX.js';
import { t as r } from './catalog.service-DfQXpP7y.js';
import { ipcMain as i } from 'electron';
import { randomUUID as a } from 'crypto';
var o = new (class {
    async createMovement(n) {
      return await e.$transaction(async (e) => {
        let r = await e.product.findUnique({ where: { id: n.productId } });
        if (!r) throw Error('Produit introuvable');
        let i = r.stockCurrent,
          o = i + n.quantity,
          s = a(),
          c = await e.stockMovement.create({
            data: {
              ...n,
              previousStock: i,
              newStock: o,
              operationId: s,
            },
          }),
          l = await e.product.update({
            where: { id: r.id },
            data: { stockCurrent: o },
          });
        return (
          await t(e, 'StockMovement', c.id, 'INSERT', c),
          await t(e, 'Product', l.id, 'UPDATE', l),
          c
        );
      });
    }
    async listMovements(t) {
      let n = { deletedAt: null };
      return (
        t?.productId && (n.productId = t.productId),
        t?.type && (n.type = t.type),
        t?.userId && (n.userId = t.userId),
        (t?.startDate || t?.endDate) &&
          ((n.date = {}),
          t.startDate && (n.date.gte = t.startDate),
          t.endDate && (n.date.lte = t.endDate)),
        await e.stockMovement.findMany({
          where: n,
          include: {
            product: !0,
            user: !0,
          },
          orderBy: { date: 'desc' },
        })
      );
    }
    async getLowStockProducts() {
      return await e.product.findMany({
        where: {
          deletedAt: null,
          stockCurrent: { lte: e.product.fields.stockMin },
        },
        include: {
          category: !0,
          supplier: !0,
        },
        orderBy: { stockCurrent: 'asc' },
      });
    }
    async getOutOfStockProducts() {
      return await e.product.findMany({
        where: {
          deletedAt: null,
          stockCurrent: { lte: 0 },
        },
        include: {
          category: !0,
          supplier: !0,
        },
        orderBy: { name: 'asc' },
      });
    }
  })(),
  s = new (class {
    async createEntry(e, t, n, r, i, a) {
      if (t <= 0) throw Error('La quantité doit être supérieure à 0');
      return await o.createMovement({
        productId: e,
        userId: n,
        type: 'PURCHASE',
        quantity: t,
        reason: r,
        referenceType: i,
        referenceId: a,
      });
    }
    async createExit(e, t, n, r, i, a) {
      if (t <= 0) throw Error('La quantité doit être supérieure à 0');
      return await o.createMovement({
        productId: e,
        userId: n,
        type: 'SALE',
        quantity: -t,
        reason: r,
        referenceType: i,
        referenceId: a,
      });
    }
    async createAdjustment(e, t, n, r) {
      if (t < 0) throw Error('Le stock ne peut pas être négatif');
      let { prisma: i } = await import('./prisma-CJLiqeTB.js').then((e) => e.n),
        a = await i.product.findUnique({ where: { id: e } });
      if (!a) throw Error('Produit introuvable');
      let s = t - a.stockCurrent;
      if (s === 0) throw Error('Le stock est déjà à cette valeur');
      return await o.createMovement({
        productId: e,
        userId: n,
        type: s > 0 ? 'ADJUSTMENT_IN' : 'ADJUSTMENT_OUT',
        quantity: s,
        reason: r,
      });
    }
    async getMovements(e) {
      return await o.listMovements(e);
    }
    async getDashboardSummary() {
      let e = await o.getLowStockProducts(),
        t = await o.getOutOfStockProducts();
      return {
        lowStockCount: e.length,
        outOfStockCount: t.length,
        lowStockProducts: e,
        outOfStockProducts: t,
      };
    }
  })();
//#endregion
//#region electron/ipc/routes/stock.routes.ts
function c(e) {
  if (!n.hasPermission(e)) throw Error('Non autorisé');
}
function l() {
  (i.handle('stock:list', async () => (c('stock:read'), await r.listProducts())),
    i.handle('stock:movements', async (e, t) => (c('stock:read'), await s.getMovements(t))),
    i.handle(
      'stock:create-entry',
      async (e, { productId: t, quantity: r, reason: i, referenceType: a, referenceId: o }) => {
        c('stock:write');
        let l = n.currentUser;
        if (!l) throw Error('Utilisateur non connecté');
        return await s.createEntry(t, r, l.id, i, a, o);
      },
    ),
    i.handle(
      'stock:create-exit',
      async (e, { productId: t, quantity: r, reason: i, referenceType: a, referenceId: o }) => {
        c('stock:write');
        let l = n.currentUser;
        if (!l) throw Error('Utilisateur non connecté');
        return await s.createExit(t, r, l.id, i, a, o);
      },
    ),
    i.handle('stock:create-adjustment', async (e, { productId: t, newQuantity: r, reason: i }) => {
      c('stock:write');
      let a = n.currentUser;
      if (!a) throw Error('Utilisateur non connecté');
      return await s.createAdjustment(t, r, a.id, i);
    }),
    i.handle('stock:summary', async () => (c('stock:read'), await s.getDashboardSummary())));
}
//#endregion
export { l as registerStockRoutes };
