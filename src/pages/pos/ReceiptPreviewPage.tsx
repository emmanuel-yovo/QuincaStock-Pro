import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Printer, FileDown, ArrowLeft } from 'lucide-react';

export function ReceiptPreviewPage() {
  const { saleId } = useParams<{ saleId: string }>();
  const navigate = useNavigate();
  const [htmlContent, setHtmlContent] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [printing, setPrinting] = useState(false);

  useEffect(() => {
    if (saleId) {
      loadReceipt(saleId);
    }
  }, [saleId]);

  const loadReceipt = async (id: string) => {
    try {
      setLoading(true);
      const html = await (window as any).electron.receipt.preview(id);
      setHtmlContent(html);
    } catch (e: any) {
      alert(e.message);
      navigate('/pos/history');
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = async () => {
    try {
      setPrinting(true);
      await (window as any).electron.receipt.print(saleId);
    } catch (e: any) {
      alert(e.message);
    } finally {
      setPrinting(false);
    }
  };

  const handlePdf = async () => {
    try {
      setPrinting(true);
      const path = await (window as any).electron.receipt.pdf(saleId);
      alert(`PDF généré avec succès dans : ${path}`);
    } catch (e: any) {
      alert(e.message);
    } finally {
      setPrinting(false);
    }
  };

  if (loading) return <div className="p-8">Génération du reçu...</div>;

  return (
    <div className="flex flex-col h-full gap-6 items-center overflow-y-auto pb-8">
      <div className="w-full max-w-2xl flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border mt-4">
        <Button variant="ghost" onClick={() => navigate(-1)} className="gap-2">
          <ArrowLeft className="w-4 h-4" /> Retour
        </Button>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={handlePdf}
            disabled={printing}
            className="gap-2 text-blue-600 border-blue-200 hover:bg-blue-50"
          >
            <FileDown className="w-4 h-4" /> PDF
          </Button>
          <Button onClick={handlePrint} disabled={printing} className="gap-2">
            <Printer className="w-4 h-4" /> {printing ? 'En cours...' : 'Imprimer'}
          </Button>
        </div>
      </div>

      <div className="bg-white p-8 rounded-xl shadow-lg border w-full max-w-sm flex justify-center min-h-[500px]">
        {/* Render HTML content safely since it comes from our trusted main process */}
        <div dangerouslySetInnerHTML={{ __html: htmlContent }} className="w-full" />
      </div>
    </div>
  );
}
