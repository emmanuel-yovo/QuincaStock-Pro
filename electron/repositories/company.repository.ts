import { prisma } from '../services/prisma';
import { enqueueSyncAction } from './sync.repository';

export interface UpdateCompanyInput {
  companyName: string;
  logo?: string;
  address?: string;
  city?: string;
  country?: string;
  phone?: string;
  email?: string;
  taxNumber?: string;
  currency?: string;
  receiptFooter?: string;
  receiptHeader?: string;
}

export const companyRepository = {
  async getSettings() {
    let settings = await prisma.companySettings.findFirst();

    if (!settings) {
      settings = await prisma.companySettings.create({
        data: {
          companyName: 'QuincaStock Pro',
          currency: 'FCFA',
        },
      });
      // We don't necessarily need to sync the initial default creation immediately
      // but if we do, it's better to do it through a transaction
    }

    return settings;
  },

  async updateSettings(input: UpdateCompanyInput) {
    return prisma.$transaction(async (tx) => {
      let settings = await tx.companySettings.findFirst();
      let updated;

      if (!settings) {
        updated = await tx.companySettings.create({ data: input });
        await enqueueSyncAction(tx as any, 'CompanySettings', updated.id, 'INSERT', updated);
      } else {
        updated = await tx.companySettings.update({
          where: { id: settings.id },
          data: input,
        });
        await enqueueSyncAction(tx as any, 'CompanySettings', updated.id, 'UPDATE', updated);
      }

      return updated;
    });
  },
};
