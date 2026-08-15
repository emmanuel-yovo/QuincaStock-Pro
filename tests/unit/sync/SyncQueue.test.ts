import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { enqueueSyncAction } from '../../../electron/repositories/sync.repository';

// Mock du transaction client
const mockTx = {
  syncQueue: {
    create: vi.fn(),
  },
};

describe('SyncQueue Helper (enqueueSyncAction)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('devrait créer une entrée de synchronisation avec les bons paramètres', async () => {
    const payload = { id: 'prod-1', name: 'Marteau' };

    await enqueueSyncAction(mockTx as any, 'Product', 'prod-1', 'INSERT', payload);

    expect(mockTx.syncQueue.create).toHaveBeenCalledWith({
      data: {
        entity: 'Product',
        entityId: 'prod-1',
        operation: 'INSERT',
        payload: JSON.stringify(payload),
      },
    });
  });

  it('devrait correctement stringifier un payload complexe', async () => {
    const payload = { id: 'prod-2', price: 10.5, active: true, nested: { prop: 'value' } };

    await enqueueSyncAction(mockTx as any, 'Product', 'prod-2', 'UPDATE', payload);

    expect(mockTx.syncQueue.create).toHaveBeenCalledWith({
      data: {
        entity: 'Product',
        entityId: 'prod-2',
        operation: 'UPDATE',
        payload: JSON.stringify(payload),
      },
    });
  });
});
