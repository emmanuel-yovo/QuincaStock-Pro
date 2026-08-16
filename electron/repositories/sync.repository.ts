import { Prisma } from '../services/prisma';

export function enqueueSyncAction(
  tx: Prisma.TransactionClient,
  entity: string,
  entityId: string,
  operation: 'INSERT' | 'UPDATE' | 'DELETE',
  payload: any,
) {
  return tx.syncQueue.create({
    data: {
      entity,
      entityId,
      operation,
      payload: JSON.stringify(payload),
    },
  });
}
