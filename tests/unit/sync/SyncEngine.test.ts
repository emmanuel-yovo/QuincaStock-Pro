import { describe, it, expect, vi, beforeEach } from 'vitest';
import { SyncEngine } from '../../../electron/services/sync.engine';

// --- Mocks ---
const { mockPrisma, mockSupabaseClient } = vi.hoisted(() => {
  return {
    mockPrisma: {
      syncQueue: {
        deleteMany: vi.fn(),
        findMany: vi.fn(),
        update: vi.fn(),
      },
      settings: {
        findUnique: vi.fn(),
        upsert: vi.fn(),
      },
      $transaction: vi.fn(),
    },
    mockSupabaseClient: {
      from: vi.fn().mockReturnThis(),
      upsert: vi.fn(),
      select: vi.fn().mockReturnThis(),
      gt: vi.fn().mockReturnThis(),
      order: vi.fn().mockReturnThis(),
      range: vi.fn(),
    },
  };
});

vi.mock('../../../electron/services/prisma', () => ({
  prisma: mockPrisma,
}));

vi.mock('../../../electron/services/supabase.service', () => ({
  supabaseDataSource: {
    getClient: vi.fn(() => mockSupabaseClient),
  },
}));

vi.mock('../../../electron/services/connectivity.service', () => ({
  connectivityService: {
    get isOnline() {
      return true;
    },
    on: vi.fn(),
  },
}));

describe('SyncEngine', () => {
  let engine: SyncEngine;

  beforeEach(() => {
    vi.clearAllMocks();
    engine = new SyncEngine();
  });

  describe('Push', () => {
    it('devrait supprimer les entrées DONE vieilles de plus de 7 jours (Cleanup)', async () => {
      mockPrisma.syncQueue.findMany.mockResolvedValue([]);

      // on appelle push() via sync()
      await engine.sync();

      expect(mockPrisma.syncQueue.deleteMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({
            status: 'DONE',
            updatedAt: expect.any(Object),
          }),
        }),
      );
    });

    it('devrait faire un upsert idempotent pour un Produit (Master Data)', async () => {
      const mockItem = {
        id: 'queue-1',
        entity: 'Product',
        entityId: 'prod-1',
        operation: 'INSERT',
        payload: '{"id":"prod-1","name":"Test"}',
        retryCount: 0,
      };

      mockPrisma.syncQueue.findMany.mockResolvedValueOnce([mockItem]);
      mockSupabaseClient.upsert.mockResolvedValueOnce({ error: null });

      await engine.sync();

      expect(mockSupabaseClient.from).toHaveBeenCalledWith('products');
      expect(mockSupabaseClient.upsert).toHaveBeenCalledWith(
        { id: 'prod-1', name: 'Test' },
        { onConflict: 'id' },
      );

      // Vérifier que le statut passe à DONE
      expect(mockPrisma.syncQueue.update).toHaveBeenCalledWith({
        where: { id: 'queue-1' },
        data: { status: 'DONE', error: null },
      });
    });

    it("devrait incrémenter retryCount et appliquer un backoff en cas d'erreur réseau", async () => {
      const mockItem = {
        id: 'queue-2',
        entity: 'Product',
        entityId: 'prod-2',
        operation: 'INSERT',
        payload: '{"id":"prod-2"}',
        retryCount: 1,
      };

      mockPrisma.syncQueue.findMany.mockResolvedValueOnce([mockItem]);
      // Simuler une erreur
      mockSupabaseClient.upsert.mockResolvedValueOnce({ error: { message: 'Network timeout' } });

      await engine.sync();

      // On s'attend à un retryCount de 2, et un nextRetryAt calculé
      expect(mockPrisma.syncQueue.update).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { id: 'queue-2' },
          data: expect.objectContaining({
            status: 'RETRY',
            error: 'Network timeout',
            retryCount: 2,
            nextRetryAt: expect.any(Date),
          }),
        }),
      );
    });

    it('devrait bloquer les opérations suivantes pour la même entité si une opération échoue', async () => {
      const mockItem1 = {
        id: 'queue-3',
        entity: 'Product',
        entityId: 'prod-3',
        operation: 'INSERT',
        payload: '{"id":"prod-3"}',
        retryCount: 0,
      };
      const mockItem2 = {
        id: 'queue-4',
        entity: 'Product',
        entityId: 'prod-3',
        operation: 'UPDATE',
        payload: '{"id":"prod-3","name":"New"}',
        retryCount: 0,
      };

      mockPrisma.syncQueue.findMany.mockResolvedValueOnce([mockItem1, mockItem2]);

      // L'item 1 échoue
      mockSupabaseClient.upsert.mockResolvedValueOnce({ error: { message: 'Fail' } });

      await engine.sync();

      // Item 1 est marqué RETRY
      expect(mockPrisma.syncQueue.update).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { id: 'queue-3' },
          data: expect.objectContaining({ status: 'RETRY' }),
        }),
      );

      // Item 2 ne doit pas être traité du tout (pas d'appel à upsert ni d'update en DONE/RETRY)
      // Donc l'upsert n'est appelé qu'une seule fois
      expect(mockSupabaseClient.upsert).toHaveBeenCalledTimes(1);
    });
  });

  describe('Pull', () => {
    it('devrait paginer les résultats distants et appliquer un LWW Merge localement', async () => {
      mockPrisma.syncQueue.findMany.mockResolvedValueOnce([]); // push vide
      mockPrisma.settings.findUnique.mockResolvedValueOnce({ value: new Date(0).toISOString() });

      // Mock de la réponse Supabase pour le Pull (Page 1)
      const mockRemoteProduct = {
        id: 'prod-10',
        name: 'Cloud Prod',
        updatedAt: new Date().toISOString(),
      };
      mockSupabaseClient.range
        .mockResolvedValueOnce({ data: [mockRemoteProduct], error: null }) // products page 1
        .mockResolvedValueOnce({ data: [], error: null }) // products page 2 (vide)
        .mockResolvedValueOnce({ data: [], error: null }) // categories
        .mockResolvedValueOnce({ data: [], error: null }) // suppliers
        .mockResolvedValueOnce({ data: [], error: null }); // users

      // On lance un callback transaction factice pour exécuter l'intérieur de prisma.$transaction
      mockPrisma.$transaction.mockImplementation(async (cb) => {
        const mockTx = {
          product: { findUnique: vi.fn().mockResolvedValue(null), create: vi.fn() },
          category: { findUnique: vi.fn().mockResolvedValue(null), create: vi.fn() },
        };
        await cb(mockTx);
        // On vérifie que la création a eu lieu
        expect(mockTx.product.create).toHaveBeenCalled();
      });

      await engine.sync();

      // settings mis à jour
      expect(mockPrisma.settings.upsert).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { key: 'LAST_PULL_SYNC' },
        }),
      );
    });
  });
});
