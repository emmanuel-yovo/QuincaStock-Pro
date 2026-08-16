import { prisma } from '../services/prisma';
import { enqueueSyncAction } from './sync.repository';
import crypto from 'crypto';

export interface OpenCashSessionInput {
  userId: string;
  openingBalance: number;
  notes?: string;
}

export interface CloseCashSessionInput {
  sessionId: string;
  userId: string;
  actualBalance: number;
  notes?: string;
}

export const cashSessionRepository = {
  async openSession(input: OpenCashSessionInput) {
    return prisma.$transaction(async (tx) => {
      // Vérifier s'il y a déjà une session ouverte pour CET utilisateur
      // (Ou globalement selon la règle métier. La consigne dit:
      // "Une caisse utilisateur ne doit pas avoir plusieurs sessions OPEN simultanément.")
      const activeSession = await tx.cashSession.findFirst({
        where: { userId: input.userId, status: 'OPEN' },
      });

      if (activeSession) {
        throw new Error('Vous avez déjà une session de caisse ouverte.');
      }

      const id = crypto.randomUUID();
      const dateStr = new Date()
        .toISOString()
        .replace(/[-T:.Z]/g, '')
        .slice(0, 14);
      const reference = `CASH-${dateStr}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;

      const session = await tx.cashSession.create({
        data: {
          id,
          reference,
          userId: input.userId,
          openingBalance: input.openingBalance,
          status: 'OPEN',
          notes: input.notes,
        },
      });

      await enqueueSyncAction(tx as any, 'CashSession', session.id, 'INSERT', session);

      // Audit Log
      const audit = await tx.auditLog.create({
        data: {
          userId: input.userId,
          action: 'CASH_OPEN',
          entity: 'CashSession',
          entityId: session.id,
          details: `Caisse ouverte avec ${input.openingBalance} FCFA`,
        },
      });
      await enqueueSyncAction(tx as any, 'AuditLog', audit.id, 'INSERT', audit);

      return session;
    });
  },

  async getSummary(sessionId: string) {
    const session = await prisma.cashSession.findUnique({
      where: { id: sessionId },
    });

    if (!session) throw new Error('Session de caisse introuvable');

    // On calcule l'expectedBalance dynamiquement
    const endDate = session.closedAt || new Date();

    // Récupération de tous les CashMovement de cet utilisateur (ou globaux si c'est la caisse principale, mais ici c'est lié à user)
    // La consigne ne précise pas si on aggrège TOUS les mouvements ou juste ceux du User.
    // En général une caisse est liée au User.
    const movements = await prisma.cashMovement.findMany({
      where: {
        userId: session.userId,
        createdAt: {
          gte: session.openedAt,
          ...(session.closedAt ? { lte: session.closedAt } : {}),
        },
      },
    });

    let totalIn = 0;
    let totalOut = 0;

    for (const move of movements) {
      if (move.amount > 0) {
        totalIn += move.amount;
      } else {
        totalOut += Math.abs(move.amount);
      }
    }

    const expectedBalance = session.openingBalance + totalIn - totalOut;

    return {
      session,
      movements,
      totalIn,
      totalOut,
      expectedBalance,
    };
  },

  async closeSession(input: CloseCashSessionInput) {
    return prisma.$transaction(async (tx) => {
      const session = await tx.cashSession.findUnique({
        where: { id: input.sessionId },
      });

      if (!session) throw new Error('Session introuvable');
      if (session.status !== 'OPEN')
        throw new Error(`La session est déjà au statut ${session.status}`);
      if (session.userId !== input.userId) {
        // Sauf si admin, on limite la clôture au propriétaire de la caisse
        // On passe pour l'instant.
      }

      // Recalcul du expectedBalance
      const movements = await tx.cashMovement.findMany({
        where: {
          userId: session.userId,
          createdAt: {
            gte: session.openedAt,
            ...(session.closedAt ? { lte: session.closedAt } : {}),
          },
        },
      });

      let netCash = 0;
      for (const move of movements) {
        netCash += move.amount;
      }

      const expectedBalance = session.openingBalance + netCash;
      const difference = input.actualBalance - expectedBalance;

      if (Math.abs(difference) > 0 && (!input.notes || input.notes.trim() === '')) {
        throw new Error("Une justification est requise en cas d'écart de caisse.");
      }

      const closedSession = await tx.cashSession.update({
        where: { id: input.sessionId },
        data: {
          status: 'CLOSED',
          closedAt: new Date(),
          expectedBalance,
          actualBalance: input.actualBalance,
          difference,
          notes: input.notes,
        },
      });
      await enqueueSyncAction(tx as any, 'CashSession', closedSession.id, 'UPDATE', closedSession);

      // Audit Log
      const audit = await tx.auditLog.create({
        data: {
          userId: input.userId,
          action: 'CASH_CLOSE',
          entity: 'CashSession',
          entityId: closedSession.id,
          details: `Caisse fermée. Attendu: ${expectedBalance}, Réel: ${input.actualBalance}, Ecart: ${difference}`,
        },
      });
      await enqueueSyncAction(tx as any, 'AuditLog', audit.id, 'INSERT', audit);

      return closedSession;
    });
  },

  async listSessions() {
    return prisma.cashSession.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { name: true } },
      },
    });
  },
};
