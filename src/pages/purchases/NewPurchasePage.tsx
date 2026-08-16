import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Plus, Trash2 } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '../../components/ui/table';

export function NewPurchasePage() {
  const navigate = useNavigate();
  const [suppliers, setSuppliers] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);

  const [selectedSupplier, setSelectedSupplier] = useState('');
  const [items, setItems] = useState<any[]>([]);

  // Selection
  const [selectedProduct, setSelectedProduct] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [unitCost, setUnitCost] = useState(0);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const sups = await window.electron.supplier.list();
      setSuppliers(sups);
      const prods = await window.electron.catalog.getProducts();
      setProducts(prods);
    } catch (e) {
      console.error(e);
    }
  };

  const handleProductSelect = (id: string) => {
    setSelectedProduct(id);
    const product = products.find((p) => p.id === id);
    if (product) {
      setUnitCost(product.pricePurchase || 0);
    }
  };

  const handleAddItem = () => {
    if (!selectedProduct || quantity <= 0 || unitCost < 0) return;
    const product = products.find((p) => p.id === selectedProduct);
    if (!product) return;

    setItems([
      ...items,
      {
        productId: product.id,
        productName: product.name,
        quantityOrdered: quantity,
        unitCost: unitCost,
        discount: 0,
      },
    ]);

    setSelectedProduct('');
    setQuantity(1);
    setUnitCost(0);
  };

  const handleRemoveItem = (index: number) => {
    const newItems = [...items];
    newItems.splice(index, 1);
    setItems(newItems);
  };

  const subtotal = useMemo(
    () => items.reduce((acc, item) => acc + item.quantityOrdered * item.unitCost, 0),
    [items],
  );
  const total = subtotal; // add tax/discount logic if needed

  const handleSave = async () => {
    if (!selectedSupplier || items.length === 0) return;
    try {
      await window.electron.purchase.create({
        supplierId: selectedSupplier,
        items: items.map((i) => ({
          productId: i.productId,
          quantityOrdered: i.quantityOrdered,
          unitCost: i.unitCost,
          discount: 0,
        })),
        subtotal,
        discount: 0,
        tax: 0,
        total,
        notes: '',
      });
      navigate('/purchases');
    } catch (e: any) {
      alert(e.message || 'Erreur lors de la création');
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate('/purchases')}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-3xl font-bold tracking-tight">Nouvelle commande</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Détails de la commande</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <Label>Fournisseur</Label>
                  <select
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                    value={selectedSupplier}
                    onChange={(e) => setSelectedSupplier(e.target.value)}
                  >
                    <option value="">Sélectionner un fournisseur...</option>
                    {suppliers.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Produits</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2 items-end">
                <div className="flex-1 space-y-2">
                  <Label>Produit</Label>
                  <select
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                    value={selectedProduct}
                    onChange={(e) => handleProductSelect(e.target.value)}
                  >
                    <option value="">Sélectionner...</option>
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="w-24 space-y-2">
                  <Label>Quantité</Label>
                  <Input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                  />
                </div>
                <div className="w-32 space-y-2">
                  <Label>Coût unit.</Label>
                  <Input
                    type="number"
                    min="0"
                    value={unitCost}
                    onChange={(e) => setUnitCost(Number(e.target.value))}
                  />
                </div>
                <Button onClick={handleAddItem} disabled={!selectedProduct || quantity <= 0}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Produit</TableHead>
                    <TableHead className="text-right">Quantité</TableHead>
                    <TableHead className="text-right">Coût Unit.</TableHead>
                    <TableHead className="text-right">S-Total</TableHead>
                    <TableHead className="text-center">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map((item, idx) => (
                    <TableRow key={idx}>
                      <TableCell>{item.productName}</TableCell>
                      <TableCell className="text-right">{item.quantityOrdered}</TableCell>
                      <TableCell className="text-right">
                        {item.unitCost.toLocaleString()} FCFA
                      </TableCell>
                      <TableCell className="text-right">
                        {(item.quantityOrdered * item.unitCost).toLocaleString()} FCFA
                      </TableCell>
                      <TableCell className="text-center">
                        <Button variant="ghost" size="sm" onClick={() => handleRemoveItem(idx)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                  {items.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center text-muted-foreground py-4">
                        Aucun produit ajouté.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Résumé</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between font-semibold text-lg border-t pt-4">
                <span>Total</span>
                <span>{total.toLocaleString()} FCFA</span>
              </div>
              <Button
                className="w-full gap-2"
                onClick={handleSave}
                disabled={!selectedSupplier || items.length === 0}
              >
                <Save className="h-4 w-4" />
                Valider la commande
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
