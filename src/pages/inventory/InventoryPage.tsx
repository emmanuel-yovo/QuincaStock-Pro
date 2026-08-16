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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../../components/ui/dialog';
import { Input } from '../../components/ui/input';
import { format } from 'date-fns';
import { ClipboardList, Play, CheckCircle, XCircle } from 'lucide-react';

export function InventoryPage() {
  const [sessions, setSessions] = useState<any[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isCountDialogOpen, setIsCountDialogOpen] = useState(false);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [activeSession, setActiveSession] = useState<any>(null);

  // For Count
  const [productId, setProductId] = useState('');
  const [countedQty, setCountedQty] = useState<number | ''>('');
  const [reason, setReason] = useState('');

  // Products
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    loadSessions();
    loadProducts();
  }, []);

  const loadSessions = async () => {
    try {
      const data = await window.electron.inventory.list();
      setSessions(data);
    } catch (e) {
      console.error(e);
    }
  };

  const loadProducts = async () => {
    try {
      const data = await window.electron.catalog.listProducts();
      setProducts(data);
    } catch (e) {
      console.error(e);
    }
  };

  const loadActiveSession = async (id: string) => {
    try {
      const data = await window.electron.inventory.get(id);
      setActiveSession(data);
    } catch (e) {
      console.error(e);
    }
  };

  const handleStartSession = async () => {
    try {
      const session = await window.electron.inventory.create({ notes: 'Inventaire de routine' });
      setIsDialogOpen(false);
      loadSessions();
      setActiveSessionId(session.id);
      loadActiveSession(session.id);
    } catch (e: any) {
      alert(e.message || 'Erreur');
    }
  };

  const handleAddCount = async () => {
    if (!activeSessionId || !productId || countedQty === '') return;
    try {
      await window.electron.inventory.count({
        sessionId: activeSessionId,
        productId,
        countedQuantity: Number(countedQty),
        reason,
      });
      setIsCountDialogOpen(false);
      setProductId('');
      setCountedQty('');
      setReason('');
      loadActiveSession(activeSessionId);
    } catch (e: any) {
      alert(e.message || 'Erreur lors du comptage');
    }
  };

  const handleValidate = async () => {
    if (!activeSessionId) return;
    try {
      await window.electron.inventory.validate(activeSessionId);
      alert('Inventaire validé avec succès !');
      setActiveSessionId(null);
      setActiveSession(null);
      loadSessions();
    } catch (e: any) {
      if (e.message.includes('Conflit détecté')) {
        const override = window.confirm(
          e.message + '\n\nVoulez-vous forcer la validation (cela utilisera la quantité comptée) ?',
        );
        if (override) {
          try {
            await window.electron.inventory.validate(activeSessionId, true);
            alert('Inventaire validé de force avec succès !');
            setActiveSessionId(null);
            setActiveSession(null);
            loadSessions();
          } catch (err: any) {
            alert(err.message);
          }
        }
      } else {
        alert(e.message);
      }
    }
  };

  const handleCancel = async (id: string) => {
    if (!window.confirm('Voulez-vous vraiment annuler cet inventaire ?')) return;
    try {
      await window.electron.inventory.cancel(id);
      if (activeSessionId === id) {
        setActiveSessionId(null);
        setActiveSession(null);
      }
      loadSessions();
    } catch (e: any) {
      alert(e.message);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Inventaire Physique</h1>
          <p className="text-muted-foreground">Vérifiez et ajustez les stocks réels.</p>
        </div>
        {!activeSessionId && (
          <Button onClick={() => setIsDialogOpen(true)} className="gap-2">
            <Play className="h-4 w-4" /> Démarrer un inventaire
          </Button>
        )}
      </div>

      {activeSessionId && activeSession && (
        <Card className="border-blue-200 shadow-md bg-blue-50/30">
          <CardHeader className="flex flex-row justify-between items-center pb-2 border-b">
            <div>
              <CardTitle className="text-blue-800">
                Session en cours : {activeSession.reference}
              </CardTitle>
              <div className="text-sm text-blue-600/80">Statut: {activeSession.status}</div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setIsCountDialogOpen(true)}>
                + Ajouter Comptage
              </Button>
              <Button
                variant="default"
                className="bg-blue-600 hover:bg-blue-700"
                onClick={handleValidate}
              >
                Valider l'inventaire
              </Button>
              <Button variant="destructive" onClick={() => handleCancel(activeSessionId)}>
                Annuler
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Produit</TableHead>
                  <TableHead className="text-right">Stock Attendu</TableHead>
                  <TableHead className="text-right">Stock Compté</TableHead>
                  <TableHead className="text-right">Différence</TableHead>
                  <TableHead>Raison</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {activeSession.counts?.map((c: any) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-medium">{c.product?.name}</TableCell>
                    <TableCell className="text-right">{c.expectedQuantity}</TableCell>
                    <TableCell className="text-right font-bold text-blue-700">
                      {c.countedQuantity}
                    </TableCell>
                    <TableCell
                      className={`text-right font-bold ${c.difference === 0 ? 'text-green-600' : 'text-red-600'}`}
                    >
                      {c.difference > 0 ? '+' : ''}
                      {c.difference}
                    </TableCell>
                    <TableCell>{c.reason || '-'}</TableCell>
                  </TableRow>
                ))}
                {(!activeSession.counts || activeSession.counts.length === 0) && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-4 text-muted-foreground">
                      Aucun produit compté pour le moment.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ClipboardList className="w-5 h-5" /> Historique des inventaires
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Référence</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Articles comptés</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sessions.map((s) => (
                <TableRow key={s.id}>
                  <TableCell>{format(new Date(s.createdAt), 'dd/MM/yyyy HH:mm')}</TableCell>
                  <TableCell className="font-medium">{s.reference}</TableCell>
                  <TableCell>
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                        s.status === 'COMPLETED'
                          ? 'bg-green-100 text-green-800'
                          : s.status === 'CANCELLED'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {s.status}
                    </span>
                  </TableCell>
                  <TableCell>{s._count?.counts || 0}</TableCell>
                  <TableCell>
                    {s.status !== 'COMPLETED' && s.status !== 'CANCELLED' && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setActiveSessionId(s.id);
                          loadActiveSession(s.id);
                        }}
                      >
                        Reprendre
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Dialog start session */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Démarrer un nouvel inventaire</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <p className="text-muted-foreground text-sm">
              Vous allez créer une nouvelle session d'inventaire. Cela bloquera la création d'autres
              sessions jusqu'à la validation ou l'annulation de celle-ci.
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Annuler
            </Button>
            <Button onClick={handleStartSession}>Démarrer</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog count item */}
      <Dialog open={isCountDialogOpen} onOpenChange={setIsCountDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Comptage Physique</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <label className="text-sm font-medium">Produit</label>
              <select
                className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
              >
                <option value="">Sélectionner un produit...</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} (SKU: {p.sku})
                  </option>
                ))}
              </select>
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-medium">Quantité Réelle Comptée</label>
              <Input
                type="number"
                min="0"
                value={countedQty}
                onChange={(e) => setCountedQty(Number(e.target.value))}
              />
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-medium">Raison (Obligatoire si écart)</label>
              <Input
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Ex: Cassé, Perdu, Vol, Erreur..."
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCountDialogOpen(false)}>
              Annuler
            </Button>
            <Button onClick={handleAddCount} disabled={!productId || countedQty === ''}>
              Enregistrer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
