import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '../../components/ui/table';
import { Button } from '../../components/ui/button';
import { useNavigate } from 'react-router-dom';

export function ReceivablesPage() {
  const [data, setData] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const result = await window.electron.receivables.report();
      setData(result);
    } catch (e) {
      console.error(e);
    }
  };

  if (!data) return <div className="p-6">Chargement...</div>;

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Rapport des Créances</h1>
        <p className="text-muted-foreground">Suivez les dettes de vos clients.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Total des Créances</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-red-600">
              {data.totalReceivables.toLocaleString()} FCFA
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Détail par Client</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Client</TableHead>
                <TableHead>Téléphone</TableHead>
                <TableHead className="text-right">Dette Actuelle</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.allReceivables.map((r: any) => (
                <TableRow key={r.customer.id}>
                  <TableCell>
                    <div className="font-semibold">{r.customer.name}</div>
                    {r.customer.companyName && (
                      <div className="text-xs text-muted-foreground">{r.customer.companyName}</div>
                    )}
                  </TableCell>
                  <TableCell>{r.customer.phone || '-'}</TableCell>
                  <TableCell className="text-right font-bold text-red-600">
                    {r.balance.toLocaleString()} FCFA
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => navigate(`/customers/${r.customer.id}`)}
                    >
                      Voir / Payer
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {data.allReceivables.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-4 text-muted-foreground">
                    Aucune dette en cours.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
