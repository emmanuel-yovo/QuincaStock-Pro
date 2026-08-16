import { describe, it, expect, vi, beforeEach } from 'vitest';
import { purchaseService } from '../../../electron/services/purchase.service';
import { purchaseRepository } from '../../../electron/repositories/purchase.repository';
import { supplierService } from '../../../electron/services/supplier.service';
import { supplierPaymentService } from '../../../electron/services/supplier-payment.service';
import { authService } from '../../../electron/services/auth.service';
import { prisma } from '../../../electron/services/prisma';

vi.mock('../../../electron/services/auth.service', () => ({
  authService: {
    getCurrentUser: vi.fn(),
  },
}));

describe('Purchase Business Logic', () => {
  let mockUser = { id: 'user-1', name: 'Test User' };

  beforeEach(async () => {
    vi.clearAllMocks();
    (authService.getCurrentUser as any).mockReturnValue(mockUser);
    
    await prisma.supplierPayment.deleteMany();
    await prisma.purchaseItem.deleteMany();
    await prisma.stockMovement.deleteMany();
    await prisma.purchase.deleteMany();
    await prisma.supplier.deleteMany();
    await prisma.product.deleteMany();
    await prisma.category.deleteMany();

    const userExists = await prisma.user.findUnique({ where: { id: mockUser.id } });
    if (!userExists) {
      const role =
        (await prisma.role.findFirst()) ||
        (await prisma.role.create({ data: { name: 'ADMIN' } }));
      await prisma.user.create({
        data: {
          id: mockUser.id,
          email: 'purchase@test.com',
          passwordHash: 'hash',
          name: mockUser.name,
          roleId: role.id,
        },
      });
    }
  });

  it('devrait créer un fournisseur (Test 1)', async () => {
    const supplier = await supplierService.createSupplier({ name: 'Fournisseur A' });
    expect(supplier.id).toBeDefined();
    expect(supplier.name).toBe('Fournisseur A');
    expect(supplier.operationId).toBeDefined();
  });

  it('devrait modifier un fournisseur (Test 2)', async () => {
    const supplier = await supplierService.createSupplier({ name: 'Fournisseur A' });
    const updated = await supplierService.updateSupplier(supplier.id, { name: 'Fournisseur B' });
    expect(updated.name).toBe('Fournisseur B');
  });

  it('devrait désactiver un fournisseur (Test 3)', async () => {
    const supplier = await supplierService.createSupplier({ name: 'Fournisseur A' });
    const disabled = await supplierService.disableSupplier(supplier.id);
    expect(disabled.isActive).toBe(false);
  });

  it('devrait créer un achat avec ses PurchaseItems (Test 4 & 5 & 6)', async () => {
    const supplier = await supplierService.createSupplier({ name: 'Fournisseur A' });
    const product = await prisma.product.create({
      data: {
        name: 'Produit Test',
        sku: 'TEST-PURCHASE-1',
        pricePurchase: 100,
        priceSale: 200,
        categoryId: (await prisma.category.create({ data: { name: 'Cat Test' } })).id,
      },
    });

    const purchase = await purchaseService.createPurchase({
      supplierId: supplier.id,
      items: [
        {
          productId: product.id,
          quantityOrdered: 10,
          unitCost: 100,
          discount: 0,
        },
      ],
      subtotal: 1000,
      discount: 0,
      tax: 0,
      total: 1000,
    });

    expect(purchase.id).toBeDefined();
    expect(purchase.total).toBe(1000);
    expect(purchase.status).toBe('ORDERED');
    expect(purchase.items).toHaveLength(1);
  });

  it('devrait gérer une réception complète et générer le StockMovement (Test 7 & 10)', async () => {
    const supplier = await supplierService.createSupplier({ name: 'Fournisseur A' });
    const product = await prisma.product.create({
      data: {
        name: 'Produit Test 2',
        sku: 'TEST-PURCHASE-2',
        pricePurchase: 100,
        priceSale: 200,
        categoryId: (await prisma.category.create({ data: { name: 'Cat Test 2' } })).id,
      },
    });

    const purchase = await purchaseService.createPurchase({
      supplierId: supplier.id,
      items: [
        {
          productId: product.id,
          quantityOrdered: 10,
          unitCost: 100,
        },
      ],
      subtotal: 1000,
      discount: 0,
      tax: 0,
      total: 1000,
    });

    const received = await purchaseService.receivePurchase(purchase.id, [
      {
        purchaseItemId: purchase.items[0].id,
        quantityReceived: 10,
      },
    ]);

    expect(received.status).toBe('RECEIVED');
    expect(received.items[0].quantityReceived).toBe(10);

    const moves = await prisma.stockMovement.findMany({ where: { referenceId: purchase.id } });
    expect(moves).toHaveLength(1);
    expect(moves[0].quantity).toBe(10);
    expect(moves[0].type).toBe('PURCHASE');
  });

  it('devrait gérer une réception partielle puis le reste (Test 8 & 9)', async () => {
    const supplier = await supplierService.createSupplier({ name: 'Fournisseur A' });
    const product = await prisma.product.create({
      data: {
        name: 'Produit Test 3',
        sku: 'TEST-PURCHASE-3',
        pricePurchase: 100,
        priceSale: 200,
        categoryId: (await prisma.category.create({ data: { name: 'Cat Test 3' } })).id,
      },
    });

    const purchase = await purchaseService.createPurchase({
      supplierId: supplier.id,
      items: [
        {
          productId: product.id,
          quantityOrdered: 10,
          unitCost: 100,
        },
      ],
      subtotal: 1000,
      discount: 0,
      tax: 0,
      total: 1000,
    });

    // 1ere réception partielle
    const rec1 = await purchaseService.receivePurchase(purchase.id, [
      {
        purchaseItemId: purchase.items[0].id,
        quantityReceived: 6,
      },
    ]);

    expect(rec1.status).toBe('PARTIALLY_RECEIVED');
    expect(rec1.items[0].quantityReceived).toBe(6);

    // 2e réception
    const rec2 = await purchaseService.receivePurchase(purchase.id, [
      {
        purchaseItemId: purchase.items[0].id,
        quantityReceived: 4,
      },
    ]);

    expect(rec2.status).toBe('RECEIVED');
    expect(rec2.items[0].quantityReceived).toBe(10);

    // Total moves should be 2
    const moves = await prisma.stockMovement.findMany({
      where: { referenceId: purchase.id },
      orderBy: { date: 'asc' },
    });
    expect(moves).toHaveLength(2);
    expect(moves[0].quantity).toBe(6);
    expect(moves[1].quantity).toBe(4);
  });

  it("devrait effectuer un rollback en cas d'erreur (Test 11 & 12)", async () => {
    const supplier = await supplierService.createSupplier({ name: 'Fournisseur A' });
    const product = await prisma.product.create({
      data: {
        name: 'Produit Test 4',
        sku: 'TEST-PURCHASE-4',
        pricePurchase: 100,
        priceSale: 200,
        categoryId: (await prisma.category.create({ data: { name: 'Cat Test 4' } })).id,
      },
    });

    const purchase = await purchaseService.createPurchase({
      supplierId: supplier.id,
      items: [
        {
          productId: product.id,
          quantityOrdered: 10,
          unitCost: 100,
        },
      ],
      subtotal: 1000,
      discount: 0,
      tax: 0,
      total: 1000,
    });

    // Attempt receive more than ordered -> should fail and rollback
    await expect(
      purchaseService.receivePurchase(purchase.id, [
        {
          purchaseItemId: purchase.items[0].id,
          quantityReceived: 20,
        },
      ]),
    ).rejects.toThrow();

    // Verify nothing changed
    const verifyPurchase = await purchaseService.getPurchaseById(purchase.id);
    expect(verifyPurchase.status).toBe('ORDERED');
    expect(verifyPurchase.items[0].quantityReceived).toBe(0);

    const moves = await prisma.stockMovement.findMany({ where: { referenceId: purchase.id } });
    expect(moves).toHaveLength(0);
  });

  it('devrait gérer le paiement fournisseur complet (Test 13)', async () => {
    const supplier = await supplierService.createSupplier({ name: 'Fournisseur A' });
    const product = await prisma.product.create({
      data: {
        name: 'Produit Test 13',
        sku: 'TEST-PURCHASE-13',
        pricePurchase: 100,
        priceSale: 200,
        categoryId: (await prisma.category.create({ data: { name: 'Cat Test 13' } })).id,
      },
    });

    const purchase = await purchaseService.createPurchase({
      supplierId: supplier.id,
      items: [{ productId: product.id, quantityOrdered: 10, unitCost: 100 }],
      subtotal: 1000,
      discount: 0,
      tax: 0,
      total: 1000,
    });

    const payment = await supplierPaymentService.createPayment({
      supplierId: supplier.id,
      purchaseId: purchase.id,
      amount: 1000,
      paymentMethod: 'CASH',
    });

    const updated = await purchaseService.getPurchaseById(purchase.id);
    expect(updated.paymentStatus).toBe('PAID');
    expect(payment.amount).toBe(1000);
  });

  it('devrait gérer le paiement partiel et calculer la dette (Test 14 & 15)', async () => {
    const supplier = await supplierService.createSupplier({ name: 'Fournisseur Debt' });
    const product = await prisma.product.create({
      data: {
        name: 'Produit Test Debt',
        sku: 'TEST-PURCHASE-DEBT',
        pricePurchase: 100,
        priceSale: 200,
        categoryId: (await prisma.category.create({ data: { name: 'Cat Test Debt' } })).id,
      },
    });

    const purchase = await purchaseService.createPurchase({
      supplierId: supplier.id,
      items: [{ productId: product.id, quantityOrdered: 20, unitCost: 100 }],
      subtotal: 2000,
      discount: 0,
      tax: 0,
      total: 2000,
    });

    // Receive to validate debt
    await prisma.purchase.update({ where: { id: purchase.id }, data: { status: 'RECEIVED' } });

    await supplierPaymentService.createPayment({
      supplierId: supplier.id,
      purchaseId: purchase.id,
      amount: 500,
      paymentMethod: 'CASH',
    });

    const updated = await purchaseService.getPurchaseById(purchase.id);
    expect(updated.paymentStatus).toBe('PARTIAL');

    const supplierDetails = await supplierService.getSupplierById(supplier.id);
    expect(supplierDetails.debt).toBe(1500); // 2000 - 500
  });
});
