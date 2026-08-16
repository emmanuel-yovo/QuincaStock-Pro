import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, PackageCheck } from 'lucide-react';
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

export function PurchaseDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [purchase, setPurchase] = useState<any>(null);
  const [receiveData, setReceiveData] = useState<Record<string, number>>({});

  useEffect(() => {
    if (id) {
      loadPurchase();
    }
  }, [id]);

  const loadPurchase = async () => {
    try {
      const data = await window.electron.purchase.get(id!);
      setPurchase(data);

      const initialReceiveData: Record<string, number> = {};
      data.items.forEach((item: any) => {
        initialReceiveData[item.id] = 0; // Default to 0, user inputs what they receive
      });
      setReceiveData(initialReceiveData);
    } catch (e) {
      console.error(e);
    }
  };

  const handleReceiveChange = (itemId: string, val: number) => {
    setReceiveData((prev) => ({ ...prev, [itemId]: val }));
  };

  const handleReceiveSubmit = async () => {
    try {
      const itemsToReceive = Object.keys(receiveData)
        .map((key) => ({ purchaseItemId: key, quantityReceived: receiveData[key] }))
        .filter((i) => i.quantityReceived > 0);

      if (itemsToReceive.length === 0)
        return alert('Veuillez spécifier au moins une quantité à réceptionner');

      await window.electron.purchase.receive(purchase.id, itemsToReceive);
      loadPurchase();
    } catch (e: any) {
      alert(e.message || 'Erreur lors de la réception');
    }
  };

  if (!purchase) return <div className="p-6">Chargement...</div>;

  const canReceive = purchase.status !== 'RECEIVED' && purchase.status !== 'CANCELLED';

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div className="flex items-center gap-4 mb-6">
        <Button variant="ghost" size="icon" onClick={() => navigate('/purchases')}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold tracking-tight">Commande {purchase.purchaseNumber}</h1>
          <p className="text-muted-foreground">
            {purchase.supplier?.name} - {new Date(purchase.date).toLocaleDateString()}
          </p>
        </div>
        <div className="text-right">
          <div className="text-sm text-muted-foreground">Statut</div>
          <div className="text-lg font-bold">{purchase.status}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Produits commandés</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Produit</TableHead>
                  <TableHead className="text-right">Commandé</TableHead>
                  <TableHead className="text-right">Déjà Reçu</TableHead>
                  <TableHead className="text-right">Coût Unit.</TableHead>
                  {canReceive && <TableHead className="text-right w-48">Réceptionner</TableHead>}
                </TableRow>
              </TableHeader>
              <TableBody>
                {purchase.items.map((item: any) => {
                  const maxReceive = item.quantityOrdered - item.quantityReceived;
                  return (
                    <TableRow key={item.id}>
                      <TableCell>{item.product?.name}</TableCell>
                      <TableCell className="text-right">{item.quantityOrdered}</TableCell>
                      <TableCell className="text-right">{item.quantityReceived}</TableCell>
                      <TableCell className="text-right">
                        {item.unitCost.toLocaleString()} FCFA
                      </TableCell>
                      {canReceive && (
                        <TableCell className="text-right">
                          <Input
                            type="number"
                            min="0"
                            max={maxReceive}
                            value={receiveData[item.id] || 0}
                            onChange={(e) => handleReceiveChange(item.id, Number(e.target.value))}
                            disabled={maxReceive === 0}
                          />
                        </TableCell>
                      )}
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>

            {canReceive && (
              <div className="mt-6 flex justify-end">
                <Button onClick={handleReceiveSubmit} className="gap-2">
                  <PackageCheck className="h-4 w-4" />
                  Valider la réception
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
