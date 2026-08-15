import { useState, useEffect } from 'react';
import { AlertTriangle, XCircle } from 'lucide-react';

export function StockDashboard() {
  const [summary, setSummary] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadSummary();
  }, []);

  const loadSummary = async () => {
    try {
      setLoading(true);
      const data = await (window as any).electron.stock.summary();
      setSummary(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-8">Chargement...</div>;
  if (error) return <div className="p-8 text-red-500">Erreur : {error}</div>;

  return (
    <div className="p-8 space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Tableau de Bord du Stock</h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Card 1: Alertes Stock */}
        <div className="rounded-xl border bg-card text-card-foreground shadow">
          <div className="p-6 flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium">Stock Faible</h3>
            <AlertTriangle className="h-4 w-4 text-amber-500" />
          </div>
          <div className="p-6 pt-0">
            <div className="text-2xl font-bold">{summary?.lowStockCount}</div>
            <p className="text-xs text-muted-foreground">Produits sous le seuil d'alerte</p>
          </div>
        </div>

        {/* Card 2: Ruptures */}
        <div className="rounded-xl border bg-card text-card-foreground shadow">
          <div className="p-6 flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium">Ruptures de Stock</h3>
            <XCircle className="h-4 w-4 text-red-500" />
          </div>
          <div className="p-6 pt-0">
            <div className="text-2xl font-bold">{summary?.outOfStockCount}</div>
            <p className="text-xs text-muted-foreground">Produits épuisés</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border bg-card text-card-foreground shadow">
          <div className="flex flex-col space-y-1.5 p-6">
            <h3 className="font-semibold leading-none tracking-tight">Produits en Rupture</h3>
          </div>
          <div className="p-6 pt-0">
            <div className="space-y-4">
              {summary?.outOfStockProducts.slice(0, 5).map((product: any) => (
                <div key={product.id} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium leading-none">{product.name}</p>
                    <p className="text-sm text-muted-foreground">{product.sku}</p>
                  </div>
                  <div className="font-medium text-red-500">0</div>
                </div>
              ))}
              {summary?.outOfStockProducts.length === 0 && (
                <p className="text-sm text-muted-foreground">Aucun produit en rupture.</p>
              )}
            </div>
          </div>
        </div>

        <div className="rounded-xl border bg-card text-card-foreground shadow">
          <div className="flex flex-col space-y-1.5 p-6">
            <h3 className="font-semibold leading-none tracking-tight">
              Produits en Alerte (Stock Faible)
            </h3>
          </div>
          <div className="p-6 pt-0">
            <div className="space-y-4">
              {summary?.lowStockProducts.slice(0, 5).map((product: any) => (
                <div key={product.id} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium leading-none">{product.name}</p>
                    <p className="text-sm text-muted-foreground">{product.sku}</p>
                  </div>
                  <div className="font-medium text-amber-500">
                    {product.stockCurrent} / {product.stockMin}
                  </div>
                </div>
              ))}
              {summary?.lowStockProducts.length === 0 && (
                <p className="text-sm text-muted-foreground">Aucun produit en alerte.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
