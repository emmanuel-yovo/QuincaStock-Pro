import { prisma } from './prisma';
import fs from 'fs';
import path from 'path';
import { app } from 'electron';
import { pathService } from './path.service';

export const exportService = {
  async exportSalesToCSV(filters?: any) {
    const where: any = {};
    if (filters?.startDate || filters?.endDate) {
      where.date = {};
      if (filters.startDate) where.date.gte = new Date(filters.startDate);
      if (filters.endDate) where.date.lte = new Date(filters.endDate);
    }
    if (filters?.userId) where.userId = filters.userId;
    if (filters?.customerId) where.customerId = filters.customerId;
    if (filters?.paymentMethod) where.paymentMethod = filters.paymentMethod;
    if (filters?.status) where.status = filters.status;

    const sales = await prisma.sale.findMany({
      where,
      include: {
        user: true,
        customer: true,
        payment: true,
      },
      orderBy: { date: 'desc' },
    });

    // Construire le CSV
    const separator = ';';
    const header = [
      'Numéro de Vente',
      'Date',
      'Client',
      'Caissier',
      'Sous-total',
      'Remise',
      'Total',
      'Paiement',
      'Mode',
      'Statut',
    ].join(separator);

    const rows = sales.map((s) => {
      return [
        s.saleNumber,
        new Date(s.date).toLocaleString().replace(/,/g, ''),
        s.customer?.name || 'Client de passage',
        s.user.name,
        s.subtotal,
        s.discount,
        s.total,
        s.amountPaid,
        s.paymentMethod,
        s.status,
      ].join(separator);
    });

    const csvContent = [header, ...rows].join('\n');

    // Sauvegarder dans Downloads par défaut
    const downloadsPath = pathService.getDownloadsPath();
    const fileName = `export_ventes_${Date.now()}.csv`;
    const filePath = path.join(downloadsPath, fileName);

    fs.writeFileSync(filePath, csvContent, 'utf-8');

    return filePath;
  },
};
