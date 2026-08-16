import { describe, it, expect, vi, beforeEach } from 'vitest';
import { saleRepository } from '../../../electron/repositories/sale.repository';
import { enqueueSyncAction } from '../../../electron/repositories/sync.repository';

// Mocks
const mockTx = {
  product: {
    findUnique: vi.fn(),
    update: vi.fn(),
  },
  sale: { create: vi.fn() },
  saleItem: { create: vi.fn() },
  payment: { create: vi.fn() },
  stockMovement: { create: vi.fn() },
  cashMovement: { create: vi.fn() },
  auditLog: { create: vi.fn() },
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

describe('SaleRepository', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('devrait rejeter la transaction si le stock est insuffisant', async () => {
    // Available stock = 5, required = 10
    mockTx.product.findUnique.mockResolvedValue({ id: 'prod-1', name: 'Marteau', stockCurrent: 5 });

    await expect(
      saleRepository.createSaleTransaction({
        saleNumber: 'VNT-123',
        userId: 'user-1',
        subtotal: 100,
        discount: 0,
        tax: 0,
        total: 100,
        amountPaid: 100,
        paymentMethod: 'CASH',
        items: [{ productId: 'prod-1', quantity: 10, unitPrice: 10, discount: 0, subTotal: 100 }],
      }),
    ).rejects.toThrow('Stock insuffisant pour le produit: Marteau');

    // Ensure no creations happened
    expect(mockTx.sale.create).not.toHaveBeenCalled();
    expect(enqueueSyncAction).not.toHaveBeenCalled();
  });

  it("devrait executer la transaction complete et l'ajout a la SyncQueue", async () => {
    mockTx.product.findUnique.mockResolvedValue({ id: 'prod-1', name: 'Clou', stockCurrent: 50 });

    const fakeSale = { id: 'sale-1' };
    const fakeSaleItem = { id: 'item-1' };
    const fakePayment = { id: 'pay-1' };
    const fakeMovement = { id: 'mov-1' };

    mockTx.sale.create.mockResolvedValue(fakeSale);
    mockTx.saleItem.create.mockResolvedValue(fakeSaleItem);
    mockTx.payment.create.mockResolvedValue(fakePayment);
    mockTx.stockMovement.create.mockResolvedValue(fakeMovement);
    mockTx.cashMovement.create.mockResolvedValue({ id: 'cash-move-1' });
    mockTx.auditLog.create.mockResolvedValue({ id: 'audit-1' });
    mockTx.product.update.mockResolvedValue({ id: 'prod-1', stockCurrent: 40 }); // 50 - 10

    await saleRepository.createSaleTransaction({
      saleNumber: 'VNT-456',
      userId: 'user-1',
      subtotal: 100,
      discount: 0,
      tax: 0,
      total: 100,
      amountPaid: 100,
      paymentMethod: 'CASH',
      items: [{ productId: 'prod-1', quantity: 10, unitPrice: 10, discount: 0, subTotal: 100 }],
    });

    // Verify all components of transaction
    expect(mockTx.sale.create).toHaveBeenCalled();
    expect(mockTx.saleItem.create).toHaveBeenCalled();
    expect(mockTx.payment.create).toHaveBeenCalled();
    expect(mockTx.product.update).toHaveBeenCalledWith({
      where: { id: 'prod-1' },
      data: { stockCurrent: 40 },
    });
    expect(mockTx.stockMovement.create).toHaveBeenCalled();

    // Verify sync actions
    expect(enqueueSyncAction).toHaveBeenCalledWith(mockTx, 'Sale', 'sale-1', 'INSERT', fakeSale);
    expect(enqueueSyncAction).toHaveBeenCalledWith(
      mockTx,
      'SaleItem',
      'item-1',
      'INSERT',
      fakeSaleItem,
    );
    expect(enqueueSyncAction).toHaveBeenCalledWith(
      mockTx,
      'Payment',
      'pay-1',
      'INSERT',
      fakePayment,
    );
    expect(enqueueSyncAction).toHaveBeenCalledWith(
      mockTx,
      'StockMovement',
      'mov-1',
      'INSERT',
      fakeMovement,
    );
  });
  it('TEST 5 - Échec sur la deuxième ligne (ROLLBACK)', async () => {
    // Product 1 has enough stock (10), Product 2 does not (0)
    mockTx.product.findUnique
      .mockResolvedValueOnce({ id: 'prod-A', name: 'Marteau', stockCurrent: 10 })
      .mockResolvedValueOnce({ id: 'prod-B', name: 'Clou', stockCurrent: 0 });

    await expect(
      saleRepository.createSaleTransaction({
        saleNumber: 'VNT-124',
        userId: 'user-1',
        subtotal: 200,
        discount: 0,
        tax: 0,
        total: 200,
        amountPaid: 200,
        paymentMethod: 'CASH',
        items: [
          { productId: 'prod-A', quantity: 1, unitPrice: 100, discount: 0, subTotal: 100 },
          { productId: 'prod-B', quantity: 1, unitPrice: 100, discount: 0, subTotal: 100 }, // This fails
        ],
      }),
    ).rejects.toThrow('Stock insuffisant pour le produit: Clou');

    // Nothing should be committed (sale.create is not called because verification fails first)
    expect(mockTx.sale.create).not.toHaveBeenCalled();
    expect(enqueueSyncAction).not.toHaveBeenCalled();
  });

  it('TEST 10 - Intégrité transactionnelle (Erreur pendant création)', async () => {
    mockTx.product.findUnique.mockResolvedValue({ id: 'prod-A', name: 'Clou', stockCurrent: 50 });
    mockTx.sale.create.mockResolvedValue({ id: 'sale-1' });
    mockTx.saleItem.create.mockResolvedValue({ id: 'item-1' });

    // Force error on payment creation
    mockTx.payment.create.mockRejectedValue(new Error('Erreur base de données'));

    await expect(
      saleRepository.createSaleTransaction({
        saleNumber: 'VNT-999',
        userId: 'user-1',
        subtotal: 100,
        discount: 0,
        tax: 0,
        total: 100,
        amountPaid: 100,
        paymentMethod: 'CASH',
        items: [{ productId: 'prod-A', quantity: 10, unitPrice: 10, discount: 0, subTotal: 100 }],
      }),
    ).rejects.toThrow('Erreur base de données');

    // The transaction block throws, meaning Prisma rolls back everything
    // Our mock simply throws the error up to the caller
  });
});
