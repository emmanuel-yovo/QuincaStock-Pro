import { z } from 'zod';
import { registerIpcRoute } from '../router';
import { financeService } from '../../services/finance.service';

const dateRangeSchema = z.object({
  startDate: z.string().transform((str) => new Date(str)),
  endDate: z.string().transform((str) => new Date(str)),
});

export function registerFinanceRoutes() {
  registerIpcRoute({
    channel: 'finance:dashboard',
    schema: dateRangeSchema,
    handler: ({ startDate, endDate }) => financeService.getDashboardMetrics(startDate, endDate),
    requirePermission: 'finance:read',
  });

  registerIpcRoute({
    channel: 'finance:cash-report',
    schema: z.string().transform((str) => new Date(str)),
    handler: (date) => financeService.getCashReport(date),
    requirePermission: 'finance:read',
  });
}
