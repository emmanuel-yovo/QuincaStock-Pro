import { prisma } from './prisma';
import { supabaseDataSource } from './supabase.service';
import { connectivityService } from './connectivity.service';

export class SyncEngine {
  private isPushing = false;
  private isPulling = false;
  private MAX_RETRIES = 5;

  constructor() {
    connectivityService.on('online', () => {
      console.log('Connexion restaurée : Déclenchement de la synchronisation...');
      this.sync();
    });
  }

  async sync() {
    if (!connectivityService.isOnline) return;

    if (!this.isPushing) {
      await this.push();
    }
    if (!this.isPulling) {
      await this.pull();
    }
  }

  /**
   * Nettoie les opérations DONE plus vieilles que 7 jours.
   */
  private async cleanupQueue() {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    await prisma.syncQueue.deleteMany({
      where: {
        status: 'DONE',
        updatedAt: {
          lt: sevenDaysAgo,
        },
      },
    });
  }

  /**
   * Calcule le prochain essai en fonction du backoff
   */
  private calculateNextRetry(retryCount: number): Date {
    const now = new Date();
    // 1st: 5s, 2nd: 15s, 3rd: 30s, 4th: 60s, 5th: 120s
    let delaySecs = 5;
    if (retryCount === 1) delaySecs = 15;
    else if (retryCount === 2) delaySecs = 30;
    else if (retryCount === 3) delaySecs = 60;
    else if (retryCount >= 4) delaySecs = 120;

    return new Date(now.getTime() + delaySecs * 1000);
  }

  /**
   * Pousse la SyncQueue locale vers Supabase
   */
  private async push() {
    this.isPushing = true;
    try {
      await this.cleanupQueue();

      const now = new Date();
      const pendingItems = await prisma.syncQueue.findMany({
        where: {
          status: { in: ['PENDING', 'RETRY'] },
          OR: [{ nextRetryAt: null }, { nextRetryAt: { lte: now } }],
        },
        orderBy: { createdAt: 'asc' },
        take: 50, // Batch size
      });

      // Group processing by entityId to ensure strict ordering per entity
      const blockedEntityIds = new Set<string>();

      for (const item of pendingItems) {
        if (blockedEntityIds.has(item.entityId)) {
          continue; // Skip this item if a previous operation for the same entity failed
        }

        try {
          // Marquer comme PROCESSING
          await prisma.syncQueue.update({
            where: { id: item.id },
            data: { status: 'PROCESSING', lastAttemptAt: new Date() },
          });

          const payload = JSON.parse(item.payload);
          const client = supabaseDataSource.getClient();

          const tableName = item.entity.toLowerCase() + 's'; // simple pluralization
          // Special cases if plural is irregular
          const finalTableName = item.entity === 'Category' ? 'categories' : tableName;

          const masterDataEntities = [
            'User',
            'Role',
            'Permission',
            'RolePermission',
            'Category',
            'Product',
            'Supplier',
            'Customer',
          ];
          const isMasterData = masterDataEntities.includes(item.entity);

          if (isMasterData) {
            // Master Data -> UPSERT IDEMPOTENT
            if (
              item.operation === 'INSERT' ||
              item.operation === 'UPDATE' ||
              item.operation === 'DELETE'
            ) {
              // Note: payload must contain the `id`
              const { error } = await client
                .from(finalTableName)
                .upsert(payload, { onConflict: 'id' });
              if (error) throw new Error(error.message);
            }
          } else {
            // Transactional (Append-Only) -> INSERT IDEMPOTENT (Assuming uuid is in payload)
            if (item.operation === 'INSERT') {
              const { error } = await client
                .from(finalTableName)
                .upsert(payload, { onConflict: 'id' });
              if (error) throw new Error(error.message);
            } else {
              // Transactions shouldn't typically be updated or deleted.
              // To respect Append-Only and avoid RLS errors, we explicitly throw an error and log it.
              const errorMessage = `Modification interdite : Donnée Append-Only (${item.operation} sur ${item.entity} id=${item.entityId})`;
              console.error(`[SECURITY] ${errorMessage}`);
              
              // On tente de récupérer le userId et companyId depuis le payload
              const userId = payload.userId || (payload as any).cashierId || null;
              const companyId = payload.companyId || null;
              
              if (userId) {
                await prisma.auditLog.create({
                  data: {
                    userId: userId,
                    companyId: companyId,
                    action: 'SECURITY_VIOLATION_APPEND_ONLY',
                    entity: item.entity,
                    entityId: item.entityId,
                    details: errorMessage,
                  }
                });
              }
              
              throw new Error(errorMessage);
            }
          }

          // Marquer comme DONE
          await prisma.syncQueue.update({
            where: { id: item.id },
            data: { status: 'DONE', error: null },
          });
        } catch (error: any) {
          console.error(`Erreur Push [${item.entity}]`, error);
          blockedEntityIds.add(item.entityId); // Block subsequent ops for this entity in this batch

          const nextRetry = this.calculateNextRetry(item.retryCount);

          await prisma.syncQueue.update({
            where: { id: item.id },
            data: {
              status: item.retryCount >= this.MAX_RETRIES ? 'FAILED' : 'RETRY',
              error: error.message || 'Unknown error',
              retryCount: item.retryCount + 1,
              nextRetryAt: nextRetry,
            },
          });
        }
      }

      // Si le batch était plein (sans compter les bloqués), on pourrait relancer,
      // mais pour éviter une boucle serrée, on va laisser le prochain setInterval s'en charger ou relancer conditionnellement
      // Pour l'instant on fait simple.
    } catch (e) {
      console.error('Erreur critique dans SyncEngine Push', e);
    } finally {
      this.isPushing = false;
    }
  }

