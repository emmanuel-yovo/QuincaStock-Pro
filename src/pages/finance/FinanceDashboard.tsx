import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import {
  Calendar as CalendarIcon,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Wallet,
} from 'lucide-react';

export function FinanceDashboard() {
  const [metrics, setMetrics] = useState<any>(null);
  const [dateRange, setDateRange] = useState({
    startDate: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
      .toISOString()
      .split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    loadMetrics();
  }, [dateRange]);

  const loadMetrics = async () => {
    try {
      const data = await window.electron.finance.dashboard(dateRange.startDate, dateRange.endDate);
      setMetrics(data);
    } catch (e) {
      console.error(e);
    }
  };

  if (!metrics) return <div className="p-6">Chargement...</div>;

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard Financier</h1>
          <p className="text-muted-foreground">Vue d'ensemble de la performance financière.</p>
        </div>
        <div className="flex gap-2">
          <input
            type="date"
            className="rounded-md border border-input bg-background px-3 py-2 text-sm"
            value={dateRange.startDate}
            onChange={(e) => setDateRange({ ...dateRange, startDate: e.target.value })}
          />
          <input
            type="date"
            className="rounded-md border border-input bg-background px-3 py-2 text-sm"
            value={dateRange.endDate}
            onChange={(e) => setDateRange({ ...dateRange, endDate: e.target.value })}
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Chiffre d'affaires</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {metrics.revenues.toLocaleString()} FCFA
            </div>
            <p className="text-xs text-muted-foreground">Ventes payées et complétées</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Marge brute</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {metrics.grossMargin.toLocaleString()} FCFA
            </div>
            <p className="text-xs text-muted-foreground">Chiffre d'affaires - COGS</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Dépenses</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {metrics.expenses.toLocaleString()} FCFA
            </div>
            <p className="text-xs text-muted-foreground">Dépenses opérationnelles</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bénéfice net</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div
              className={`text-2xl font-bold ${metrics.netProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}
            >
              {metrics.netProfit.toLocaleString()} FCFA
            </div>
            <p className="text-xs text-muted-foreground">Marge brute - Dépenses</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Dépenses par catégorie</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {metrics.expensesByCategory.map((c: any) => (
                <div key={c.category} className="flex items-center justify-between">
                  <span className="text-sm font-medium">{c.category}</span>
                  <span className="text-sm text-muted-foreground">
                    {c.amount.toLocaleString()} FCFA
                  </span>
                </div>
              ))}
              {metrics.expensesByCategory.length === 0 && (
                <div className="text-sm text-muted-foreground">
                  Aucune dépense sur cette période.
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Détail financier</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-sm font-medium">Revenus Bruts</span>
                <span className="text-sm font-bold text-green-600">
                  {metrics.revenues.toLocaleString()} FCFA
                </span>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-sm font-medium">Coût des Marchandises Vendues (COGS)</span>
                <span className="text-sm font-bold text-red-600">
                  -{metrics.cogs.toLocaleString()} FCFA
                </span>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-sm font-medium text-blue-600">Marge Brute</span>
                <span className="text-sm font-bold text-blue-600">
                  {metrics.grossMargin.toLocaleString()} FCFA
                </span>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-sm font-medium">Dépenses Opérationnelles</span>
                <span className="text-sm font-bold text-red-600">
                  -{metrics.expenses.toLocaleString()} FCFA
                </span>
              </div>
              <div className="flex items-center justify-between pt-2">
                <span className="text-lg font-bold">Bénéfice Net</span>
                <span
                  className={`text-lg font-bold ${metrics.netProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}
                >
                  {metrics.netProfit.toLocaleString()} FCFA
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
