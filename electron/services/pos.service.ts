import { saleRepository, CreateSaleInput } from '../repositories/sale.repository';
import { prisma } from './prisma';

export interface PosProcessInput {
  userId: string;
  customerId?: string;
  items: {
    productId: string;
    quantity: number;
    discount: number;
  }[];
  discount: number; // Global discount
  tax: number;
  amountPaid: number;
  paymentMethod: string;
}

export const posService = {
  async processSale(input: PosProcessInput) {
    if (input.items.length === 0) {
      throw new Error('Le panier est vide.');
    }

    // 1. Generate sale number (offline compatible: YYMMDD-XXXX)
    // To avoid collisions offline, we append a random string or user ID snippet
    const dateStr = new Date().toISOString().slice(2, 10).replace(/-/g, '');
    const randomStr = Math.random().toString(36).substring(2, 6).toUpperCase();
    const saleNumber = `VNT-${dateStr}-${randomStr}`;

    // 2. Fetch real prices from DB to prevent client-side manipulation
    let subtotal = 0;
    const validatedItems = [];

    for (const item of input.items) {
      if (item.quantity <= 0) throw new Error('Quantité invalide.');

      const product = await prisma.product.findUnique({ where: { id: item.productId } });
      if (!product) throw new Error(`Produit introuvable: ${item.productId}`);

      const unitPrice = product.priceSale;
      const itemDiscount = item.discount || 0;
      const itemSubtotal = unitPrice * item.quantity - itemDiscount;

      subtotal += itemSubtotal;
      validatedItems.push({
        productId: product.id,
        quantity: item.quantity,
        unitPrice,
        discount: itemDiscount,
        subTotal: itemSubtotal,
      });
    }

    // 3. Calculate final totals
    const globalDiscount = input.discount || 0;
    const tax = input.tax || 0;
    const total = subtotal - globalDiscount + tax;

    if (total < 0) throw new Error('Le total ne peut pas être négatif.');

    // 4. Validate payment
    if (input.amountPaid < total) {
      throw new Error(`Montant reçu insuffisant. Total: ${total}, Reçu: ${input.amountPaid}`);
    }

    // 5. Create transaction input
    const saleInput: CreateSaleInput = {
      saleNumber,
      userId: input.userId,
      customerId: input.customerId,
      subtotal,
      discount: globalDiscount,
      tax,
      total,
      amountPaid: input.amountPaid,
      paymentMethod: input.paymentMethod,
      items: validatedItems,
    };

    // 6. Execute atomic transaction
    const sale = await saleRepository.createSaleTransaction(saleInput);

    return sale;
  },

  async getSales(filters?: {
    startDate?: string;
    endDate?: string;
    userId?: string;
    customerId?: string;
  }) {
    return saleRepository.listSales({
      startDate: filters?.startDate ? new Date(filters.startDate) : undefined,
      endDate: filters?.endDate ? new Date(filters.endDate) : undefined,
      userId: filters?.userId,
      customerId: filters?.customerId,
    });
  },

  async getSaleDetails(saleId: string) {
    const sale = await saleRepository.getSaleById(saleId);
    if (!sale) throw new Error('Vente introuvable.');
    return sale;
  },
};
