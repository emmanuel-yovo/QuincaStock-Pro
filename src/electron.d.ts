export interface ElectronAPI {
  invoke(channel: string, ...args: any[]): Promise<any>;
  auth: {
    login: (data: { email: string; password?: string }) => Promise<any>;
    logout: () => Promise<void>;
  };
  catalog: {
    listProducts: () => Promise<any[]>;
    createProduct: (data: any) => Promise<any>;
    listCategories: () => Promise<any[]>;
    listSuppliers: () => Promise<any[]>;
    products: { list: () => Promise<any[]> };
    getProducts: () => Promise<any[]>;
  };
  users: {
    list: () => Promise<{ success: boolean; data: any[] }>;
  };
  stock: {
    movements: (filters?: any) => Promise<any>;
    createEntry: (data: any) => Promise<any>;
    createExit: (data: any) => Promise<any>;
    createAdjustment: (data: any) => Promise<any>;
    dashboard: () => Promise<any>;
  };
  pos: {
    processSale: (data: any) => Promise<any>;
    searchSales: (filters?: any) => Promise<any>;
    getSaleDetails: (id: string) => Promise<any>;
  };
  company: {
    getSettings: () => Promise<any>;
    updateSettings: (data: any) => Promise<any>;
  };
  supplier: {
    list: () => Promise<any[]>;
    get: (id: string) => Promise<any>;
    create: (data: any) => Promise<any>;
    update: (id: string, data: any) => Promise<any>;
    disable: (id: string) => Promise<any>;
  };
  purchase: {
    list: () => Promise<any[]>;
    get: (id: string) => Promise<any>;
    create: (data: any) => Promise<any>;
    receive: (id: string, items: any[]) => Promise<any>;
    cancel: (id: string) => Promise<any>;
  };
  supplierPayment: {
    list: (supplierId?: string) => Promise<any[]>;
    create: (data: any) => Promise<any>;
  };
  expenseCategory: {
    list: () => Promise<any[]>;
    create: (data: any) => Promise<any>;
    update: (id: string, data: any) => Promise<any>;
    disable: (id: string) => Promise<any>;
  };
  expense: {
    list: () => Promise<any[]>;
    get: (id: string) => Promise<any>;
    create: (data: any) => Promise<any>;
    cancel: (id: string) => Promise<any>;
  };
  finance: {
    dashboard: (startDate: string, endDate: string) => Promise<any>;
    cashReport: (date: string) => Promise<any>;
  };
  customer: {
    list: () => Promise<any[]>;
    get: (id: string) => Promise<any>;
    create: (data: any) => Promise<any>;
    update: (id: string, data: any) => Promise<any>;
    disable: (id: string) => Promise<any>;
    balance: (id: string) => Promise<any>;
    history: (id: string) => Promise<any>;
  };
  customerPayment: {
    create: (data: any) => Promise<any>;
    list: (customerId?: string) => Promise<any[]>;
  };
  receivables: {
    report: () => Promise<any>;
  };
  receipt: {
    preview: (saleId: string) => Promise<string>;
    print: (saleId: string, deviceName?: string) => Promise<boolean>;
    pdf: (saleId: string) => Promise<string>;
    reprint: (saleId: string, deviceName?: string) => Promise<boolean>;
  };
  inventory: {
    list: () => Promise<any[]>;
    get: (sessionId: string) => Promise<any>;
    create: (data: any) => Promise<any>;
    count: (data: any) => Promise<any>;
    validate: (sessionId: string, override?: boolean) => Promise<any>;
    cancel: (sessionId: string) => Promise<any>;
  };
  cashSession: {
    list: () => Promise<any[]>;
    open: (data: any) => Promise<any>;
    summary: (sessionId: string) => Promise<any>;
    close: (data: any) => Promise<any>;
  };
  audit: {
    list: () => Promise<any[]>;
  };
  dashboard: {
    get: () => Promise<any>;
  };
  export: {
    exportSales: (filters?: any) => Promise<string>;
  };
}

declare global {
  interface Window {
    electron: ElectronAPI;
  }
}
