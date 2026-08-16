import { prisma } from './prisma';
import { companyRepository } from '../repositories/company.repository';
import { printerService } from './printer.service';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { pathService } from './path.service';
import { app } from 'electron';

export const receiptService = {
  /**
   * Génère le HTML brut du reçu pour prévisualisation ou impression
   */
  async generateReceiptHTML(saleId: string): Promise<string> {
    const sale = await prisma.sale.findUnique({
      where: { id: saleId },
      include: {
        items: {
          include: { product: true },
        },
        user: true,
        customer: true,
        payment: true,
      },
    });

    if (!sale) throw new Error('Vente introuvable');
    if (!sale.payment) throw new Error('Paiement introuvable pour cette vente');

    const company = await companyRepository.getSettings();

    // Construction du HTML stylisé
    const html = `
      <div style="font-family: monospace; font-size: 14px; width: 100%; max-width: 300px; margin: 0 auto; text-align: center;">
        ${company.logo ? `<img src="${company.logo}" style="max-width: 100px; margin-bottom: 10px;" />` : ''}
        <h2 style="margin: 0; font-size: 18px;">${company.companyName}</h2>
        ${company.address ? `<p style="margin: 2px 0;">${company.address}</p>` : ''}
        ${company.city || company.country ? `<p style="margin: 2px 0;">${[company.city, company.country].filter(Boolean).join(', ')}</p>` : ''}
        ${company.phone ? `<p style="margin: 2px 0;">Tél: ${company.phone}</p>` : ''}
        ${company.taxNumber ? `<p style="margin: 2px 0;">NIF: ${company.taxNumber}</p>` : ''}
        
        <hr style="border-top: 1px dashed #000; margin: 10px 0;" />
        
        <p style="margin: 2px 0; font-weight: bold;">Reçu: ${sale.saleNumber}</p>
        <p style="margin: 2px 0;">Date: ${new Date(sale.date).toLocaleString()}</p>
        <p style="margin: 2px 0;">Caissier: ${sale.user.name}</p>
        ${sale.customer ? `<p style="margin: 2px 0;">Client: ${sale.customer.name}</p>` : ''}
        
        <hr style="border-top: 1px dashed #000; margin: 10px 0;" />
        
        <table style="width: 100%; text-align: left; font-size: 13px; border-collapse: collapse;">
          <thead>
            <tr style="border-bottom: 1px solid #000;">
              <th>Article</th>
              <th style="text-align: center;">Qté</th>
              <th style="text-align: right;">Total</th>
            </tr>
          </thead>
          <tbody>
            ${sale.items
              .map(
                (item) => `
              <tr>
                <td style="padding: 4px 0;">${item.product.name}</td>
                <td style="text-align: center; padding: 4px 0;">${item.quantity}</td>
                <td style="text-align: right; padding: 4px 0;">${item.subTotal.toFixed(2)}</td>
              </tr>
            `,
              )
              .join('')}
          </tbody>
        </table>
        
        <hr style="border-top: 1px dashed #000; margin: 10px 0;" />
        
        <div style="text-align: right; font-size: 14px;">
          <p style="margin: 2px 0;">Sous-total: ${sale.subtotal.toFixed(2)} ${company.currency}</p>
          ${sale.discount > 0 ? `<p style="margin: 2px 0;">Remise: -${sale.discount.toFixed(2)} ${company.currency}</p>` : ''}
          <h3 style="margin: 5px 0; font-size: 16px;">TOTAL: ${sale.total.toFixed(2)} ${company.currency}</h3>
        </div>
        
        <hr style="border-top: 1px dashed #000; margin: 10px 0;" />
        
        <div style="text-align: left; font-size: 13px;">
          <p style="margin: 2px 0;">Paiement: ${sale.paymentMethod}</p>
          <p style="margin: 2px 0;">Montant reçu: ${sale.amountPaid.toFixed(2)} ${company.currency}</p>
          <p style="margin: 2px 0; font-weight: bold;">Monnaie rendue: ${Math.max(0, sale.amountPaid - sale.total).toFixed(2)} ${company.currency}</p>
        </div>
        
        <hr style="border-top: 1px dashed #000; margin: 10px 0;" />
        
        <p style="margin: 15px 0 5px 0; font-style: italic;">${company.receiptFooter || 'Merci de votre visite !'}</p>
      </div>
    `;

    return html;
  },

  async printReceipt(saleId: string, deviceName?: string) {
    const html = await this.generateReceiptHTML(saleId);
    return printerService.printReceipt({ htmlContent: html, deviceName, pageSize: '80mm' });
  },

  async generatePDF(saleId: string) {
    const sale = await prisma.sale.findUnique({ where: { id: saleId } });
    if (!sale) throw new Error('Vente introuvable');
    
    const html = await this.generateReceiptHTML(saleId);

    const downloadsPath = pathService.getDownloadsPath();
    const fileName = `ticket_caisse_${sale.saleNumber}.pdf`;
    const filePath = path.join(downloadsPath, fileName);

    return printerService.generatePDF({ htmlContent: html, pageSize: 'A4' }, filePath);
  },
};
