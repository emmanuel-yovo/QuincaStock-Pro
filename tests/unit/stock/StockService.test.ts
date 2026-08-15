import { describe, it, expect, vi, beforeEach } from 'vitest';
import { stockService } from '../../../electron/services/stock.service';
import { stockRepository } from '../../../electron/repositories/stock.repository';

// Mock repository
vi.mock('../../../electron/repositories/stock.repository', () => ({
  stockRepository: {
    createMovement: vi.fn(),
    listMovements: vi.fn(),
    getLowStockProducts: vi.fn(),
    getOutOfStockProducts: vi.fn(),
  },
}));

// Mock prisma for findUnique inside adjustment
vi.mock('../../../electron/services/prisma', () => ({
  prisma: {
    product: {
      findUnique: vi.fn(),
    },
  },
}));

import { prisma } from '../../../electron/services/prisma';

describe('StockService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('devrait créer une entrée de stock', async () => {
    vi.mocked(stockRepository.createMovement).mockResolvedValue({ id: 'm1' } as any);

    await stockService.createEntry('prod-1', 10, 'user-1', 'Achat');

    expect(stockRepository.createMovement).toHaveBeenCalledWith({
      productId: 'prod-1',
      userId: 'user-1',
      type: 'PURCHASE',
      quantity: 10,
      reason: 'Achat',
      referenceType: undefined,
      referenceId: undefined,
    });
  });

  it('devrait rejeter une entrée avec quantité négative ou nulle', async () => {
    await expect(stockService.createEntry('prod-1', -5, 'user-1')).rejects.toThrow(
      'La quantité doit être supérieure à 0',
    );
  });

  it('devrait créer une sortie de stock', async () => {
    vi.mocked(stockRepository.createMovement).mockResolvedValue({ id: 'm2' } as any);

    await stockService.createExit('prod-1', 5, 'user-1', 'Vente');

    expect(stockRepository.createMovement).toHaveBeenCalledWith({
      productId: 'prod-1',
      userId: 'user-1',
      type: 'SALE',
      quantity: -5,
      reason: 'Vente',
      referenceType: undefined,
      referenceId: undefined,
    });
  });

  it('devrait créer un ajustement positif (ADJUSTMENT_IN)', async () => {
    // Current stock is 10, new is 20, diff = +10
    vi.mocked(prisma.product.findUnique).mockResolvedValue({
      id: 'prod-1',
      stockCurrent: 10,
    } as any);
    vi.mocked(stockRepository.createMovement).mockResolvedValue({ id: 'm3' } as any);

    await stockService.createAdjustment('prod-1', 20, 'user-1', 'Inventaire');

    expect(stockRepository.createMovement).toHaveBeenCalledWith({
      productId: 'prod-1',
      userId: 'user-1',
      type: 'ADJUSTMENT_IN',
      quantity: 10,
      reason: 'Inventaire',
    });
  });

  it('devrait créer un ajustement négatif (ADJUSTMENT_OUT)', async () => {
    // Current stock is 10, new is 5, diff = -5
    vi.mocked(prisma.product.findUnique).mockResolvedValue({
      id: 'prod-1',
      stockCurrent: 10,
    } as any);
    vi.mocked(stockRepository.createMovement).mockResolvedValue({ id: 'm4' } as any);

    await stockService.createAdjustment('prod-1', 5, 'user-1');

    expect(stockRepository.createMovement).toHaveBeenCalledWith({
      productId: 'prod-1',
      userId: 'user-1',
      type: 'ADJUSTMENT_OUT',
      quantity: -5,
      reason: undefined,
    });
  });

  it('devrait rejeter un ajustement si la valeur est identique', async () => {
    vi.mocked(prisma.product.findUnique).mockResolvedValue({
      id: 'prod-1',
      stockCurrent: 10,
    } as any);

    await expect(stockService.createAdjustment('prod-1', 10, 'user-1')).rejects.toThrow(
      'Le stock est déjà à cette valeur',
    );
  });
});
