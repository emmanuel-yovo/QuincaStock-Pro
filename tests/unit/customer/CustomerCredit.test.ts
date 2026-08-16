import { describe, it, expect, beforeEach, vi } from 'vitest';
import { customerRepository } from '../../../electron/repositories/customer.repository';
import { saleRepository } from '../../../electron/repositories/sale.repository';
import { customerPaymentRepository } from '../../../electron/repositories/customer-payment.repository';
import { prisma } from '../../../electron/services/prisma';

// Mock auth service
vi.mock('../../../electron/services/auth.service', () => ({
  authService: {
    getCurrentUser: vi.fn(() => ({ id: 'user-1' })),
  },
}));

describe('Customer Credit and Payments', () => {
  let customerId: string;
  let productId: string;
  let userId = 'user-1';

  beforeEach(async () => {
    await prisma.stockMovement.deleteMany();
    await prisma.cashMovement.deleteMany();
    await prisma.payment.deleteMany();
    await prisma.saleItem.deleteMany();
    await prisma.sale.deleteMany();
    await prisma.customer.deleteMany();
    await prisma.product.deleteMany();
    await prisma.category.deleteMany();

    const cat = await prisma.category.create({ data: { name: 'TestCat' } });
    const prod = await prisma.product.create({
      data: {
        name: 'Produit 1',
        sku: 'TEST-SKU-CUSTOMER',
        categoryId: cat.id,
        pricePurchase: 1000,
        priceSale: 5000,
        stockCurrent: 100,
      },
    });
    productId = prod.id;

    // We assume user-1 exists
    const userExists = await prisma.user.findUnique({ where: { id: userId } });
    if (!userExists) {
      const role =
        (await prisma.role.findFirst()) ||
        (await prisma.role.create({ data: { name: 'ADMIN', permissions: '*' } }));
      await prisma.user.create({
        data: {
          id: userId,
          email: 'test@finance.com',
          passwordHash: 'hash',
          name: 'Tester',
          roleId: role.id,
        },
      });
    }

    const customer = await customerRepository.create({
      name: 'Test Customer',
      creditLimit: 50000,
    });
    customerId = customer.id;
  });

  it('devrait permettre une vente à crédit (paiement partiel) et calculer le solde', async () => {
    // Vente totale = 10000, payé = 4000 -> dette = 6000
    await saleRepository.createSaleTransaction({
      saleNumber: 'SALE-01',
      userId,
      customerId,
      subtotal: 10000,
      discount: 0,
      tax: 0,
      total: 10000,
      amountPaid: 4000,
      paymentMethod: 'CASH',
      items: [{ productId, quantity: 2, unitPrice: 5000, discount: 0, subTotal: 10000 }],
    });

    const balanceData = await customerRepository.getBalance(customerId);
    expect(balanceData.totalSales).toBe(10000);
    expect(balanceData.totalPayments).toBe(4000);
    expect(balanceData.balance).toBe(6000);
  });

  it('devrait bloquer la vente si la limite de crédit est dépassée', async () => {
    // Limite = 50 000
    // Vente de 60 000 à crédit (payé 0)
    await expect(
      saleRepository.createSaleTransaction({
        saleNumber: 'SALE-02',
        userId,
        customerId,
        subtotal: 60000,
        discount: 0,
        tax: 0,
        total: 60000,
        amountPaid: 0,
        paymentMethod: 'CASH',
        items: [{ productId, quantity: 12, unitPrice: 5000, discount: 0, subTotal: 60000 }],
      }),
    ).rejects.toThrow(/Limite de crédit dépassée/);
  });

  it('devrait autoriser le dépassement si overrideCredit est true', async () => {
    await saleRepository.createSaleTransaction({
      saleNumber: 'SALE-03',
      userId,
      customerId,
      subtotal: 60000,
      discount: 0,
      tax: 0,
      total: 60000,
      amountPaid: 0,
      paymentMethod: 'CASH',
      overrideCredit: true,
      items: [{ productId, quantity: 12, unitPrice: 5000, discount: 0, subTotal: 60000 }],
    });

    const balanceData = await customerRepository.getBalance(customerId);
    expect(balanceData.balance).toBe(60000);

    const auditLogs = await prisma.auditLog.findMany({
      where: { action: 'CREDIT_LIMIT_OVERRIDE' },
    });
    expect(auditLogs.length).toBe(1);
  });

  it('devrait rembourser une dette par un paiement global', async () => {
    await saleRepository.createSaleTransaction({
      saleNumber: 'SALE-04',
      userId,
      customerId,
      subtotal: 10000,
      discount: 0,
      tax: 0,
      total: 10000,
      amountPaid: 0,
      paymentMethod: 'CASH',
      items: [{ productId, quantity: 2, unitPrice: 5000, discount: 0, subTotal: 10000 }],
    });

    await customerPaymentRepository.createPayment({
      customerId,
      amount: 6000,
      paymentMethod: 'CASH',
      userId,
    });

    const balanceData = await customerRepository.getBalance(customerId);
    expect(balanceData.balance).toBe(4000);
  });
});
