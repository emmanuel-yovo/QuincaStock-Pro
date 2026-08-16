import { describe, it, expect, beforeEach, vi } from 'vitest';
import { cashSessionRepository } from '../../../electron/repositories/cash-session.repository';
import { prisma } from '../../../electron/services/prisma';

// Mock auth service
vi.mock('../../../electron/services/auth.service', () => ({
  authService: {
    getCurrentUser: vi.fn(() => ({ id: 'user-1' })),
  },
}));

describe('Cash Session', () => {
  let userId = 'user-1';

  beforeEach(async () => {
    await prisma.cashMovement.deleteMany();
    await prisma.cashSession.deleteMany();

    const userExists = await prisma.user.findUnique({ where: { id: userId } });
    if (!userExists) {
      const role =
        (await prisma.role.findFirst()) ||
        (await prisma.role.create({ data: { name: 'ADMIN', permissions: '*' } }));
      await prisma.user.create({
        data: {
          id: userId,
          email: 'cash@test.com',
          passwordHash: 'hash',
          name: 'Tester',
          roleId: role.id,
        },
      });
    }
  });

  it('Scénario D: Caisse difference calculation', async () => {
    const session = await cashSessionRepository.openSession({
      userId,
      openingBalance: 50000,
    });

    // Ventes cash (+ 150000)
    await prisma.cashMovement.create({
      data: {
        userId,
        amount: 150000,
        type: 'SALE',
      },
    });

    // Dépenses cash (- 20000)
    await prisma.cashMovement.create({
      data: {
        userId,
        amount: -20000,
        type: 'EXPENSE',
      },
    });

    // Expected = 50 000 + 150 000 - 20 000 = 180 000
    const summary = await cashSessionRepository.getSummary(session.id);
    expect(summary.expectedBalance).toBe(180000);

    // Actual = 175 000 => Diff = -5 000
    const closed = await cashSessionRepository.closeSession({
      sessionId: session.id,
      userId,
      actualBalance: 175000,
      notes: 'Manque 5000',
    });

    expect(closed.expectedBalance).toBe(180000);
    expect(closed.actualBalance).toBe(175000);
    expect(closed.difference).toBe(-5000);
  });
});
