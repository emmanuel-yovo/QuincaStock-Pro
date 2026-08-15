import { contextBridge as e, ipcRenderer as t } from 'electron';
//#region electron/preload.ts
e.exposeInMainWorld('electron', {
  invoke: (e, ...n) => t.invoke(e, ...n),
  auth: {
    login: (e, n) => t.invoke('auth:login', e, n),
    logout: () => t.invoke('auth:logout'),
    getCurrentUser: () => t.invoke('auth:getCurrentUser'),
  },
  users: {
    list: () => t.invoke('users:list'),
    create: (e) => t.invoke('users:create', e),
    update: (e, n) => t.invoke('users:update', e, n),
    roles: () => t.invoke('users:roles'),
  },
  pos: {
    processSale: (e) => t.invoke('pos:process-sale', e),
    searchSales: (e) => t.invoke('pos:search-sales', e),
    getSaleDetails: (e) => t.invoke('pos:get-sale', e),
  },
  company: {
    getSettings: () => t.invoke('company:get'),
    updateSettings: (e) => t.invoke('company:update', e),
  },
  receipt: {
    preview: (e) => t.invoke('receipt:preview', e),
    print: (e, n) =>
      t.invoke('receipt:print', {
        saleId: e,
        deviceName: n,
      }),
    pdf: (e) => t.invoke('receipt:pdf', e),
  },
  export: { exportSales: (e) => t.invoke('sales:export', e) },
  catalog: {
    listCategories: () => t.invoke('catalog:listCategories'),
    createCategory: (e) => t.invoke('catalog:createCategory', e),
    listSuppliers: () => t.invoke('catalog:listSuppliers'),
    createSupplier: (e) => t.invoke('catalog:createSupplier', e),
    listProducts: () => t.invoke('catalog:listProducts'),
    createProduct: (e) => t.invoke('catalog:createProduct', e),
    updateProduct: (e, n) => t.invoke('catalog:updateProduct', e, n),
    deleteProduct: (e) => t.invoke('catalog:deleteProduct', e),
  },
  stock: {
    list: () => t.invoke('stock:list'),
    movements: (e) => t.invoke('stock:movements', e),
    createEntry: (e, n, r, i, a) =>
      t.invoke('stock:create-entry', {
        productId: e,
        quantity: n,
        reason: r,
        referenceType: i,
        referenceId: a,
      }),
    createExit: (e, n, r, i, a) =>
      t.invoke('stock:create-exit', {
        productId: e,
        quantity: n,
        reason: r,
        referenceType: i,
        referenceId: a,
      }),
    createAdjustment: (e, n, r) =>
      t.invoke('stock:create-adjustment', {
        productId: e,
        newQuantity: n,
        reason: r,
      }),
    summary: () => t.invoke('stock:summary'),
  },
});
//#endregion
export {};
