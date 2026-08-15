import { useState, useEffect } from 'react';

export function StockHistory() {
  const [movements, setMovements] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMovements();
  }, []);

  const loadMovements = async () => {
    try {
      setLoading(true);
      const data = await (window as any).electron.stock.movements();
      setMovements(data);
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-8">Chargement...</div>;

  return (
    <div className="p-8 space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Historique des Mouvements</h1>

      <div className="rounded-md border bg-card">
        <table className="w-full text-sm text-left">
          <thead className="text-xs uppercase bg-muted/50 border-b">
            <tr>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Produit</th>
              <th className="px-6 py-3">Type</th>
              <th className="px-6 py-3">Quantité</th>
              <th className="px-6 py-3">Stock Final</th>
              <th className="px-6 py-3">Utilisateur</th>
              <th className="px-6 py-3">Motif</th>
            </tr>
          </thead>
          <tbody>
            {movements.map((m) => {
              const isPositive = m.quantity > 0;
              return (
                <tr key={m.id} className="border-b last:border-0 hover:bg-muted/50">
                  <td className="px-6 py-4">{new Date(m.date).toLocaleString()}</td>
                  <td className="px-6 py-4 font-medium">{m.product?.name}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-secondary text-secondary-foreground rounded text-xs font-mono">
                      {m.type}
                    </span>
                  </td>
                  <td
                    className={`px-6 py-4 font-bold ${isPositive ? 'text-green-600' : 'text-red-600'}`}
                  >
                    {isPositive ? '+' : ''}
                    {m.quantity}
                  </td>
                  <td className="px-6 py-4 font-medium">{m.newStock}</td>
                  <td className="px-6 py-4 text-muted-foreground">{m.user?.name}</td>
                  <td className="px-6 py-4 text-muted-foreground italic">{m.reason || '-'}</td>
                </tr>
              );
            })}
            {movements.length === 0 && (
              <tr>
                <td colSpan={7} className="px-6 py-4 text-center text-muted-foreground">
                  Aucun mouvement trouvé
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
