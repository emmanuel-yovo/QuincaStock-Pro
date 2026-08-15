import { t as e } from './prisma-CKkXeCDg.js';
import { t } from './sync.repository-DTuULF0j.js';
var n = new (class {
    async listCategories() {
      return await e.category.findMany({
        where: { deletedAt: null },
        include: { _count: { select: { products: { where: { deletedAt: null } } } } },
        orderBy: { name: 'asc' },
      });
    }
    async createCategory(n) {
      return await e.$transaction(async (e) => {
        let r = await e.category.create({ data: n });
        return (await t(e, 'Category', r.id, 'INSERT', r), r);
      });
    }
    async listSuppliers() {
      return await e.supplier.findMany({
        where: { deletedAt: null },
        orderBy: { name: 'asc' },
      });
    }
    async createSupplier(n) {
      return await e.$transaction(async (e) => {
        let r = await e.supplier.create({ data: n });
        return (await t(e, 'Supplier', r.id, 'INSERT', r), r);
      });
    }
    async listProducts() {
      return await e.product.findMany({
        where: { deletedAt: null },
        include: {
          category: !0,
          supplier: !0,
        },
        orderBy: { name: 'asc' },
      });
    }
    async createProduct(n) {
      return await e.$transaction(async (e) => {
        let r = await e.product.create({
          data: n,
          include: {
            category: !0,
            supplier: !0,
          },
        });
        return (await t(e, 'Product', r.id, 'INSERT', r), r);
      });
    }
    async updateProduct(n, r) {
      return await e.$transaction(async (e) => {
        let i = await e.product.update({
          where: { id: n },
          data: r,
          include: {
            category: !0,
            supplier: !0,
          },
        });
        return (await t(e, 'Product', i.id, 'UPDATE', i), i);
      });
    }
    async deleteProduct(n) {
      return await e.$transaction(async (e) => {
        let r = await e.product.update({
          where: { id: n },
          data: { deletedAt: /* @__PURE__ */ new Date() },
        });
        return (
          await t(e, 'Product', r.id, 'DELETE', {
            id: n,
            deletedAt: r.deletedAt,
          }),
          r
        );
      });
    }
  })(),
  r = new (class {
    async listCategories() {
      return await n.listCategories();
    }
    async createCategory(e) {
      return await n.createCategory({ name: e });
    }
    async listSuppliers() {
      return await n.listSuppliers();
    }
    async createSupplier(e) {
      return await n.createSupplier(e);
    }
    async listProducts() {
      return await n.listProducts();
    }
    async createProduct(e) {
      return await n.createProduct({
        ...e,
        stockCurrent: e.stockCurrent || 0,
        stockMin: e.stockMin || 5,
        active: !0,
      });
    }
    async updateProduct(e, t) {
      return await n.updateProduct(e, t);
    }
    async deleteProduct(e) {
      return await n.deleteProduct(e);
    }
  })();
//#endregion
export { r as t };
