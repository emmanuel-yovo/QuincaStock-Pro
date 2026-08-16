import { useState, useEffect } from 'react';
import { usePosStore } from '../../store/pos.store';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { ShoppingCart, Trash2, Search, CheckCircle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../../components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';

export function POSPage() {
  const cart = usePosStore();
  const [products, setProducts] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [paymentModal, setPaymentModal] = useState(false);
  const [amountPaid, setAmountPaid] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('CASH');

  const [customers, setCustomers] = useState<any[]>([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>('anonymous');

  useEffect(() => {
    loadProducts();
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    try {
      const data = await window.electron.customer.list();
      setCustomers(data.filter((c: any) => c.isActive));
    } catch (e: any) {
      console.error(e);
    }
  };

  const loadProducts = async () => {
    try {
      const data = await (window as any).electron.catalog.listProducts();
      setProducts(data.filter((p: any) => p.active));
    } catch (e: any) {
      console.error(e);
    }
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase()),
  );

  const handleCheckout = async () => {
    try {
      setLoading(true);
      const total = cart.getTotal();
      const amount = parseFloat(amountPaid);

      if (isNaN(amount) || amount < 0) {
        alert('Montant invalide');
        setLoading(false);
        return;
      }

      if (amount < total && selectedCustomerId === 'anonymous') {
        alert("Le paiement partiel ou à crédit nécessite la sélection d'un client.");
        setLoading(false);
        return;
      }

      const saleData: any = {
        items: cart.items.map((i) => ({
          productId: i.productId,
          quantity: i.quantity,
          discount: i.discount,
        })),
        discount: cart.globalDiscount,
        tax: 0,
        amountPaid: amount,
        paymentMethod,
      };

      if (selectedCustomerId !== 'anonymous') {
        saleData.customerId = selectedCustomerId;
      }

      try {
        await (window as any).electron.pos.processSale(saleData);
      } catch (err: any) {
        // If it's a credit limit error, ask for override
        if (err.message && err.message.includes('Limite de crédit dépassée')) {
          const override = window.confirm(
            err.message + '\n\nVoulez-vous forcer cette vente (Nécessite permission) ?',
          );
          if (!override) {
            setLoading(false);
            return;
          }
          saleData.overrideCredit = true;
          await (window as any).electron.pos.processSale(saleData);
        } else {
          throw err;
        }
      }

      alert(
        `Vente enregistrée ! Monnaie à rendre: ${amount > total ? (amount - total).toFixed(2) : 0}`,
      );
      cart.clearCart();
      setPaymentModal(false);
      setSelectedCustomerId('anonymous');
      loadProducts(); // Refresh stock
    } catch (e: any) {
      alert(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-full gap-6">
      {/* LEFT: Products Grid */}
      <div className="flex-1 flex flex-col gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Chercher par nom ou code barre (SKU)..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-3 xl:grid-cols-4 gap-4 overflow-y-auto pr-2 pb-4">
          {filteredProducts.map((p) => {
            const outOfStock = p.stockCurrent <= 0;
            return (
              <div
                key={p.id}
                onClick={() => {
                  if (!outOfStock) {
                    try {
                      cart.addItem({
                        productId: p.id,
                        name: p.name,
                        price: p.priceSale,
                        quantity: 1,
                        discount: 0,
                        stockCurrent: p.stockCurrent,
                      });
                    } catch (e: any) {
                      alert(e.message);
                    }
                  }
                }}
                className={`p-4 border rounded-xl flex flex-col gap-2 transition-all select-none
                  ${outOfStock ? 'opacity-50 cursor-not-allowed bg-slate-50' : 'cursor-pointer hover:border-blue-500 hover:shadow-md bg-white'}`}
              >
                <div className="font-semibold line-clamp-2 leading-tight h-10">{p.name}</div>
                <div className="text-xl font-bold text-blue-600">{p.priceSale} F</div>
                <div className="flex justify-between items-center text-xs text-muted-foreground mt-auto">
                  <span>{p.sku}</span>
                  <span className={p.stockCurrent < p.stockMin ? 'text-red-500 font-bold' : ''}>
                    Stock: {p.stockCurrent}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* RIGHT: Cart */}
      <div className="w-[400px] flex flex-col bg-white border rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 bg-slate-900 text-white flex justify-between items-center">
          <h2 className="font-bold flex items-center gap-2">
            <ShoppingCart className="w-5 h-5" /> Panier
          </h2>
          <span className="bg-blue-600 text-xs px-2 py-1 rounded-full">
            {cart.items.length} items
          </span>
        </div>

        <div className="p-4 border-b bg-slate-50">
          <label className="text-sm font-medium mb-1 block">Client</label>
          <Select
            value={selectedCustomerId}
            onValueChange={(val) => val && setSelectedCustomerId(val)}
          >
            <SelectTrigger className="bg-white">
              <SelectValue placeholder="Sélectionner un client" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="anonymous">-- Client de passage (Anonyme) --</SelectItem>
              {customers.map((c) => (
                <SelectItem key={c.id} value={c.id}>
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground space-y-2 opacity-50">
              <ShoppingCart className="w-12 h-12" />
              <p>Le panier est vide</p>
            </div>
          ) : (
            cart.items.map((item) => (
              <div
                key={item.productId}
                className="flex flex-col gap-2 p-3 bg-slate-50 rounded-lg border"
              >
                <div className="flex justify-between font-medium">
                  <span className="truncate pr-2">{item.name}</span>
                  <span>{(item.price * item.quantity).toFixed(2)} F</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 w-8 p-0"
                      onClick={() => cart.updateQuantity(item.productId, item.quantity - 1)}
                    >
                      -
                    </Button>
                    <span className="w-8 text-center font-semibold">{item.quantity}</span>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 w-8 p-0"
                      onClick={() => {
                        try {
                          cart.updateQuantity(item.productId, item.quantity + 1);
                        } catch (e: any) {
                          alert(e.message);
                        }
                      }}
                    >
                      +
                    </Button>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-500 hover:text-red-700 h-8 w-8 p-0"
                    onClick={() => cart.removeItem(item.productId)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-4 bg-slate-50 border-t space-y-4">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Sous-total</span>
            <span className="font-medium">{cart.getSubtotal().toFixed(2)} F</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Remise globale</span>
            <span className="font-medium text-green-600">-{cart.globalDiscount.toFixed(2)} F</span>
          </div>
          <div className="flex justify-between text-xl font-bold pt-2 border-t">
            <span>Total</span>
            <span className="text-blue-600">{cart.getTotal().toFixed(2)} F</span>
          </div>

          <Button
            className="w-full h-12 text-lg"
            disabled={cart.items.length === 0}
            onClick={() => {
              setAmountPaid(cart.getTotal().toString());
              setPaymentModal(true);
            }}
          >
            ENCAISSER
          </Button>
        </div>
      </div>

      {/* Payment Modal */}
      <Dialog open={paymentModal} onOpenChange={setPaymentModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Paiement</DialogTitle>
          </DialogHeader>
          <div className="space-y-6 py-4">
            <div className="text-center p-6 bg-slate-50 rounded-xl border">
              <div className="text-sm text-muted-foreground mb-1">Montant à payer</div>
              <div className="text-4xl font-bold text-blue-600">{cart.getTotal().toFixed(2)} F</div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Mode de paiement</label>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant={paymentMethod === 'CASH' ? 'default' : 'outline'}
                  onClick={() => setPaymentMethod('CASH')}
                >
                  Espèces
                </Button>
                <Button
                  variant={paymentMethod === 'MOBILE_MONEY' ? 'default' : 'outline'}
                  onClick={() => setPaymentMethod('MOBILE_MONEY')}
                >
                  Mobile Money
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Montant reçu</label>
              <Input
                type="number"
                className="text-xl h-12"
                value={amountPaid}
                onChange={(e) => setAmountPaid(e.target.value)}
                min={cart.getTotal()}
              />
            </div>

            {parseFloat(amountPaid) >= cart.getTotal() && (
              <div className="flex justify-between p-3 bg-green-50 text-green-700 rounded-lg border border-green-200">
                <span className="font-medium">Monnaie à rendre :</span>
                <span className="font-bold text-lg">
                  {(parseFloat(amountPaid) - cart.getTotal()).toFixed(2)} F
                </span>
              </div>
            )}

            {parseFloat(amountPaid) < cart.getTotal() &&
              selectedCustomerId !== 'anonymous' &&
              !isNaN(parseFloat(amountPaid)) && (
                <div className="flex justify-between p-3 bg-red-50 text-red-700 rounded-lg border border-red-200">
                  <span className="font-medium">Reste à payer (Dette) :</span>
                  <span className="font-bold text-lg">
                    {(cart.getTotal() - parseFloat(amountPaid)).toFixed(2)} F
                  </span>
                </div>
              )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setPaymentModal(false)}>
              Annuler
            </Button>
            <Button
              onClick={handleCheckout}
              disabled={
                loading ||
                isNaN(parseFloat(amountPaid)) ||
                (parseFloat(amountPaid) < cart.getTotal() && selectedCustomerId === 'anonymous')
              }
              className="gap-2"
            >
              <CheckCircle className="w-4 h-4" /> Valider l'encaissement
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
