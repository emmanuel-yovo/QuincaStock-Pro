import { prisma } from './prisma';

export class StockCalculator {
  /**
   * Recalcule le stock actuel d'un produit en additionnant tous ses mouvements.
   * Cette fonction sert d'audit ou de réparation si le cache (stockCurrent) est corrompu.
   */
  async calculateRealStock(productId: string): Promise<number> {
    const movements = await prisma.stockMovement.findMany({
      where: {
        productId,
        deletedAt: null,
      },
      orderBy: { date: 'asc' },
    });

    let computedStock = 0;

    for (const move of movements) {
      computedStock += move.quantity;
    }

    return computedStock;
  }

  /**
   * Compare le cache avec le stock calculé et retourne les incohérences.
   */
  async auditStock(
    productId: string,
  ): Promise<{ cached: number; computed: number; isValid: boolean }> {
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) throw new Error('Produit introuvable');

    const computed = await this.calculateRealStock(productId);

    return {
      cached: product.stockCurrent,
      computed,
      isValid: product.stockCurrent === computed,
    };
  }
}

export const stockCalculator = new StockCalculator();
