import { useState, useEffect } from 'react';

export function StockList() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [actionType, setActionType] = useState<'ENTRY' | 'EXIT' | 'ADJUST' | null>(null);
  const [quantity, setQuantity] = useState<number>(0);
  const [reason, setReason] = useState<string>('');

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await (window as any).electron.stock.list();
      setProducts(data);
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async () => {
    if (!selectedProduct || !actionType) return;

    try {
      if (actionType === 'ENTRY') {
        await (window as any).electron.stock.createEntry(selectedProduct.id, quantity, reason);
      } else if (actionType === 'EXIT') {
        await (window as any).electron.stock.createExit(selectedProduct.id, quantity, reason);
      } else if (actionType === 'ADJUST') {
        await (window as any).electron.stock.createAdjustment(selectedProduct.id, quantity, reason);
      }

      setActionType(null);
      setSelectedProduct(null);
      setQuantity(0);
      setReason('');
      loadProducts();
    } catch (err: any) {
      alert(err.message);
    }
  };

  if (loading) return <div className="p-8">Chargement...</div>;

  return (
    <div className="p-8 space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">État du Stock</h1>

      <div className="rounded-md border bg-card">
        <table className="w-full text-sm text-left">
          <thead className="text-xs uppercase bg-muted/50 border-b">
            <tr>
              <th className="px-6 py-3">Produit</th>
              <th className="px-6 py-3">SKU</th>
              <th className="px-6 py-3">Stock Actuel</th>
              <th className="px-6 py-3">Seuil Min</th>
              <th className="px-6 py-3">Statut</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => {
              const isOutOfStock = p.stockCurrent <= 0;
              const isLowStock = !isOutOfStock && p.stockCurrent <= p.stockMin;

              return (
                <tr key={p.id} className="border-b last:border-0 hover:bg-muted/50">
                  <td className="px-6 py-4 font-medium">{p.name}</td>
                  <td className="px-6 py-4 text-muted-foreground">{p.sku}</td>
                  <td className="px-6 py-4 font-bold">{p.stockCurrent}</td>
                  <td className="px-6 py-4 text-muted-foreground">{p.stockMin}</td>
                  <td className="px-6 py-4">
                    {isOutOfStock && (
                      <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold">
                        RUPTURE
                      </span>
                    )}
                    {isLowStock && (
                      <span className="px-2 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-semibold">
                        FAIBLE
                      </span>
                    )}
                    {!isOutOfStock && !isLowStock && (
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                        OK
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button
                      onClick={() => {
                        setSelectedProduct(p);
                        setActionType('ENTRY');
                        setQuantity(1);
                      }}
                      className="text-blue-600 hover:underline text-xs"
                    >
                      Entrée
                    </button>
                    <button
                      onClick={() => {
                        setSelectedProduct(p);
                        setActionType('EXIT');
                        setQuantity(1);
                      }}
                      className="text-orange-600 hover:underline text-xs"
                    >
                      Sortie
                    </button>
                    <button
                      onClick={() => {
                        setSelectedProduct(p);
                        setActionType('ADJUST');
                        setQuantity(p.stockCurrent);
                      }}
                      className="text-gray-600 hover:underline text-xs"
                    >
                      Ajuster
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {actionType && selectedProduct && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-background p-6 rounded-lg shadow-lg max-w-md w-full space-y-4">
            <h2 className="text-xl font-bold">
              {actionType === 'ENTRY'
                ? 'Nouvelle Entrée'
                : actionType === 'EXIT'
                  ? 'Nouvelle Sortie'
                  : 'Ajustement Manuel'}
            </h2>
            <p className="text-sm text-muted-foreground">
              Produit : {selectedProduct.name} (Stock actuel : {selectedProduct.stockCurrent})
            </p>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                {actionType === 'ADJUST' ? 'Nouveau Stock Total' : 'Quantité'}
              </label>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 0)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Motif (Optionnel)</label>
              <input
                type="text"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Ex: Réception livraison, perte, inventaire..."
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
            </div>

            <div className="flex justify-end space-x-2 pt-4">
              <button
                onClick={() => setActionType(null)}
                className="px-4 py-2 border rounded-md hover:bg-muted"
              >
                Annuler
              </button>
              <button
                onClick={handleAction}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Valider
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
