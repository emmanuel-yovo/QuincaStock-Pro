import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';
import {
  Activity,
  DollarSign,
  Package,
  AlertTriangle,
  Users,
  TrendingUp,
  TrendingDown,
  ClipboardList,
} from 'lucide-react';

export function AdminDashboard() {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const result = await window.electron.dashboard.get();
      setData(result);
    } catch (e: any) {
      console.error(e);
      setError(e.message || String(e));
    }
  };

  if (error) {
    return (
      <div className="p-6 flex flex-col justify-center items-center h-full text-red-500">
        <p>Erreur lors du chargement du tableau de bord :</p>
        <pre className="mt-4 p-4 bg-red-100 rounded text-sm">{error}</pre>
      </div>
    );
  }

  if (!data)
    return (
      <div className="p-6 flex justify-center items-center h-full">
        Chargement du tableau de bord...
      </div>
    );

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Tableau de Bord</h1>
        <p className="text-muted-foreground">Aperçu global de votre activité.</p>
      </div>

      {/* KPIs Principaux */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">CA Aujourd'hui</CardTitle>
            <DollarSign className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.revenueToday.toLocaleString()} F</div>
            <p className="text-xs text-muted-foreground">{data.salesCountToday} ventes</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">CA du Mois</CardTitle>
            <Activity className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.revenueMonth.toLocaleString()} F</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Dépenses du Mois</CardTitle>
            <TrendingDown className="w-4 h-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {data.expensesMonth.toLocaleString()} F
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Bénéfice Net (Mois)</CardTitle>
            <TrendingUp className="w-4 h-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div
              className={`text-2xl font-bold ${data.netProfitMonth >= 0 ? 'text-green-600' : 'text-red-600'}`}
            >
              {data.netProfitMonth.toLocaleString()} F
            </div>
            <p className="text-xs text-muted-foreground">
              Marge brute: {data.grossMarginMonth.toLocaleString()} F
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Trésorerie et Stocks */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-4 h-4" /> Créances Clients
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-500">
              {data.customerReceivables.toLocaleString()} F
            </div>
            <p className="text-sm text-muted-foreground mt-2">Dettes à recouvrer</p>
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="w-4 h-4" /> Dettes Fournisseurs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-500">
              {data.supplierDebt.toLocaleString()} F
            </div>
            <p className="text-sm text-muted-foreground mt-2">Factures à payer</p>
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="w-4 h-4" /> Valeur du Stock
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">
              {data.stockValue.toLocaleString()} F
            </div>
            <p className="text-sm text-muted-foreground mt-2">Valorisation au prix d'achat</p>
          </CardContent>
        </Card>
      </div>

      {/* Alertes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-red-50/50 border-red-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-red-700 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" /> Rupture de stock
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-red-700">{data.outOfStock}</div>
            <p className="text-sm text-red-600/80 mt-1">Produits épuisés</p>
          </CardContent>
        </Card>

        <Card className="bg-orange-50/50 border-orange-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-orange-700 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" /> Stock faible
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-orange-700">{data.lowStock}</div>
            <p className="text-sm text-orange-600/80 mt-1">Produits sous le seuil d'alerte</p>
          </CardContent>
        </Card>

        <Card className="bg-purple-50/50 border-purple-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-purple-700 flex items-center gap-2">
              <ClipboardList className="w-5 h-5" /> Écarts d'inventaire
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-purple-700">{data.inventoryDiscrepancies}</div>
            <p className="text-sm text-purple-600/80 mt-1">Écarts constatés ce mois</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
