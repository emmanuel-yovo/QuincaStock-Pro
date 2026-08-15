import { a as e, r as t } from './connectivity.service-CoUXWP2w.js';
import { a as n, t as r } from './auth.service-DHBktraq.js';
import { ipcMain as i } from 'electron';
import { randomUUID as a } from 'crypto';
var o = new (class {
    async listCategories() {
      return await t.category.findMany({
        where: { deletedAt: null },
        include: { _count: { select: { products: { where: { deletedAt: null } } } } },
        orderBy: { name: 'asc' },
      });
    }
    async createCategory(e) {
      return await t.$transaction(async (t) => {
        let r = await t.category.create({ data: e });
        return (await n(t, 'Category', r.id, 'INSERT', r), r);
      });
    }
    async listSuppliers() {
      return await t.supplier.findMany({
        where: { deletedAt: null },
        orderBy: { name: 'asc' },
      });
    }
    async createSupplier(e) {
      return await t.$transaction(async (t) => {
        let r = await t.supplier.create({ data: e });
        return (await n(t, 'Supplier', r.id, 'INSERT', r), r);
      });
    }
    async listProducts() {
      return await t.product.findMany({
        where: { deletedAt: null },
        include: {
          category: !0,
          supplier: !0,
        },
        orderBy: { name: 'asc' },
      });
    }
    async createProduct(e) {
      return await t.$transaction(async (t) => {
        let r = await t.product.create({
          data: e,
          include: {
            category: !0,
            supplier: !0,
          },
        });
        return (await n(t, 'Product', r.id, 'INSERT', r), r);
      });
    }
    async updateProduct(e, r) {
      return await t.$transaction(async (t) => {
        let i = await t.product.update({
          where: { id: e },
          data: r,
          include: {
            category: !0,
            supplier: !0,
          },
        });
        return (await n(t, 'Product', i.id, 'UPDATE', i), i);
      });
    }
    async deleteProduct(e) {
      return await t.$transaction(async (t) => {
        let r = await t.product.update({
          where: { id: e },
          data: { deletedAt: /* @__PURE__ */ new Date() },
        });
        return (
          await n(t, 'Product', r.id, 'DELETE', {
            id: e,
            deletedAt: r.deletedAt,
          }),
          r
        );
      });
    }
  })(),
  s = new (class {
    async listCategories() {
      return await o.listCategories();
    }
    async createCategory(e) {
      return await o.createCategory({ name: e });
    }
    async listSuppliers() {
      return await o.listSuppliers();
    }
    async createSupplier(e) {
      return await o.createSupplier(e);
    }
    async listProducts() {
      return await o.listProducts();
    }
    async createProduct(e) {
      return await o.createProduct({
        ...e,
        stockCurrent: e.stockCurrent || 0,
        stockMin: e.stockMin || 5,
        active: !0,
      });
    }
    async updateProduct(e, t) {
      return await o.updateProduct(e, t);
    }
    async deleteProduct(e) {
      return await o.deleteProduct(e);
    }
  })(),
  c = new (class {
    async createMovement(e) {
      return await t.$transaction(async (t) => {
        let r = await t.product.findUnique({ where: { id: e.productId } });
        if (!r) throw Error('Produit introuvable');
        let i = r.stockCurrent,
          o = i + e.quantity,
          s = a(),
          c = await t.stockMovement.create({
            data: {
              ...e,
              previousStock: i,
              newStock: o,
              operationId: s,
            },
          }),
          l = await t.product.update({
            where: { id: r.id },
            data: { stockCurrent: o },
          });
        return (
          await n(t, 'StockMovement', c.id, 'INSERT', c),
          await n(t, 'Product', l.id, 'UPDATE', l),
          c
        );
      });
    }
    async listMovements(e) {
      let n = { deletedAt: null };
      return (
        e?.productId && (n.productId = e.productId),
        e?.type && (n.type = e.type),
        e?.userId && (n.userId = e.userId),
        (e?.startDate || e?.endDate) &&
          ((n.date = {}),
          e.startDate && (n.date.gte = e.startDate),
          e.endDate && (n.date.lte = e.endDate)),
        await t.stockMovement.findMany({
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
      return await t.product.findMany({
        where: {
          deletedAt: null,
          stockCurrent: { lte: t.product.fields.stockMin },
        },
        include: {
          category: !0,
          supplier: !0,
        },
        orderBy: { stockCurrent: 'asc' },
      });
    }
    async getOutOfStockProducts() {
      return await t.product.findMany({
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
  l = new (class {
    async createEntry(e, t, n, r, i, a) {
      if (t <= 0) throw Error('La quantité doit être supérieure à 0');
      return await c.createMovement({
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
      return await c.createMovement({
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
      let { prisma: i } = await import('./connectivity.service-CoUXWP2w.js').then((e) => e.i),
        a = await i.product.findUnique({ where: { id: e } });
      if (!a) throw Error('Produit introuvable');
      let o = t - a.stockCurrent;
      if (o === 0) throw Error('Le stock est déjà à cette valeur');
      return await c.createMovement({
        productId: e,
        userId: n,
        type: o > 0 ? 'ADJUSTMENT_IN' : 'ADJUSTMENT_OUT',
        quantity: o,
        reason: r,
      });
    }
    async getMovements(e) {
      return await c.listMovements(e);
    }
    async getDashboardSummary() {
      let e = await c.getLowStockProducts(),
        t = await c.getOutOfStockProducts();
      return {
        lowStockCount: e.length,
        outOfStockCount: t.length,
        lowStockProducts: e,
        outOfStockProducts: t,
      };
    }
  })(),
  u = /* @__PURE__ */ e({ registerStockRoutes: () => f });
function d(e) {
  if (!r.hasPermission(e)) throw Error('Non autorisé');
}
function f() {
  (i.handle('stock:list', async () => (d('stock:read'), await s.listProducts())),
    i.handle('stock:movements', async (e, t) => (d('stock:read'), await l.getMovements(t))),
    i.handle(
      'stock:create-entry',
      async (e, { productId: t, quantity: n, reason: i, referenceType: a, referenceId: o }) => {
        d('stock:write');
        let s = r.currentUser;
        if (!s) throw Error('Utilisateur non connecté');
        return await l.createEntry(t, n, s.id, i, a, o);
      },
    ),
    i.handle(
      'stock:create-exit',
      async (e, { productId: t, quantity: n, reason: i, referenceType: a, referenceId: o }) => {
        d('stock:write');
        let s = r.currentUser;
        if (!s) throw Error('Utilisateur non connecté');
        return await l.createExit(t, n, s.id, i, a, o);
      },
    ),
    i.handle('stock:create-adjustment', async (e, { productId: t, newQuantity: n, reason: i }) => {
      d('stock:write');
      let a = r.currentUser;
      if (!a) throw Error('Utilisateur non connecté');
      return await l.createAdjustment(t, n, a.id, i);
    }),
    i.handle('stock:summary', async () => (d('stock:read'), await l.getDashboardSummary())));
}
//#endregion
export { s as n, u as t };
