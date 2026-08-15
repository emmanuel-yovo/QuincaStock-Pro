import { describe, it, expect, vi, beforeEach } from 'vitest';
import { saleRepository } from '../../../electron/repositories/sale.repository';
import { posService } from '../../../electron/services/pos.service';
import { prisma } from '../../../electron/services/prisma';

vi.mock('../../../electron/repositories/sale.repository', () => ({
  saleRepository: {
    createSaleTransaction: vi.fn(),
  },
}));

vi.mock('../../../electron/services/prisma', () => ({
  prisma: {
    product: {
      findUnique: vi.fn(),
    },
  },
}));

describe('POS Business Validation', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('TEST 1 - Vente simple', async () => {
    vi.mocked(prisma.product.findUnique).mockResolvedValue({
      id: 'prod-A',
      priceSale: 5000,
      stockCurrent: 20,
    } as any);
    vi.mocked(saleRepository.createSaleTransaction).mockResolvedValue({ id: 'sale-1' } as any);

    await posService.processSale({
      userId: 'user-1',
      items: [{ productId: 'prod-A', quantity: 2, discount: 0 }],
      discount: 0,
      tax: 0,
      amountPaid: 10000,
      paymentMethod: 'CASH',
    });

    expect(saleRepository.createSaleTransaction).toHaveBeenCalledWith(
      expect.objectContaining({
        subtotal: 10000,
        total: 10000,
        amountPaid: 10000,
      }),
    );
  });

  it('TEST 2 - Monnaie', async () => {
    vi.mocked(prisma.product.findUnique).mockResolvedValue({
      id: 'prod-A',
      priceSale: 7500,
      stockCurrent: 10,
    } as any);

    await posService.processSale({
      userId: 'user-1',
      items: [{ productId: 'prod-A', quantity: 1, discount: 0 }],
      discount: 0,
      tax: 0,
      amountPaid: 10000,
      paymentMethod: 'CASH',
    });

    // Verification de la monnaie se fait côté UI (10000 - 7500 = 2500)
    // Mais le backend accepte la transaction car amountPaid >= total
    expect(saleRepository.createSaleTransaction).toHaveBeenCalledWith(
      expect.objectContaining({
        total: 7500,
        amountPaid: 10000,
      }),
    );
  });

  it('TEST 3 - Plusieurs produits', async () => {
    vi.mocked(prisma.product.findUnique)
      .mockResolvedValueOnce({ id: 'prod-A', priceSale: 5000, stockCurrent: 10 } as any)
      .mockResolvedValueOnce({ id: 'prod-B', priceSale: 2000, stockCurrent: 10 } as any);

    await posService.processSale({
      userId: 'user-1',
      items: [
        { productId: 'prod-A', quantity: 2, discount: 0 },
        { productId: 'prod-B', quantity: 3, discount: 0 },
      ],
      discount: 0,
      tax: 0,
      amountPaid: 16000,
      paymentMethod: 'CASH',
    });

    expect(saleRepository.createSaleTransaction).toHaveBeenCalledWith(
      expect.objectContaining({
        total: 16000,
      }),
    );
  });

  it('TEST 11 - Calculs strictement côté Main Process', async () => {
    // Le client essaie de tricher avec un prix unitaire à 0
    vi.mocked(prisma.product.findUnique).mockResolvedValue({
      id: 'prod-A',
      priceSale: 5000,
    } as any);

    await posService.processSale({
      userId: 'user-1',
      items: [{ productId: 'prod-A', quantity: 2, discount: 0 }],
      discount: 0,
      tax: 0,
      amountPaid: 10000,
      paymentMethod: 'CASH',
      // Client UI n'envoie pas les totaux, c'est processSale qui recalcule
    });

    expect(saleRepository.createSaleTransaction).toHaveBeenCalledWith(
      expect.objectContaining({ total: 10000 }), // Le prix réel est pris en compte
    );
  });
});
