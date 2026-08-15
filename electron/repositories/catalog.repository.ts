import { prisma } from '../services/prisma';
import { Prisma } from '@prisma/client';
import { enqueueSyncAction } from './sync.repository';

export class CatalogRepository {
  // --- Categories ---
  async listCategories() {
    return await prisma.category.findMany({
      where: { deletedAt: null },
      include: {
        _count: {
          select: { products: { where: { deletedAt: null } } },
        },
      },
      orderBy: { name: 'asc' },
    });
  }

  async createCategory(data: Prisma.CategoryCreateInput) {
    return await prisma.$transaction(async (tx) => {
      const category = await tx.category.create({ data });
      await enqueueSyncAction(tx as any, 'Category', category.id, 'INSERT', category);
      return category;
    });
  }

  // --- Suppliers ---
  async listSuppliers() {
    return await prisma.supplier.findMany({
      where: { deletedAt: null },
      orderBy: { name: 'asc' },
    });
  }

  async createSupplier(data: Prisma.SupplierCreateInput) {
    return await prisma.$transaction(async (tx) => {
      const supplier = await tx.supplier.create({ data });
      await enqueueSyncAction(tx as any, 'Supplier', supplier.id, 'INSERT', supplier);
      return supplier;
    });
  }

  // --- Products ---
  async listProducts() {
    return await prisma.product.findMany({
      where: { deletedAt: null },
      include: {
        category: true,
        supplier: true,
      },
      orderBy: { name: 'asc' },
    });
  }

  async createProduct(data: Prisma.ProductUncheckedCreateInput) {
    return await prisma.$transaction(async (tx) => {
      const product = await tx.product.create({
        data,
        include: { category: true, supplier: true },
      });
      await enqueueSyncAction(tx as any, 'Product', product.id, 'INSERT', product);
      return product;
    });
  }

  async updateProduct(id: string, data: Prisma.ProductUpdateInput) {
    return await prisma.$transaction(async (tx) => {
      const product = await tx.product.update({
        where: { id },
        data,
        include: { category: true, supplier: true },
      });
      await enqueueSyncAction(tx as any, 'Product', product.id, 'UPDATE', product);
      return product;
    });
  }

  async deleteProduct(id: string) {
    return await prisma.$transaction(async (tx) => {
      const product = await tx.product.update({
        where: { id },
        data: { deletedAt: new Date() },
      });
      await enqueueSyncAction(tx as any, 'Product', product.id, 'DELETE', {
        id,
        deletedAt: product.deletedAt,
      });
      return product;
    });
  }
}

export const catalogRepository = new CatalogRepository();
