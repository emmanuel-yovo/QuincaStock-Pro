import { z } from 'zod';
import { registerIpcRoute } from '../router';
import { customerService } from '../../services/customer.service';
import { customerPaymentRepository } from '../../repositories/customer-payment.repository';
import { authService } from '../../services/auth.service';

const createCustomerSchema = z.object({
  name: z.string().min(1),
  companyName: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email().optional().or(z.literal('')),
  address: z.string().optional(),
  city: z.string().optional(),
  country: z.string().optional(),
  taxNumber: z.string().optional(),
  notes: z.string().optional(),
  creditLimit: z.number().nonnegative().optional(),
});

const updateCustomerSchema = z.object({
  id: z.string().uuid(),
  data: createCustomerSchema.partial().extend({
    isActive: z.boolean().optional(),
  }),
});

const createPaymentSchema = z.object({
  customerId: z.string().uuid(),
  saleId: z.string().uuid().optional(),
  amount: z.number().positive(),
  paymentMethod: z.string(),
  reference: z.string().optional(),
});

export function registerCustomerRoutes() {
  // Client
  registerIpcRoute({
    channel: 'customer:list',
    handler: () => customerService.list(),
  });

  registerIpcRoute({
    channel: 'customer:get',
    schema: z.string().uuid(),
    handler: (id) => customerService.getById(id),
  });

  registerIpcRoute({
    channel: 'customer:create',
    schema: createCustomerSchema,
    handler: (data) => customerService.create(data),
    requirePermission: 'customer:write',
  });

  registerIpcRoute({
    channel: 'customer:update',
    schema: updateCustomerSchema,
    handler: ({ id, data }) => customerService.update(id, data),
    requirePermission: 'customer:write',
  });

  registerIpcRoute({
    channel: 'customer:disable',
    schema: z.string().uuid(),
    handler: (id) => customerService.disable(id),
    requirePermission: 'customer:disable',
  });

  registerIpcRoute({
    channel: 'customer:balance',
    schema: z.string().uuid(),
    handler: (id) => customerService.getBalance(id),
  });

  registerIpcRoute({
    channel: 'customer:history',
    schema: z.string().uuid(),
    handler: (id) => customerService.getHistory(id),
  });

  // Paiements clients
  registerIpcRoute({
    channel: 'customer-payment:create',
    schema: createPaymentSchema,
    handler: async (data) => {
      const user = authService.getCurrentUser();
      if (!user) throw new Error('Non authentifié');
      return customerPaymentRepository.createPayment({ ...data, userId: user.id });
    },
    requirePermission: 'customer-payment:create',
  });

  registerIpcRoute({
    channel: 'customer-payment:list',
    schema: z.string().uuid().optional(),
    handler: (customerId) => customerPaymentRepository.list(customerId),
  });

  // Rapport Créances (Receivables)
  registerIpcRoute({
    channel: 'receivables:report',
    handler: async () => {
      // Pour le rapport des créances, on récupère tous les clients avec leur balance
      const customers = await customerService.list();
      const receivables = [];
      let totalReceivables = 0;

      for (const customer of customers) {
        const balanceInfo = await customerService.getBalance(customer.id);
        if (balanceInfo.balance > 0) {
          receivables.push({
            customer,
            balance: balanceInfo.balance,
            totalSales: balanceInfo.totalSales,
            totalPayments: balanceInfo.totalPayments,
          });
          totalReceivables += balanceInfo.balance;
        }
      }

      // Trier par dette décroissante (Top débiteurs)
      receivables.sort((a, b) => b.balance - a.balance);

      return {
        totalReceivables,
        topDebtors: receivables.slice(0, 10),
        allReceivables: receivables,
      };
    },
    requirePermission: 'receivables:read',
  });
}
