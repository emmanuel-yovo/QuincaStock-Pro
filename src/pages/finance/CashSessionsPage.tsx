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
import { Banknote, Lock, LockOpen } from 'lucide-react';

export function CashSessionsPage() {
  const [sessions, setSessions] = useState<any[]>([]);
  const [isOpenDialog, setIsOpenDialog] = useState(false);
  const [isCloseDialog, setIsCloseDialog] = useState(false);

  const [openingBalance, setOpeningBalance] = useState<number | ''>('');
  const [actualBalance, setActualBalance] = useState<number | ''>('');
  const [notes, setNotes] = useState('');

  const [activeSummary, setActiveSummary] = useState<any>(null);

  useEffect(() => {
    loadSessions();
  }, []);

  const loadSessions = async () => {
    try {
      const data = await window.electron.cashSession.list();
      setSessions(data);
    } catch (e) {
      console.error(e);
    }
  };

  const handleOpenCash = async () => {
    if (openingBalance === '') return;
    try {
      await window.electron.cashSession.open({ openingBalance: Number(openingBalance) });
      setIsOpenDialog(false);
      setOpeningBalance('');
      loadSessions();
    } catch (e: any) {
      alert(e.message);
    }
  };

  const openCloseDialog = async (sessionId: string) => {
    try {
      const summary = await window.electron.cashSession.summary(sessionId);
      setActiveSummary(summary);
      setIsCloseDialog(true);
    } catch (e: any) {
      alert(e.message);
    }
  };

  const handleCloseCash = async () => {
    if (!activeSummary || actualBalance === '') return;
    try {
      await window.electron.cashSession.close({
        sessionId: activeSummary.session.id,
        actualBalance: Number(actualBalance),
        notes,
      });
      setIsCloseDialog(false);
      setActualBalance('');
      setNotes('');
      setActiveSummary(null);
      loadSessions();
    } catch (e: any) {
      alert(e.message);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Clôtures de Caisse</h1>
          <p className="text-muted-foreground">Ouvrez, suivez et clôturez votre caisse.</p>
        </div>
        <Button
          onClick={() => setIsOpenDialog(true)}
          className="gap-2 bg-green-600 hover:bg-green-700"
        >
          <LockOpen className="h-4 w-4" /> Ouvrir une caisse
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Banknote className="w-5 h-5" /> Historique des Sessions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Référence</TableHead>
                <TableHead>Ouverture</TableHead>
                <TableHead>Fermeture</TableHead>
                <TableHead>Solde Initial</TableHead>
                <TableHead>Solde Attendu</TableHead>
                <TableHead>Solde Réel</TableHead>
                <TableHead>Écart</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sessions.map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="font-mono text-xs">{s.reference}</TableCell>
                  <TableCell>{format(new Date(s.openedAt), 'dd/MM/yyyy HH:mm')}</TableCell>
                  <TableCell>
                    {s.closedAt ? format(new Date(s.closedAt), 'dd/MM/yyyy HH:mm') : '-'}
                  </TableCell>
                  <TableCell>{s.openingBalance} F</TableCell>
                  <TableCell>
                    {s.expectedBalance !== null ? s.expectedBalance + ' F' : '-'}
                  </TableCell>
                  <TableCell>{s.actualBalance !== null ? s.actualBalance + ' F' : '-'}</TableCell>
                  <TableCell
                    className={`font-bold ${s.difference < 0 ? 'text-red-600' : s.difference > 0 ? 'text-green-600' : ''}`}
                  >
                    {s.difference !== null ? s.difference + ' F' : '-'}
                  </TableCell>
                  <TableCell>
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                        s.status === 'OPEN'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {s.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    {s.status === 'OPEN' && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-red-200 text-red-600 hover:bg-red-50"
                        onClick={() => openCloseDialog(s.id)}
                      >
                        <Lock className="w-4 h-4 mr-1" /> Clôturer
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Dialog Open Cash */}
      <Dialog open={isOpenDialog} onOpenChange={setIsOpenDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Ouverture de caisse</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <label className="text-sm font-medium">Solde de départ (Fond de caisse)</label>
              <Input
                type="number"
                min="0"
                value={openingBalance}
                onChange={(e) => setOpeningBalance(Number(e.target.value))}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsOpenDialog(false)}>
              Annuler
            </Button>
            <Button onClick={handleOpenCash} disabled={openingBalance === ''}>
              Valider
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog Close Cash */}
      <Dialog open={isCloseDialog} onOpenChange={setIsCloseDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Clôture de caisse</DialogTitle>
          </DialogHeader>
          {activeSummary && (
            <div className="grid gap-4 py-4">
              <div className="p-4 bg-slate-50 rounded-lg border space-y-2">
                <div className="flex justify-between">
                  <span>Solde initial :</span>
                  <span className="font-medium">{activeSummary.session.openingBalance} F</span>
                </div>
                <div className="flex justify-between text-green-600">
                  <span>Entrées (+) :</span>
                  <span className="font-medium">+{activeSummary.totalIn} F</span>
                </div>
                <div className="flex justify-between text-red-600 border-b pb-2">
                  <span>Sorties (-) :</span>
                  <span className="font-medium">-{activeSummary.totalOut} F</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2">
                  <span>Solde Attendu :</span>
                  <span>{activeSummary.expectedBalance} F</span>
                </div>
              </div>

              <div className="grid gap-2 mt-4">
                <label className="text-sm font-medium">Solde Réel Compté (Espèces)</label>
                <Input
                  type="number"
                  min="0"
                  value={actualBalance}
                  onChange={(e) => setActualBalance(Number(e.target.value))}
                  className="text-lg font-bold"
                />
              </div>

              {actualBalance !== '' && Number(actualBalance) !== activeSummary.expectedBalance && (
                <div className="grid gap-2">
                  <label className="text-sm font-medium text-red-600">
                    Raison de l'écart (Obligatoire)
                  </label>
                  <Input
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ex: Rendu monnaie erroné, perte, etc."
                  />
                </div>
              )}
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCloseDialog(false)}>
              Annuler
            </Button>
            <Button
              onClick={handleCloseCash}
              disabled={
                actualBalance === '' ||
                (Number(actualBalance) !== activeSummary?.expectedBalance && notes.trim() === '')
              }
            >
              Clôturer définitivement
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
