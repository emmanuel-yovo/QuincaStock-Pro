import { a as e, i as t, n, r, t as i } from './router-Ca8iE8aa.js';
import { t as a } from './catalog.service-DsSyru-f.js';
//#region electron/ipc/routes/catalog.routes.ts
function o() {
  (i({
    channel: 'catalog:categories:list',
    requirePermission: 'products:read',
    handler: async () => await a.listCategories(),
  }),
    i({
      channel: 'catalog:categories:create',
      requirePermission: 'products:write',
      schema: t({ name: e().min(1) }),
      handler: async (e) => await a.createCategory(e.name),
    }),
    i({
      channel: 'catalog:suppliers:list',
      requirePermission: 'products:read',
      handler: async () => await a.listSuppliers(),
    }),
    i({
      channel: 'catalog:suppliers:create',
      requirePermission: 'products:write',
      schema: t({
        name: e().min(1),
        contact: e().optional(),
      }),
      handler: async (e) => await a.createSupplier(e),
    }),
    i({
      channel: 'catalog:products:list',
      requirePermission: 'products:read',
      handler: async () => await a.listProducts(),
    }),
    i({
      channel: 'catalog:products:create',
      requirePermission: 'products:write',
      schema: t({
        sku: e().min(1),
        barcode: e().optional(),
        name: e().min(1),
        description: e().optional(),
        pricePurchase: r().min(0),
        priceSale: r().min(0),
        stockCurrent: r().int().min(0).optional(),
        stockMin: r().int().min(0).optional(),
        categoryId: e().uuid(),
        supplierId: e().uuid().optional(),
      }),
      handler: async (e) => await a.createProduct(e),
    }),
    i({
      channel: 'catalog:products:update',
      requirePermission: 'products:write',
      schema: t({
        id: e().uuid(),
        sku: e().optional(),
        barcode: e().optional(),
        name: e().optional(),
        description: e().optional(),
        pricePurchase: r().min(0).optional(),
        priceSale: r().min(0).optional(),
        stockMin: r().int().min(0).optional(),
        categoryId: e().uuid().optional(),
        supplierId: e().uuid().optional(),
        active: n().optional(),
      }),
      handler: async (e) => {
        let { id: t, ...n } = e;
        return await a.updateProduct(t, n);
      },
    }));
}
//#endregion
export { o as registerCatalogRoutes };
