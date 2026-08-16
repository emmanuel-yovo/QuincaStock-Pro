import { prisma } from './prisma';
import { format, startOfDay, startOfMonth } from 'date-fns';

export const dashboardService = {
  async getDashboardData() {
    const now = new Date();
    const today = startOfDay(now);
    const thisMonth = startOfMonth(now);

    // 1. CA aujourd'hui
    const salesToday = await prisma.sale.aggregate({
      where: { date: { gte: today }, status: 'COMPLETED' },
      _sum: { total: true },
      _count: { id: true },
    });

    // 2. CA ce mois
    const salesMonth = await prisma.sale.aggregate({
      where: { date: { gte: thisMonth }, status: 'COMPLETED' },
      _sum: { total: true },
    });

    // 3. Dépenses (Cash Movements liés aux dépenses/achats ?)
    // Les Expense sont plus directes :
    const expensesMonth = await prisma.expense.aggregate({
      where: { date: { gte: thisMonth }, status: 'PAID' },
      _sum: { amount: true },
    });

    // Achats de marchandises payés :
    const purchasesMonth = await prisma.purchase.aggregate({
      where: { date: { gte: thisMonth }, status: 'COMPLETED' }, // Supposons complétés
      _sum: { total: true },
    });

    const totalExpenses = (expensesMonth._sum.amount || 0) + (purchasesMonth._sum.total || 0);

    // 4. Marge Brute (sur les ventes du mois)
    // On pourrait calculer (total_vente - total_cout_achat)
    const saleItems = await prisma.saleItem.findMany({
      where: { sale: { date: { gte: thisMonth }, status: 'COMPLETED' } },
    });
    let margin = 0;
    for (const item of saleItems) {
      margin += (item.unitPrice - item.unitCost) * item.quantity;
    }

    // 5. Créances Clients (Dettes clients)
    // Total Ventes à crédit - Total Paiements = Dette
    const totalCreditSales = await prisma.sale.aggregate({
      where: { status: 'COMPLETED' },
      _sum: { total: true },
    });
    const totalCustomerPayments = await prisma.payment.aggregate({
      where: { status: 'COMPLETED' },
      _sum: { amount: true },
    });
    const customerReceivables =
      (totalCreditSales._sum.total || 0) - (totalCustomerPayments._sum.amount || 0);

    // 6. Dettes Fournisseurs
    const totalPurchases = await prisma.purchase.aggregate({
      where: { status: 'COMPLETED' },
      _sum: { total: true },
    });
    const totalSupplierPayments = await prisma.supplierPayment.aggregate({
      where: { status: 'COMPLETED' },
      _sum: { amount: true },
    });
    const supplierDebt =
      (totalPurchases._sum.total || 0) - (totalSupplierPayments._sum.amount || 0);

    // 7. Valeur Stock
    const products = await prisma.product.findMany({ where: { active: true } });
    let stockValue = 0;
    let outOfStock = 0;
    let lowStock = 0;

    for (const p of products) {
      stockValue += p.stockCurrent * p.pricePurchase; // Valorisation au coût d'achat
      if (p.stockCurrent <= 0) outOfStock++;
      else if (p.stockCurrent <= p.stockMin) lowStock++;
    }

    // 8. Ecarts d'inventaire récents (ce mois)
    const inventoryDiscrepancies = await prisma.inventoryCount.aggregate({
      where: {
        createdAt: { gte: thisMonth },
        difference: { not: 0 },
        session: { status: 'COMPLETED' },
      },
      _count: { id: true },
      _sum: { difference: true }, // Ceci est brut, on pourrait valoriser la perte
    });

    return {
      revenueToday: salesToday._sum.total || 0,
      salesCountToday: salesToday._count.id || 0,
      revenueMonth: salesMonth._sum.total || 0,
      expensesMonth: totalExpenses,
      grossMarginMonth: margin,
      netProfitMonth: margin - (expensesMonth._sum.amount || 0), // Simplifié
      customerReceivables,
      supplierDebt,
      stockValue,
      outOfStock,
      lowStock,
      inventoryDiscrepancies: inventoryDiscrepancies._count.id || 0,
    };
  },
};
