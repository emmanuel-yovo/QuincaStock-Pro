import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '../../components/ui/table';
import { Calculator } from 'lucide-react';

export function CashReportPage() {
  const [report, setReport] = useState<any>(null);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    loadReport();
  }, [date]);

  const loadReport = async () => {
    try {
      const data = await window.electron.finance.cashReport(date);
      setReport(data);
    } catch (e) {
      console.error(e);
    }
  };

  if (!report) return <div className="p-6">Chargement...</div>;

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Rapport de caisse journalier</h1>
          <p className="text-muted-foreground">
            Suivez les mouvements de caisse et l'écart théorique.
          </p>
        </div>
        <div className="flex gap-2 items-center">
          <input
            type="date"
            className="rounded-md border border-input bg-background px-3 py-2 text-sm"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <Button variant="outline" onClick={loadReport}>
            Actualiser
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Solde Initial
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{report.initialBalance.toLocaleString()} FCFA</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Entrées (Ventes)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              +{report.salesIn.toLocaleString()} FCFA
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Sorties (Dépenses)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              -{report.expensesOut.toLocaleString()} FCFA
            </div>
          </CardContent>
        </Card>
        <Card className="bg-primary/5">
          <CardHeader className="pb-2 flex flex-row justify-between items-center">
            <CardTitle className="text-sm font-medium">Solde Théorique</CardTitle>
            <Calculator className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">
              {report.expectedBalance.toLocaleString()} FCFA
            </div>
            <p className="text-xs text-muted-foreground mt-1">À comparer avec la caisse réelle</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Mouvements de la journée</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Heure</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Utilisateur</TableHead>
                <TableHead className="text-right">Montant</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {report.movements.map((m: any) => {
                const isPositive =
                  m.type === 'SALE' ||
                  m.type === 'DEPOSIT' ||
                  (m.type === 'REFUND' && m.referenceType === 'EXPENSE');
                return (
                  <TableRow key={m.id}>
                    <TableCell>{new Date(m.createdAt).toLocaleTimeString()}</TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${isPositive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
                      >
                        {m.type}
                      </span>
                    </TableCell>
                    <TableCell>{m.description}</TableCell>
                    <TableCell>{m.user?.name}</TableCell>
                    <TableCell
                      className={`text-right font-medium ${isPositive ? 'text-green-600' : 'text-red-600'}`}
                    >
                      {isPositive ? '+' : '-'}
                      {m.amount.toLocaleString()} FCFA
                    </TableCell>
                  </TableRow>
                );
              })}
              {report.movements.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-4 text-muted-foreground">
                    Aucun mouvement enregistré à cette date.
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
