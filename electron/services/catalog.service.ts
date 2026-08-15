import { catalogRepository } from '../repositories/catalog.repository';

export class CatalogService {
  // --- Categories ---
  async listCategories() {
    return await catalogRepository.listCategories();
  }

  async createCategory(name: string) {
    return await catalogRepository.createCategory({ name });
  }

  // --- Suppliers ---
  async listSuppliers() {
    return await catalogRepository.listSuppliers();
  }

  async createSupplier(data: { name: string; contact?: string }) {
    return await catalogRepository.createSupplier(data);
  }

  // --- Products ---
  async listProducts() {
    return await catalogRepository.listProducts();
  }

  async createProduct(data: {
    sku: string;
    barcode?: string;
    name: string;
    description?: string;
    pricePurchase: number;
    priceSale: number;
    stockCurrent?: number;
    stockMin?: number;
    categoryId: string;
    supplierId?: string;
  }) {
    return await catalogRepository.createProduct({
      ...data,
      stockCurrent: data.stockCurrent || 0,
      stockMin: data.stockMin || 5,
      active: true,
    });
  }

  async updateProduct(
    id: string,
    data: Partial<{
      sku: string;
      barcode: string;
      name: string;
      description: string;
      pricePurchase: number;
      priceSale: number;
      stockMin: number;
      categoryId: string;
      supplierId: string;
      active: boolean;
    }>,
  ) {
    return await catalogRepository.updateProduct(id, data);
  }

  async deleteProduct(id: string) {
    return await catalogRepository.deleteProduct(id);
  }
}

export const catalogService = new CatalogService();
