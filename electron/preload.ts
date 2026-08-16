import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electron', {
  auth: {
    login: (data: any) => ipcRenderer.invoke('auth:login', data),
    logout: () => ipcRenderer.invoke('auth:logout'),
    getCurrentUser: () => ipcRenderer.invoke('auth:getCurrentUser'),
  },

  users: {
    list: () => ipcRenderer.invoke('users:list'),
    create: (data: any) => ipcRenderer.invoke('users:create', data),
    update: (id: string, data: any) => ipcRenderer.invoke('users:update', id, data),
    roles: () => ipcRenderer.invoke('users:roles'),
  },

  pos: {
    processSale: (data: any) => ipcRenderer.invoke('pos:process-sale', data),
    searchSales: (filters?: any) => ipcRenderer.invoke('pos:search-sales', filters),
    getSaleDetails: (id: string) => ipcRenderer.invoke('pos:get-sale', id),
  },
  company: {
    getSettings: () => ipcRenderer.invoke('company:get'),
    updateSettings: (data: any) => ipcRenderer.invoke('company:update', data),
  },
  supplier: {
    list: () => ipcRenderer.invoke('supplier:list'),
    get: (id: string) => ipcRenderer.invoke('supplier:get', id),
    create: (data: any) => ipcRenderer.invoke('supplier:create', data),
    update: (id: string, data: any) => ipcRenderer.invoke('supplier:update', { id, data }),
    disable: (id: string) => ipcRenderer.invoke('supplier:disable', id),
  },
  purchase: {
    list: () => ipcRenderer.invoke('purchase:list'),
    get: (id: string) => ipcRenderer.invoke('purchase:get', id),
    create: (data: any) => ipcRenderer.invoke('purchase:create', data),
    receive: (id: string, items: any[]) => ipcRenderer.invoke('purchase:receive', { id, items }),
    cancel: (id: string) => ipcRenderer.invoke('purchase:cancel', id),
  },
  supplierPayment: {
    list: (supplierId?: string) => ipcRenderer.invoke('supplier-payment:list', supplierId),
    create: (data: any) => ipcRenderer.invoke('supplier-payment:create', data),
  },
  expenseCategory: {
    list: () => ipcRenderer.invoke('expense-category:list'),
    create: (data: any) => ipcRenderer.invoke('expense-category:create', data),
    update: (id: string, data: any) => ipcRenderer.invoke('expense-category:update', { id, data }),
    disable: (id: string) => ipcRenderer.invoke('expense-category:disable', id),
  },
  expense: {
    list: () => ipcRenderer.invoke('expense:list'),
    get: (id: string) => ipcRenderer.invoke('expense:get', id),
    create: (data: any) => ipcRenderer.invoke('expense:create', data),
    cancel: (id: string) => ipcRenderer.invoke('expense:cancel', id),
  },
  finance: {
    dashboard: (startDate: string, endDate: string) =>
      ipcRenderer.invoke('finance:dashboard', { startDate, endDate }),
    cashReport: (date: string) => ipcRenderer.invoke('finance:cash-report', date),
  },
  customer: {
    list: () => ipcRenderer.invoke('customer:list'),
    get: (id: string) => ipcRenderer.invoke('customer:get', id),
    create: (data: any) => ipcRenderer.invoke('customer:create', data),
    update: (id: string, data: any) => ipcRenderer.invoke('customer:update', { id, data }),
    disable: (id: string) => ipcRenderer.invoke('customer:disable', id),
    balance: (id: string) => ipcRenderer.invoke('customer:balance', id),
    history: (id: string) => ipcRenderer.invoke('customer:history', id),
  },
  customerPayment: {
    create: (data: any) => ipcRenderer.invoke('customer-payment:create', data),
    list: (customerId?: string) => ipcRenderer.invoke('customer-payment:list', customerId),
  },
  receivables: {
    report: () => ipcRenderer.invoke('receivables:report'),
  },
  receipt: {
    preview: (saleId: string) => ipcRenderer.invoke('receipt:preview', saleId),
    print: (saleId: string, deviceName?: string) =>
      ipcRenderer.invoke('receipt:print', { saleId, deviceName }),
    pdf: (saleId: string) => ipcRenderer.invoke('receipt:pdf', saleId),
    reprint: (saleId: string, deviceName?: string) =>
      ipcRenderer.invoke('receipt:reprint', { saleId, deviceName }),
  },
  inventory: {
    list: () => ipcRenderer.invoke('inventory:list'),
    get: (sessionId: string) => ipcRenderer.invoke('inventory:get', sessionId),
    create: (data: any) => ipcRenderer.invoke('inventory:create', data),
    count: (data: any) => ipcRenderer.invoke('inventory:count', data),
    validate: (sessionId: string, override?: boolean) =>
      ipcRenderer.invoke('inventory:validate', { sessionId, override }),
    cancel: (sessionId: string) => ipcRenderer.invoke('inventory:cancel', sessionId),
  },
  cashSession: {
    list: () => ipcRenderer.invoke('cash:list'),
    open: (data: any) => ipcRenderer.invoke('cash:open', data),
    summary: (sessionId: string) => ipcRenderer.invoke('cash:summary', sessionId),
    close: (data: any) => ipcRenderer.invoke('cash:close', data),
  },
  audit: {
    list: () => ipcRenderer.invoke('audit:list'),
  },
  dashboard: {
    get: () => ipcRenderer.invoke('dashboard:get'),
  },
  export: {
    exportSales: (filters?: any) => ipcRenderer.invoke('sales:export', filters),
  },

  catalog: {
    listCategories: () => ipcRenderer.invoke('catalog:categories:list'),
    createCategory: (name: string) => ipcRenderer.invoke('catalog:categories:create', name),

    listSuppliers: () => ipcRenderer.invoke('catalog:suppliers:list'),
    createSupplier: (data: any) => ipcRenderer.invoke('catalog:suppliers:create', data),

    listProducts: () => ipcRenderer.invoke('catalog:products:list'),
    createProduct: (data: any) => ipcRenderer.invoke('catalog:products:create', data),
    updateProduct: (id: string, data: any) =>
      ipcRenderer.invoke('catalog:products:update', id, data),
    deleteProduct: (id: string) => ipcRenderer.invoke('catalog:products:delete', id),
  },

  stock: {
    list: () => ipcRenderer.invoke('stock:list'),
    movements: (filters?: any) => ipcRenderer.invoke('stock:movements', filters),
    createEntry: (
      productId: string,
      quantity: number,
      reason?: string,
      referenceType?: string,
      referenceId?: string,
    ) =>
      ipcRenderer.invoke('stock:create-entry', {
        productId,
        quantity,
        reason,
        referenceType,
        referenceId,
      }),
    createExit: (
      productId: string,
      quantity: number,
      reason?: string,
      referenceType?: string,
      referenceId?: string,
    ) =>
      ipcRenderer.invoke('stock:create-exit', {
        productId,
        quantity,
        reason,
        referenceType,
        referenceId,
      }),
    createAdjustment: (productId: string, newQuantity: number, reason?: string) =>
      ipcRenderer.invoke('stock:create-adjustment', { productId, newQuantity, reason }),
    summary: () => ipcRenderer.invoke('stock:summary'),
  },
});
