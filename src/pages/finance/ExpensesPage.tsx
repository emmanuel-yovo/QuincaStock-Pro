import { useState, useEffect } from 'react';
import { Plus, Trash2, Ban } from 'lucide-react';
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../../components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';

export function ExpensesPage() {
  const [expenses, setExpenses] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [isExpenseDialogOpen, setIsExpenseDialogOpen] = useState(false);
  const [isCategoryDialogOpen, setIsCategoryDialogOpen] = useState(false);

  // Forms
  const [catName, setCatName] = useState('');
  const [expenseData, setExpenseData] = useState({
    categoryId: '',
    amount: 0,
    description: '',
    paymentMethod: 'CASH',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const exp = await window.electron.expense.list();
      setExpenses(exp);
      const cat = await window.electron.expenseCategory.list();
      setCategories(cat);
    } catch (e) {
      console.error(e);
    }
  };

  const handleCreateCategory = async () => {
    try {
      await window.electron.expenseCategory.create({ name: catName });
      setIsCategoryDialogOpen(false);
      setCatName('');
      loadData();
    } catch (e: any) {
      alert(e.message || 'Erreur lors de la création de la catégorie');
    }
  };

  const handleCreateExpense = async () => {
    try {
      await window.electron.expense.create(expenseData);
      setIsExpenseDialogOpen(false);
      setExpenseData({ categoryId: '', amount: 0, description: '', paymentMethod: 'CASH' });
      loadData();
    } catch (e: any) {
      alert(e.message || 'Erreur lors de la création de la dépense');
    }
  };

  const handleCancelExpense = async (id: string) => {
    if (
      !confirm(
        'Êtes-vous sûr de vouloir annuler cette dépense ? Cela va générer une écriture de remboursement en caisse.',
      )
    )
      return;
    try {
      await window.electron.expense.cancel(id);
      loadData();
    } catch (e: any) {
      alert(e.message || "Erreur lors de l'annulation");
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dépenses</h1>
          <p className="text-muted-foreground">
            Gérez vos catégories et vos dépenses opérationnelles.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setIsCategoryDialogOpen(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            Catégorie
          </Button>
          <Button onClick={() => setIsExpenseDialogOpen(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            Nouvelle Dépense
          </Button>
        </div>
      </div>

      <Tabs defaultValue="expenses" className="w-full">
        <TabsList>
          <TabsTrigger value="expenses">Dépenses</TabsTrigger>
          <TabsTrigger value="categories">Catégories</TabsTrigger>
        </TabsList>

        <TabsContent value="expenses">
          <Card>
            <CardHeader>
              <CardTitle>Historique des Dépenses</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Numéro</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Catégorie</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Méthode</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead className="text-right">Montant</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {expenses.map((e) => (
                    <TableRow key={e.id}>
                      <TableCell className="font-medium">{e.expenseNumber}</TableCell>
                      <TableCell>{new Date(e.date).toLocaleDateString()}</TableCell>
                      <TableCell>{e.category?.name}</TableCell>
                      <TableCell>{e.description || '-'}</TableCell>
                      <TableCell>{e.paymentMethod}</TableCell>
                      <TableCell>
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${e.status === 'PAID' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
                        >
                          {e.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-right font-bold">
                        {e.amount.toLocaleString()} FCFA
                      </TableCell>
                      <TableCell className="text-right">
                        {e.status !== 'CANCELLED' && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleCancelExpense(e.id)}
                            title="Annuler la dépense"
                          >
                            <Ban className="h-4 w-4 text-destructive" />
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                  {expenses.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={8} className="text-center py-4 text-muted-foreground">
                        Aucune dépense enregistrée.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categories">
          <Card>
            <CardHeader>
              <CardTitle>Catégories de dépenses</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nom</TableHead>
                    <TableHead>Statut</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {categories.map((c) => (
                    <TableRow key={c.id}>
                      <TableCell className="font-medium">{c.name}</TableCell>
                      <TableCell>
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${c.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
                        >
                          {c.isActive ? 'Actif' : 'Inactif'}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Dialog Catégorie */}
      <Dialog open={isCategoryDialogOpen} onOpenChange={setIsCategoryDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Nouvelle Catégorie</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Nom</Label>
              <Input
                className="col-span-3"
                value={catName}
                onChange={(e) => setCatName(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCategoryDialogOpen(false)}>
              Annuler
            </Button>
            <Button onClick={handleCreateCategory} disabled={!catName}>
              Créer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog Dépense */}
      <Dialog open={isExpenseDialogOpen} onOpenChange={setIsExpenseDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Nouvelle Dépense</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Catégorie</Label>
              <select
                className="col-span-3 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                value={expenseData.categoryId}
                onChange={(e) => setExpenseData({ ...expenseData, categoryId: e.target.value })}
              >
                <option value="">Sélectionner...</option>
                {categories
                  .filter((c) => c.isActive)
                  .map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
              </select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Montant</Label>
              <Input
                type="number"
                min="0"
                className="col-span-3"
                value={expenseData.amount}
                onChange={(e) => setExpenseData({ ...expenseData, amount: Number(e.target.value) })}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Méthode</Label>
              <select
                className="col-span-3 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                value={expenseData.paymentMethod}
                onChange={(e) => setExpenseData({ ...expenseData, paymentMethod: e.target.value })}
              >
                <option value="CASH">Espèces (CASH)</option>
                <option value="MOBILE_MONEY">Mobile Money</option>
                <option value="BANK_TRANSFER">Virement Bancaire</option>
              </select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Description</Label>
              <Input
                className="col-span-3"
                value={expenseData.description}
                onChange={(e) => setExpenseData({ ...expenseData, description: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsExpenseDialogOpen(false)}>
              Annuler
            </Button>
            <Button
              onClick={handleCreateExpense}
              disabled={!expenseData.categoryId || expenseData.amount <= 0}
            >
              Enregistrer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
