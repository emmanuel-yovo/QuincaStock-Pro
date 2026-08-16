import { prisma } from './prisma';

export class FinanceService {
  async getDashboardMetrics(startDate: Date, endDate: Date) {
    // Revenus = Somme des paiements sur les ventes complétées
    const revenuesQuery = await prisma.payment.aggregate({
      _sum: { amount: true },
      where: {
        date: { gte: startDate, lte: endDate },
        status: 'COMPLETED', // On the payment itself or sale status? Payment is OK.
      },
    });
    const revenues = revenuesQuery._sum.amount || 0;

    // COGS (Coût des marchandises vendues)
    // C'est la somme des (quantité * coût unitaire) pour toutes les ventes complétées dans la période.
    const sales = await prisma.sale.findMany({
      where: {
        date: { gte: startDate, lte: endDate },
        status: 'COMPLETED', // Ne pas compter les ventes annulées
      },
      include: {
        items: true,
      },
    });

    let cogs = 0;
    sales.forEach((sale) => {
      sale.items.forEach((item) => {
        cogs += item.quantity * item.unitCost;
      });
    });

    // Marge Brute
    const grossMargin = revenues - cogs;

    // Dépenses = Somme des dépenses payées (et non annulées)
    const expensesQuery = await prisma.expense.aggregate({
      _sum: { amount: true },
      where: {
        date: { gte: startDate, lte: endDate },
        status: 'PAID',
      },
    });
    const expenses = expensesQuery._sum.amount || 0;

    // Bénéfice
    const netProfit = grossMargin - expenses;

    // Chart Data: Ventes par jour, Dépenses par jour
    // Simplify by querying sales and expenses grouped by day
    // SQLite string tricks for date grouping:
    // Actually just use Prisma findMany and group in JS since SQLite datetime grouping in Prisma can be tricky.
    const allSales = await prisma.sale.findMany({
      where: { date: { gte: startDate, lte: endDate }, status: 'COMPLETED' },
      select: { date: true, total: true },
    });

    const allExpenses = await prisma.expense.findMany({
      where: { date: { gte: startDate, lte: endDate }, status: 'PAID' },
      select: { date: true, amount: true },
    });

    // Grouping logic...
    const chartData: Record<string, { sales: number; expenses: number }> = {};

    // Initialize chartData for all days in range (basic implementation)
    let curr = new Date(startDate);
    while (curr <= endDate) {
      const dateStr = curr.toISOString().split('T')[0];
      chartData[dateStr] = { sales: 0, expenses: 0 };
      curr.setDate(curr.getDate() + 1);
    }

    allSales.forEach((s) => {
      const dateStr = s.date.toISOString().split('T')[0];
      if (chartData[dateStr]) chartData[dateStr].sales += s.total;
    });

    allExpenses.forEach((e) => {
      const dateStr = e.date.toISOString().split('T')[0];
      if (chartData[dateStr]) chartData[dateStr].expenses += e.amount;
    });

    const chartArray = Object.keys(chartData)
      .sort()
      .map((date) => ({
        date,
        sales: chartData[date].sales,
        expenses: chartData[date].expenses,
      }));

    // Dépenses par catégorie
    const expensesByCategoryData = await prisma.expense.groupBy({
      by: ['categoryId'],
      where: {
        date: { gte: startDate, lte: endDate },
        status: 'PAID',
      },
      _sum: {
        amount: true,
      },
    });

    // Fetch categories for names
    const categories = await prisma.expenseCategory.findMany();
    const catMap = Object.fromEntries(categories.map((c) => [c.id, c.name]));

    const expensesByCategory = expensesByCategoryData.map((e) => ({
      category: catMap[e.categoryId] || 'Inconnu',
      amount: e._sum.amount || 0,
    }));

    return {
      revenues,
      cogs,
      grossMargin,
      expenses,
      netProfit,
      chartData: chartArray,
      expensesByCategory,
    };
  }

  async getCashReport(date: Date) {
    // Un rapport de caisse pour une date donnée.
    // Solde initial = Solde à la fin du jour précédent.
    // Comment calculer le solde initial ? Somme de TOUS les mouvements de caisse stricts (CASH seulement) avant cette date.
    // Pour l'instant, on prend tous les CashMovements. (On suppose que tout passe par le CashMovement).

    const startOfDay = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const endOfDay = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59, 59, 999);

    const previousMovements = await prisma.cashMovement.aggregate({
      _sum: { amount: true },
      where: {
        createdAt: { lt: startOfDay },
      },
    });

    // NOTE: Si "amount" d'une dépense est enregistré positif, on doit faire attention au type.
    // Mieux vaut calculer:
    // + (SALE, DEPOSIT, REFUND_EXPENSE)
    // - (EXPENSE, WITHDRAWAL, PURCHASE_PAYMENT, REFUND_SALE)
    // Mais c'est complexe si tout est stocké positif.

    // On va récupérer tous les mouvements précédents
    const prevMoves = await prisma.cashMovement.findMany({
      where: { createdAt: { lt: startOfDay } },
    });

    let initialBalance = 0;
    prevMoves.forEach((m) => {
      if (['SALE', 'DEPOSIT'].includes(m.type)) initialBalance += m.amount;
      else if (['EXPENSE', 'WITHDRAWAL', 'PURCHASE_PAYMENT'].includes(m.type))
        initialBalance -= m.amount;
      else if (m.type === 'REFUND') {
        if (m.referenceType === 'EXPENSE') initialBalance += m.amount; // Refund d'une dépense = retour d'argent
        if (m.referenceType === 'SALE') initialBalance -= m.amount; // Refund d'une vente = sortie d'argent
      }
    });

    // Mouvements du jour
    const todayMoves = await prisma.cashMovement.findMany({
      where: { createdAt: { gte: startOfDay, lte: endOfDay } },
      orderBy: { createdAt: 'asc' },
      include: { user: { select: { name: true } } },
    });

    let salesIn = 0;
    let expensesOut = 0;
    let salesRefunds = 0;
    let expenseRefunds = 0;

    todayMoves.forEach((m) => {
      if (m.type === 'SALE') salesIn += m.amount;
      else if (m.type === 'EXPENSE') expensesOut += m.amount;
      else if (m.type === 'REFUND') {
        if (m.referenceType === 'SALE') salesRefunds += m.amount; // Argent rendu au client
        if (m.referenceType === 'EXPENSE') expenseRefunds += m.amount; // Argent récupéré d'une dépense annulée
      }
    });

    let expectedBalance = initialBalance + salesIn - expensesOut - salesRefunds + expenseRefunds;

    return {
      date: startOfDay,
      initialBalance,
      salesIn,
      expensesOut,
      refunds: salesRefunds,
      expenseRefunds,
      expectedBalance,
      movements: todayMoves,
    };
  }
}

export const financeService = new FinanceService();
