import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '../../components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../../components/ui/dialog';
import { Label } from '../../components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import { ArrowLeft, CreditCard, Receipt } from 'lucide-react';
import { format } from 'date-fns';

export function CustomerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState<any>(null);
  const [balanceData, setBalanceData] = useState<any>(null);
  const [history, setHistory] = useState<any>(null);
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);

  const [paymentAmount, setPaymentAmount] = useState<number>(0);
  const [paymentMethod, setPaymentMethod] = useState('CASH');

  useEffect(() => {
    if (id) loadData();
  }, [id]);

  const loadData = async () => {
    try {
      const c = await window.electron.customer.get(id!);
      setCustomer(c);
      const b = await window.electron.customer.balance(id!);
      setBalanceData(b);
      const h = await window.electron.customer.history(id!);
      setHistory(h);
    } catch (e) {
      console.error(e);
    }
  };

  const handleRegisterPayment = async () => {
    if (paymentAmount <= 0) return alert('Le montant doit être supérieur à 0');
    if (balanceData && paymentAmount > balanceData.balance) {
      const confirm = window.confirm(
        `Le montant (${paymentAmount}) est supérieur à la dette actuelle (${balanceData.balance}). Confirmer ?`,
      );
      if (!confirm) return;
    }

    try {
      await window.electron.customerPayment.create({
        customerId: id!,
        amount: paymentAmount,
        paymentMethod,
        reference: `Règlement Dette ${customer?.name}`,
      });
      setIsPaymentDialogOpen(false);
      setPaymentAmount(0);
      loadData();
    } catch (e: any) {
      alert(e.message || 'Erreur lors du paiement');
    }
  };

  if (!customer) return <div className="p-6">Chargement...</div>;

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={() => navigate('/customers')}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Retour
        </Button>
        <h1 className="text-3xl font-bold tracking-tight">{customer.name}</h1>
        {customer.companyName && (
          <span className="text-xl text-muted-foreground">({customer.companyName})</span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Informations</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <span className="text-muted-foreground">ID:</span> {customer.publicId}
            </div>
            <div>
              <span className="text-muted-foreground">Téléphone:</span> {customer.phone || '-'}
            </div>
            <div>
              <span className="text-muted-foreground">Email:</span> {customer.email || '-'}
            </div>
            <div>
              <span className="text-muted-foreground">Adresse:</span> {customer.address || '-'}
            </div>
            <div>
              <span className="text-muted-foreground">Limite de Crédit:</span>{' '}
              {customer.creditLimit > 0
                ? customer.creditLimit.toLocaleString() + ' FCFA'
                : '0 (Pas de crédit)'}
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Situation Financière</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-center">
            <div className="text-sm text-muted-foreground">Solde Dû (Dette)</div>
            <div
              className={`text-4xl font-bold ${balanceData?.balance > 0 ? 'text-red-600' : 'text-green-600'}`}
            >
              {balanceData ? balanceData.balance.toLocaleString() : '...'} FCFA
            </div>
            {balanceData?.balance > 0 && (
              <Button onClick={() => setIsPaymentDialogOpen(true)} className="w-full mt-4">
                <CreditCard className="w-4 h-4 mr-2" /> Enregistrer un paiement
              </Button>
            )}
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Résumé</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center border-b pb-2">
              <span className="text-muted-foreground">Total des Ventes:</span>
              <span className="font-semibold">
                {balanceData ? balanceData.totalSales.toLocaleString() : '...'} FCFA
              </span>
            </div>
            <div className="flex justify-between items-center border-b pb-2">
              <span className="text-muted-foreground">Total Payé:</span>
              <span className="font-semibold">
                {balanceData ? balanceData.totalPayments.toLocaleString() : '...'} FCFA
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Historique des Paiements</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Montant</TableHead>
                <TableHead>Méthode</TableHead>
                <TableHead>Vente Liée</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {history?.payments?.map((p: any) => (
                <TableRow key={p.id}>
                  <TableCell>{format(new Date(p.date), 'dd/MM/yyyy HH:mm')}</TableCell>
                  <TableCell className="font-bold text-green-600">
                    +{p.amount.toLocaleString()} FCFA
                  </TableCell>
                  <TableCell>{p.method}</TableCell>
                  <TableCell>{p.sale ? p.sale.saleNumber : 'Paiement Global'}</TableCell>
                </TableRow>
              ))}
              {(!history?.payments || history.payments.length === 0) && (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-4 text-muted-foreground">
                    Aucun paiement enregistré.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Historique des Ventes</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>N° Vente</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Statut Paiement</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {history?.sales?.map((s: any) => (
                <TableRow key={s.id}>
                  <TableCell>{format(new Date(s.date), 'dd/MM/yyyy HH:mm')}</TableCell>
                  <TableCell className="font-mono">{s.saleNumber}</TableCell>
                  <TableCell className="font-bold">{s.total.toLocaleString()} FCFA</TableCell>
                  <TableCell>
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                        s.paymentStatus === 'PAID'
                          ? 'bg-green-100 text-green-800'
                          : s.paymentStatus === 'PARTIAL'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {s.paymentStatus}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
              {(!history?.sales || history.sales.length === 0) && (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-4 text-muted-foreground">
                    Aucune vente enregistrée.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={isPaymentDialogOpen} onOpenChange={setIsPaymentDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Enregistrer un paiement global</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Dette Actuelle</Label>
              <div className="col-span-3 font-bold text-red-600">
                {balanceData?.balance.toLocaleString()} FCFA
              </div>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Montant Reçu</Label>
              <Input
                type="number"
                min="0"
                className="col-span-3"
                value={paymentAmount}
                onChange={(e) => setPaymentAmount(Number(e.target.value))}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Méthode</Label>
              <div className="col-span-3">
                <Select
                  value={paymentMethod}
                  onValueChange={(val) => setPaymentMethod(val as string)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="CASH">Espèces</SelectItem>
                    <SelectItem value="CARD">Carte Bancaire</SelectItem>
                    <SelectItem value="MOBILE">Mobile Money</SelectItem>
                    <SelectItem value="CHECK">Chèque</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsPaymentDialogOpen(false)}>
              Annuler
            </Button>
            <Button onClick={handleRegisterPayment}>Valider Paiement</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
