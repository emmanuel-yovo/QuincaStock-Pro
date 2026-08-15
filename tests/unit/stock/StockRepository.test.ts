import { describe, it, expect, vi, beforeEach } from 'vitest';
import { stockRepository } from '../../../electron/repositories/stock.repository';
import { enqueueSyncAction } from '../../../electron/repositories/sync.repository';

// Mocks
const mockTx = {
  product: {
    findUnique: vi.fn(),
    update: vi.fn(),
  },
  stockMovement: {
    create: vi.fn(),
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

// Mock crypto.randomUUID
vi.mock('crypto', () => ({
  randomUUID: () => 'fake-uuid',
}));

describe('StockRepository', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('devrait créer un mouvement, mettre à jour le cache et ajouter à la SyncQueue', async () => {
    // 1. Arrange
    const fakeProduct = { id: 'prod-1', stockCurrent: 10 };
    mockTx.product.findUnique.mockResolvedValue(fakeProduct);

    const fakeMovement = { id: 'mov-1', quantity: 5, type: 'PURCHASE' };
    mockTx.stockMovement.create.mockResolvedValue(fakeMovement);

    const updatedProduct = { id: 'prod-1', stockCurrent: 15 };
    mockTx.product.update.mockResolvedValue(updatedProduct);

    // 2. Act
    await stockRepository.createMovement({
      productId: 'prod-1',
      userId: 'user-1',
      type: 'PURCHASE',
      quantity: 5,
    });

    // 3. Assert
    expect(mockTx.product.findUnique).toHaveBeenCalledWith({ where: { id: 'prod-1' } });

    expect(mockTx.stockMovement.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          productId: 'prod-1',
          quantity: 5,
          previousStock: 10,
          newStock: 15,
          operationId: 'fake-uuid',
        }),
      }),
    );

    expect(mockTx.product.update).toHaveBeenCalledWith({
      where: { id: 'prod-1' },
      data: { stockCurrent: 15 },
    });

    // Verify enqueue actions
    expect(enqueueSyncAction).toHaveBeenCalledWith(
      mockTx,
      'StockMovement',
      'mov-1',
      'INSERT',
      fakeMovement,
    );

    expect(enqueueSyncAction).toHaveBeenCalledWith(
      mockTx,
      'Product',
      'prod-1',
      'UPDATE',
      updatedProduct,
    );
  });

  it("devrait échouer si le produit n'existe pas", async () => {
    mockTx.product.findUnique.mockResolvedValue(null);

    await expect(
      stockRepository.createMovement({
        productId: 'prod-1',
        userId: 'user-1',
        type: 'PURCHASE',
        quantity: 5,
      }),
    ).rejects.toThrow('Produit introuvable');
  });
});
