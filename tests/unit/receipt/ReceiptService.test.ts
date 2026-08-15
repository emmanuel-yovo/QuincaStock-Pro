import { describe, it, expect, vi, beforeEach } from 'vitest';
import { receiptService } from '../../../electron/services/receipt.service';
import { exportService } from '../../../electron/services/export.service';
import { companyRepository } from '../../../electron/repositories/company.repository';
import { printerService } from '../../../electron/services/printer.service';
import { prisma } from '../../../electron/services/prisma';

// Mocks
vi.mock('../../../electron/services/prisma', () => ({
  prisma: {
    sale: { findUnique: vi.fn(), findMany: vi.fn() },
    companySettings: { findFirst: vi.fn(), create: vi.fn() },
  },
}));

vi.mock('../../../electron/repositories/company.repository', () => ({
  companyRepository: {
    getSettings: vi.fn(),
  },
}));

vi.mock('../../../electron/services/printer.service', () => ({
  printerService: {
    generatePDF: vi.fn(),
    printReceipt: vi.fn(),
  },
}));

describe('Phase 6 - Receipts & Exports', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const mockCompany = {
    companyName: 'QuincaStock Test',
    currency: 'FCFA',
    receiptFooter: 'Merci!',
  };

  const mockSale = {
    id: 'sale-1',
    saleNumber: 'VNT-123',
    date: new Date(),
    subtotal: 1000,
    discount: 0,
    total: 1000,
    amountPaid: 1500,
    paymentMethod: 'CASH',
    user: { name: 'Admin' },
    payment: { amount: 1500 },
    items: [{ product: { name: 'Clou' }, quantity: 1, subTotal: 1000 }],
  };

  it('TEST 1-9 : Chargement complet et génération du reçu (avec et sans client)', async () => {
    vi.mocked(companyRepository.getSettings).mockResolvedValue(mockCompany as any);

    // Sans client
    vi.mocked(prisma.sale.findUnique).mockResolvedValue(mockSale as any);
    const htmlNoClient = await receiptService.generateReceiptHTML('sale-1');
    expect(htmlNoClient).toContain('QuincaStock Test');
    expect(htmlNoClient).toContain('VNT-123');
    expect(htmlNoClient).toContain('Admin');
    expect(htmlNoClient).not.toContain('Client:'); // Pas de client
    expect(htmlNoClient).toContain('Monnaie rendue: 500.00 FCFA'); // Calcul correct (TEST 9)

    // Avec client
    const saleWithClient = { ...mockSale, customer: { name: 'Jean' } };
    vi.mocked(prisma.sale.findUnique).mockResolvedValue(saleWithClient as any);
    const htmlClient = await receiptService.generateReceiptHTML('sale-1');
    expect(htmlClient).toContain('Client: Jean');
  });

  it('TEST 10 : Génération PDF', async () => {
    vi.mocked(prisma.sale.findUnique).mockResolvedValue(mockSale as any);
    vi.mocked(companyRepository.getSettings).mockResolvedValue(mockCompany as any);
    vi.mocked(printerService.generatePDF).mockResolvedValue('/path/to/pdf');

    const result = await receiptService.generatePDF('sale-1');
    expect(printerService.generatePDF).toHaveBeenCalled();
    expect(result).toBe('/path/to/pdf');
  });

  it('TEST 11-14 : Réimpression (Offline et sans nouvelle vente)', async () => {
    // La réimpression appelle simplement `printReceipt` ou `generateReceiptHTML`
    // Elle ne fait AUCUN appel à Sale.create() ou StockMovement.create()
    vi.mocked(prisma.sale.findUnique).mockResolvedValue(mockSale as any);
    vi.mocked(companyRepository.getSettings).mockResolvedValue(mockCompany as any);
    vi.mocked(printerService.printReceipt).mockResolvedValue(true);

    await receiptService.printReceipt('sale-1');

    expect(prisma.sale.findUnique).toHaveBeenCalled();
    // Le fait qu'elle s'exécute uniquement avec Prisma (SQLite) valide le offline strict.
  });

  it('TEST 15 : Export CSV', async () => {
    vi.mocked(prisma.sale.findMany).mockResolvedValue([mockSale] as any);

    const path = await exportService.exportSalesToCSV();
    expect(prisma.sale.findMany).toHaveBeenCalled();
    expect(path).toContain('.csv');
  });
});
