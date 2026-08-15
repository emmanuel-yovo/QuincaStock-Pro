import { z } from 'zod';
import { registerIpcRoute } from '../router';
import { catalogService } from '../../services/catalog.service';

export function registerCatalogRoutes() {
  // Categories
  registerIpcRoute({
    channel: 'catalog:categories:list',
    requirePermission: 'products:read',
    handler: async () => await catalogService.listCategories(),
  });

  registerIpcRoute({
    channel: 'catalog:categories:create',
    requirePermission: 'products:write',
    schema: z.object({ name: z.string().min(1) }),
    handler: async (data) => await catalogService.createCategory(data.name),
  });

  // Suppliers
  registerIpcRoute({
    channel: 'catalog:suppliers:list',
    requirePermission: 'products:read',
    handler: async () => await catalogService.listSuppliers(),
  });

  registerIpcRoute({
    channel: 'catalog:suppliers:create',
    requirePermission: 'products:write',
    schema: z.object({ name: z.string().min(1), contact: z.string().optional() }),
    handler: async (data) => await catalogService.createSupplier(data),
  });

  // Products
  registerIpcRoute({
    channel: 'catalog:products:list',
    requirePermission: 'products:read',
    handler: async () => await catalogService.listProducts(),
  });

  registerIpcRoute({
    channel: 'catalog:products:create',
    requirePermission: 'products:write',
    schema: z.object({
      sku: z.string().min(1),
      barcode: z.string().optional(),
      name: z.string().min(1),
      description: z.string().optional(),
      pricePurchase: z.number().min(0),
      priceSale: z.number().min(0),
      stockCurrent: z.number().int().min(0).optional(),
      stockMin: z.number().int().min(0).optional(),
      categoryId: z.string().uuid(),
      supplierId: z.string().uuid().optional(),
    }),
    handler: async (data) => await catalogService.createProduct(data),
  });

  registerIpcRoute({
    channel: 'catalog:products:update',
    requirePermission: 'products:write',
    schema: z.object({
      id: z.string().uuid(),
      sku: z.string().optional(),
      barcode: z.string().optional(),
      name: z.string().optional(),
      description: z.string().optional(),
      pricePurchase: z.number().min(0).optional(),
      priceSale: z.number().min(0).optional(),
      stockMin: z.number().int().min(0).optional(),
      categoryId: z.string().uuid().optional(),
      supplierId: z.string().uuid().optional(),
      active: z.boolean().optional(),
    }),
    handler: async (data) => {
      const { id, ...updates } = data;
      return await catalogService.updateProduct(id, updates);
    },
  });
}
