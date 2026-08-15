import { describe, it, expect, vi, beforeEach } from 'vitest';
import { posService } from '../../../electron/services/pos.service';
import { saleRepository } from '../../../electron/repositories/sale.repository';
import { prisma } from '../../../electron/services/prisma';

vi.mock('../../../electron/repositories/sale.repository', () => ({
  saleRepository: {
    createSaleTransaction: vi.fn(),
    listSales: vi.fn(),
    getSaleById: vi.fn(),
  },
}));

vi.mock('../../../electron/services/prisma', () => ({
  prisma: {
    product: {
      findUnique: vi.fn(),
    },
  },
}));

describe('PosService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('devrait rejeter une vente si le panier est vide', async () => {
    await expect(
      posService.processSale({
        userId: 'user-1',
        items: [],
        discount: 0,
        tax: 0,
        amountPaid: 100,
        paymentMethod: 'CASH',
      }),
    ).rejects.toThrow('Le panier est vide.');
  });

  it('devrait calculer le total correctement et appeler le repository', async () => {
    // Product 1: 50 F
    // Product 2: 100 F
    vi.mocked(prisma.product.findUnique)
      .mockResolvedValueOnce({ id: 'prod-1', priceSale: 50 } as any)
      .mockResolvedValueOnce({ id: 'prod-2', priceSale: 100 } as any);

    vi.mocked(saleRepository.createSaleTransaction).mockResolvedValue({ id: 'sale-1' } as any);

    await posService.processSale({
      userId: 'user-1',
      items: [
        { productId: 'prod-1', quantity: 2, discount: 0 }, // 100 F
        { productId: 'prod-2', quantity: 1, discount: 10 }, // 90 F
      ],
      discount: 20, // Global discount
      tax: 0,
      amountPaid: 200,
      paymentMethod: 'CASH',
    }); // Total should be: 100 + 90 - 20 = 170

    expect(saleRepository.createSaleTransaction).toHaveBeenCalledWith(
      expect.objectContaining({
        subtotal: 190,
        discount: 20,
        total: 170,
        amountPaid: 200,
        paymentMethod: 'CASH',
      }),
    );
  });

  it('devrait rejeter si le montant payé est insuffisant', async () => {
    vi.mocked(prisma.product.findUnique).mockResolvedValue({ id: 'prod-1', priceSale: 100 } as any);

    await expect(
      posService.processSale({
        userId: 'user-1',
        items: [{ productId: 'prod-1', quantity: 1, discount: 0 }],
        discount: 0,
        tax: 0,
        amountPaid: 50, // Insufficient (Price is 100)
        paymentMethod: 'CASH',
      }),
    ).rejects.toThrow('Montant reçu insuffisant');
  });
});
