import { useState, useEffect } from 'react';
import { Search, Printer, FileDown } from 'lucide-react';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { useNavigate } from 'react-router-dom';

export function SalesHistoryPage() {
  const [sales, setSales] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [exporting, setExporting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadSales();
  }, []);

  const loadSales = async () => {
    try {
      setLoading(true);
      const data = await (window as any).electron.pos.searchSales();
      setSales(data);
    } catch (e: any) {
      alert(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async () => {
    try {
      setExporting(true);
      const path = await (window as any).electron.export.exportSales();
      alert(`Export CSV réussi dans : ${path}`);
    } catch (e: any) {
      alert(e.message);
    } finally {
      setExporting(false);
    }
  };

  const filteredSales = sales.filter((s) =>
    s.saleNumber.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="flex flex-col h-full gap-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Historique des Ventes</h1>
        <div className="flex gap-4 items-center">
          <div className="relative w-72">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher par numéro..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button
            onClick={handleExport}
            disabled={exporting || loading}
            variant="outline"
            className="gap-2 text-green-700 border-green-200 hover:bg-green-50"
          >
            <FileDown className="w-4 h-4" /> Export CSV
          </Button>
        </div>
      </div>

      <div className="rounded-md border bg-white flex-1 overflow-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs uppercase bg-slate-50 border-b sticky top-0">
            <tr>
              <th className="px-6 py-3">Numéro</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Caissier</th>
              <th className="px-6 py-3 text-right">Total</th>
              <th className="px-6 py-3 text-center">Paiement</th>
              <th className="px-6 py-3 text-center">Statut</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="text-center py-8">
                  Chargement...
                </td>
              </tr>
            ) : filteredSales.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-8 text-muted-foreground">
                  Aucune vente trouvée
                </td>
              </tr>
            ) : (
              filteredSales.map((s) => (
                <tr key={s.id} className="border-b last:border-0 hover:bg-slate-50">
                  <td className="px-6 py-4 font-mono font-medium">{s.saleNumber}</td>
                  <td className="px-6 py-4">{new Date(s.date).toLocaleString()}</td>
                  <td className="px-6 py-4">{s.user?.name}</td>
                  <td className="px-6 py-4 text-right font-bold">{s.total.toFixed(2)} F</td>
                  <td className="px-6 py-4 text-center">
                    <span className="px-2 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded text-xs font-medium">
                      {s.paymentMethod}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        s.status === 'COMPLETED'
                          ? 'bg-green-50 text-green-700 border border-green-200'
                          : 'bg-red-50 text-red-700 border border-red-200'
                      }`}
                    >
                      {s.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => navigate(`/pos/receipt/${s.id}`)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <Printer className="w-4 h-4 mr-2" /> Reçu
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
