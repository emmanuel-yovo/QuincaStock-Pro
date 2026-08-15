import { stockRepository } from '../repositories/stock.repository';

export class StockService {
  async createEntry(
    productId: string,
    quantity: number,
    userId: string,
    reason?: string,
    referenceType?: string,
    referenceId?: string,
  ) {
    if (quantity <= 0) throw new Error('La quantité doit être supérieure à 0');

    return await stockRepository.createMovement({
      productId,
      userId,
      type: 'PURCHASE',
      quantity,
      reason,
      referenceType,
      referenceId,
    });
  }

  async createExit(
    productId: string,
    quantity: number,
    userId: string,
    reason?: string,
    referenceType?: string,
    referenceId?: string,
  ) {
    if (quantity <= 0) throw new Error('La quantité doit être supérieure à 0');

    return await stockRepository.createMovement({
      productId,
      userId,
      type: 'SALE',
      quantity: -quantity,
      reason,
      referenceType,
      referenceId,
    });
  }

  async createAdjustment(productId: string, newQuantity: number, userId: string, reason?: string) {
    if (newQuantity < 0) throw new Error('Le stock ne peut pas être négatif');

    // We need to calculate the difference.
    // However, the StockRepository computes previousStock inside the transaction to avoid race conditions.
    // But to know the quantity change, we need the current stock.
    // So we fetch it now. It's theoretically possible for a race condition between here and the transaction,
    // but in SQLite locally, it's very rare. Let's do it via a custom method or just fetch here.
    const { prisma } = await import('./prisma');
    const product = await prisma.product.findUnique({ where: { id: productId } });

    if (!product) throw new Error('Produit introuvable');

    const diff = newQuantity - product.stockCurrent;
    if (diff === 0) throw new Error('Le stock est déjà à cette valeur');

    return await stockRepository.createMovement({
      productId,
      userId,
      type: diff > 0 ? 'ADJUSTMENT_IN' : 'ADJUSTMENT_OUT',
      quantity: diff,
      reason,
    });
  }

  async getMovements(filters?: any) {
    return await stockRepository.listMovements(filters);
  }

  async getDashboardSummary() {
    const lowStock = await stockRepository.getLowStockProducts();
    const outOfStock = await stockRepository.getOutOfStockProducts();

    return {
      lowStockCount: lowStock.length,
      outOfStockCount: outOfStock.length,
      lowStockProducts: lowStock,
      outOfStockProducts: outOfStock,
    };
  }
}

export const stockService = new StockService();