  /**
   * Récupère les modifications distantes depuis la dernière synchro (Paginé)
   */
  private async pull() {
    this.isPulling = true;
    try {
      const setting = await prisma.settings.findUnique({ where: { key: 'LAST_PULL_SYNC' } });
      const lastPull = setting?.value
        ? new Date(setting.value).toISOString()
        : new Date(0).toISOString();
      const pullTimestamp = new Date().toISOString();

      const client = supabaseDataSource.getClient();
      const PAGE_SIZE = 1000;

      const entitiesToPull = ['Role', 'Permission', 'RolePermission', 'Product', 'Category', 'Supplier', 'User']; // Synchronisation critique du RBAC et Master Data

      for (const table of entitiesToPull) {
        let hasMore = true;
        let offset = 0;

        while (hasMore) {
          const { data, error } = await client
            .from(table)
            .select('*')
            .gt('updatedAt', lastPull)
            .order('updatedAt', { ascending: true })
            .range(offset, offset + PAGE_SIZE - 1);

          if (error) {
            console.error(`Erreur Pull pagination ${table}`, error);
            hasMore = false;
            break;
          }

          if (!data || data.length === 0) {
            hasMore = false;
            break;
          }

          // LWW Merge Local Data
          await prisma.$transaction(async (tx: any) => {
            for (const remoteRow of data) {
              // Dynamically map tables to Prisma models. This is naive for demo purposes.
              const modelName =
                table === 'categories'
                  ? 'category'
                  : table.endsWith('s')
                    ? table.slice(0, -1)
                    : table;

              const localRow = await tx[modelName].findUnique({ where: { id: remoteRow.id } });

              if (!localRow) {
                await tx[modelName].create({
                  data: { ...remoteRow, syncedAt: new Date(pullTimestamp) },
                });
              } else {
                if (new Date(remoteRow.updatedAt) > new Date(localRow.updatedAt)) {
                  await tx[modelName].update({
                    where: { id: remoteRow.id },
                    data: { ...remoteRow, syncedAt: new Date(pullTimestamp) },
                  });
                }
              }
            }
          });

          offset += PAGE_SIZE;
          if (data.length < PAGE_SIZE) {
            hasMore = false;
          }
        }
      }

      await prisma.settings.upsert({
        where: { key: 'LAST_PULL_SYNC' },
        update: { value: pullTimestamp },
        create: { key: 'LAST_PULL_SYNC', value: pullTimestamp },
      });
    } catch (e) {
      console.error('Erreur critique dans SyncEngine Pull', e);
    } finally {
      this.isPulling = false;
    }
  }
}

export const syncEngine = new SyncEngine();
