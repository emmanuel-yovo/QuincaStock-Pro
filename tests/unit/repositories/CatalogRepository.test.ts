import { describe, it, expect, vi, beforeEach } from 'vitest';
import { catalogRepository } from '../../../electron/repositories/catalog.repository';
import { enqueueSyncAction } from '../../../electron/repositories/sync.repository';

// Mocks
const mockTx = {
  product: {
    create: vi.fn(),
    update: vi.fn(),
  },
};

vi.mock('../../../electron/services/prisma', () => ({
  prisma: {
    $transaction: vi.fn(async (cb) => {
      return await cb(mockTx);
    }),
  },
}));

vi.mock('../../../electron/repositories/sync.repository', () => ({
  enqueueSyncAction: vi.fn(),
}));

describe('CatalogRepository', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("devrait créer un produit ET l'ajouter à la SyncQueue", async () => {
    const fakeProduct = { id: 'prod-1', name: 'Test' };
    mockTx.product.create.mockResolvedValueOnce(fakeProduct);

    const result = await catalogRepository.createProduct({
      name: 'Test',
      sku: 'SKU-1',
      pricePurchase: 10,
      priceSale: 15,
      categoryId: 'cat-1',
    });

    expect(result).toEqual(fakeProduct);
    expect(mockTx.product.create).toHaveBeenCalled();
    expect(enqueueSyncAction).toHaveBeenCalledWith(
      mockTx,
      'Product',
      'prod-1',
      'INSERT',
      fakeProduct,
    );
  });

  it("devrait soft-delete un produit ET l'ajouter à la SyncQueue", async () => {
    const fakeProduct = { id: 'prod-2', deletedAt: new Date() };
    mockTx.product.update.mockResolvedValueOnce(fakeProduct);

    const result = await catalogRepository.deleteProduct('prod-2');

    expect(result).toEqual(fakeProduct);
    expect(mockTx.product.update).toHaveBeenCalledWith(
      expect.objectContaining({ data: { deletedAt: expect.any(Date) } }),
    );
    expect(enqueueSyncAction).toHaveBeenCalledWith(
      mockTx,
      'Product',
      'prod-2',
      'DELETE',
      expect.objectContaining({ id: 'prod-2' }),
    );
  });
});
