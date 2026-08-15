import { useState, useEffect } from 'react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Save } from 'lucide-react';

export function CompanySettingsPage() {
  const [settings, setSettings] = useState<any>({
    companyName: '',
    address: '',
    city: '',
    country: '',
    phone: '',
    email: '',
    taxNumber: '',
    currency: 'FCFA',
    receiptHeader: '',
    receiptFooter: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      setLoading(true);
      const data = await (window as any).electron.company.getSettings();
      if (data) {
        setSettings(data);
      }
    } catch (e: any) {
      alert(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setSettings({ ...settings, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      await (window as any).electron.company.updateSettings(settings);
      alert('Paramètres enregistrés avec succès');
    } catch (e: any) {
      alert(e.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-8">Chargement...</div>;

  return (
    <div className="flex flex-col h-full gap-6 p-8 overflow-y-auto">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Paramètres de l'Entreprise</h1>
        <Button onClick={handleSave} disabled={saving} className="gap-2">
          <Save className="w-4 h-4" /> {saving ? 'Enregistrement...' : 'Enregistrer'}
        </Button>
      </div>

      <div className="bg-white p-6 rounded-xl border shadow-sm space-y-6 max-w-3xl">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Nom de l'entreprise *</label>
            <Input
              name="companyName"
              value={settings.companyName || ''}
              onChange={handleChange}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Numéro d'Identification Fiscale (NIF)</label>
            <Input name="taxNumber" value={settings.taxNumber || ''} onChange={handleChange} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Téléphone</label>
            <Input name="phone" value={settings.phone || ''} onChange={handleChange} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Email</label>
            <Input type="email" name="email" value={settings.email || ''} onChange={handleChange} />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Adresse</label>
          <Input name="address" value={settings.address || ''} onChange={handleChange} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Ville</label>
            <Input name="city" value={settings.city || ''} onChange={handleChange} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Pays</label>
            <Input name="country" value={settings.country || ''} onChange={handleChange} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Devise</label>
            <Input name="currency" value={settings.currency || ''} onChange={handleChange} />
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t">
          <h2 className="text-lg font-semibold">Paramètres des Reçus</h2>
          <div className="space-y-2">
            <label className="text-sm font-medium">Message d'En-tête (Optionnel)</label>
            <Input
              name="receiptHeader"
              value={settings.receiptHeader || ''}
              onChange={handleChange}
              placeholder="Bienvenue chez nous"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Message de Pied de page</label>
            <Input
              name="receiptFooter"
              value={settings.receiptFooter || ''}
              onChange={handleChange}
              placeholder="Merci de votre visite ! Les articles ne sont ni repris ni échangés."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
