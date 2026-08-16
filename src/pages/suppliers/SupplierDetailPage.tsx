import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit, Building2, Phone, Mail, MapPin } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '../../components/ui/table';

export function SupplierDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [supplier, setSupplier] = useState<any>(null);

  useEffect(() => {
    if (id) {
      loadSupplier();
    }
  }, [id]);

  const loadSupplier = async () => {
    try {
      const data = await window.electron.supplier.get(id!);
      setSupplier(data);
    } catch (e) {
      console.error(e);
    }
  };

  if (!supplier) return <div className="p-6">Chargement...</div>;

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div className="flex items-center gap-4 mb-6">
        <Button variant="ghost" size="icon" onClick={() => navigate('/suppliers')}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold tracking-tight">{supplier.name}</h1>
          <p className="text-muted-foreground">{supplier.companyName}</p>
        </div>
        <div className="text-right mr-4">
          <div className="text-sm text-muted-foreground">Dette fournisseur</div>
          <div
            className={`text-2xl font-bold ${supplier.debt > 0 ? 'text-red-600' : 'text-green-600'}`}
          >
            {supplier.debt.toLocaleString()} FCFA
          </div>
        </div>
        <Button variant="outline" className="gap-2">
          <Edit className="h-4 w-4" />
          Modifier
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">Informations de contact</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <Building2 className="h-4 w-4 text-muted-foreground" />
              <span>{supplier.companyName || 'Non renseigné'}</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span>{supplier.phone || 'Non renseigné'}</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span>{supplier.email || 'Non renseigné'}</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span>{supplier.address || 'Non renseigné'}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1 md:col-span-2">
          <CardContent className="p-0">
            <Tabs defaultValue="purchases" className="w-full">
              <div className="border-b px-6 py-2">
                <TabsList>
                  <TabsTrigger value="purchases">
                    Achats ({supplier.purchases?.length || 0})
                  </TabsTrigger>
                  <TabsTrigger value="payments">
                    Paiements ({supplier.supplierPayments?.length || 0})
                  </TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="purchases" className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Numéro</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead className="text-right">Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {supplier.purchases?.map((p: any) => (
                      <TableRow key={p.id}>
                        <TableCell className="font-medium">{p.purchaseNumber}</TableCell>
                        <TableCell>{new Date(p.date).toLocaleDateString()}</TableCell>
                        <TableCell>{p.status}</TableCell>
                        <TableCell className="text-right">
                          {p.total.toLocaleString()} FCFA
                        </TableCell>
                      </TableRow>
                    ))}
                    {!supplier.purchases?.length && (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center py-4 text-muted-foreground">
                          Aucun achat.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TabsContent>

              <TabsContent value="payments" className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Méthode</TableHead>
                      <TableHead>Référence</TableHead>
                      <TableHead className="text-right">Montant</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {supplier.supplierPayments?.map((p: any) => (
                      <TableRow key={p.id}>
                        <TableCell>{new Date(p.date).toLocaleDateString()}</TableCell>
                        <TableCell>{p.paymentMethod}</TableCell>
                        <TableCell>{p.reference || '-'}</TableCell>
                        <TableCell className="text-right">
                          {p.amount.toLocaleString()} FCFA
                        </TableCell>
                      </TableRow>
                    ))}
                    {!supplier.supplierPayments?.length && (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center py-4 text-muted-foreground">
                          Aucun paiement.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
