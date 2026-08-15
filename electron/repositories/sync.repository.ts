import { Prisma } from '@prisma/client';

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
