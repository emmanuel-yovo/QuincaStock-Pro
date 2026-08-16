import { describe, it, expect, beforeEach, vi } from 'vitest';
import { inventoryRepository } from '../../../electron/repositories/inventory.repository';
import { saleRepository } from '../../../electron/repositories/sale.repository';
import { prisma } from '../../../electron/services/prisma';

// Mock auth service
vi.mock('../../../electron/services/auth.service', () => ({
  authService: {
    getCurrentUser: vi.fn(() => ({ id: 'user-1' })),
  },
}));

describe('Inventory & Concurrency', () => {
  let productId: string;
  let userId = 'user-1';

  beforeEach(async () => {
    await prisma.stockMovement.deleteMany();
    await prisma.inventoryCount.deleteMany();
    await prisma.inventorySession.deleteMany();
    await prisma.saleItem.deleteMany();
    await prisma.sale.deleteMany();
    await prisma.product.deleteMany();
    await prisma.category.deleteMany();

    const cat = await prisma.category.create({ data: { name: 'Cat Test' } });
    const prod = await prisma.product.create({
      data: {
        name: 'Produit 1',
        sku: 'TEST-SKU-INV',
        categoryId: cat.id,
        pricePurchase: 10,
        priceSale: 20,
        stockCurrent: 100,
      },
    });
    productId = prod.id;

    const userExists = await prisma.user.findUnique({ where: { id: userId } });
    if (!userExists) {
      const role =
        (await prisma.role.findFirst()) ||
        (await prisma.role.create({ data: { name: 'ADMIN' } }));
      await prisma.user.create({
        data: {
          id: userId,
          email: 'inv@test.com',
          passwordHash: 'hash',
          name: 'Tester',
          roleId: role.id,
        },
      });
    }
  });

  it('Scénario A: Stock 100, Comptage 97 -> Ajustement -3', async () => {
    const session = await inventoryRepository.createSession({ userId });
    await inventoryRepository.addCount({
      sessionId: session.id,
      productId,
      countedQuantity: 97,
      userId,
      reason: 'Perte',
    });

    await inventoryRepository.validateSession(session.id, userId);

    const product = await prisma.product.findUnique({ where: { id: productId } });
    expect(product?.stockCurrent).toBe(97);

    const moves = await prisma.stockMovement.findMany({ where: { referenceId: session.id } });
    expect(moves.length).toBe(1);
    expect(moves[0].type).toBe('ADJUSTMENT');
    expect(moves[0].quantity).toBe(-3);
  });

  it('Scénario B: Stock 100, Comptage 103 -> Ajustement +3', async () => {
    const session = await inventoryRepository.createSession({ userId });
    await inventoryRepository.addCount({
      sessionId: session.id,
      productId,
      countedQuantity: 103,
      userId,
      reason: 'Retrouvé',
    });

    await inventoryRepository.validateSession(session.id, userId);

    const product = await prisma.product.findUnique({ where: { id: productId } });
    expect(product?.stockCurrent).toBe(103);

    const moves = await prisma.stockMovement.findMany({ where: { referenceId: session.id } });
    expect(moves.length).toBe(1);
    expect(moves[0].type).toBe('ADJUSTMENT');
    expect(moves[0].quantity).toBe(3);
  });

  it('Scénario C: Vente pendant inventaire -> Conflit', async () => {
    const session = await inventoryRepository.createSession({ userId });

    // On compte 90 alors que le stock est à 100
    await inventoryRepository.addCount({
      sessionId: session.id,
      productId,
      countedQuantity: 90,
      userId,
      reason: 'Test',
    });

    // Une vente de 10 se produit pendant que l'inventaire est ouvert
    await saleRepository.createSaleTransaction({
      saleNumber: 'SALE-INV-1',
      userId,
      subtotal: 200,
      discount: 0,
      tax: 0,
      total: 200,
      amountPaid: 200,
      paymentMethod: 'CASH',
      items: [{ productId, quantity: 10, unitPrice: 20, discount: 0, subTotal: 200 }],
    });

    // La validation devrait échouer car le expectedQuantity (100) != stock réel (90)
    await expect(inventoryRepository.validateSession(session.id, userId)).rejects.toThrow(
      /Conflit détecté/,
    );

    // En forçant, le comptage 90 devient "0" d'écart si le stock est tombé à 90
    await inventoryRepository.validateSession(session.id, userId, true);

    const finalProduct = await prisma.product.findUnique({ where: { id: productId } });
    expect(finalProduct?.stockCurrent).toBe(90);

    // On ne devrait pas avoir de StockMovement puisque la différence recalculée (90 - 90) = 0
    const moves = await prisma.stockMovement.findMany({ where: { referenceId: session.id } });
    expect(moves.length).toBe(0);
  });
});
