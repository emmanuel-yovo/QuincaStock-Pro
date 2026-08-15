import { prisma } from '../services/prisma';
import { Prisma } from '@prisma/client';
import { enqueueSyncAction } from './sync.repository';

export class UserRepository {
  async findByEmail(email: string) {
    return await prisma.user.findUnique({
      where: { email },
      include: {
        role: {
          include: {
            permissions: {
              include: {
                permission: true,
              },
            },
          },
        },
      },
    });
  }

  async count() {
    return await prisma.user.count({
      where: { deletedAt: null },
    });
  }

  async createAdminRoleAndPermissions(adminPasswordHash: string) {
    return await prisma.$transaction(async (tx) => {
      const adminRole = await tx.role.create({
        data: { name: 'ADMIN' },
      });
      await enqueueSyncAction(tx as any, 'Role', adminRole.id, 'INSERT', adminRole);

      const allPermissions = [
        'users:read',
        'users:write',
        'users:delete',
        'products:read',
        'products:write',
        'products:delete',
        'sales:read',
        'sales:write',
        'stock:read',
        'stock:write',
      ];

      for (const perm of allPermissions) {
        const permission = await tx.permission.create({
          data: { name: perm },
        });
        await enqueueSyncAction(tx as any, 'Permission', permission.id, 'INSERT', permission);

        const rolePermission = await tx.rolePermission.create({
          data: {
            roleId: adminRole.id,
            permissionId: permission.id,
          },
        });
        await enqueueSyncAction(
          tx as any,
          'RolePermission',
          rolePermission.id,
          'INSERT',
          rolePermission,
        );
      }

      const adminUser = await tx.user.create({
        data: {
          name: 'Administrateur',
          email: 'admin@quincastock.local',
          passwordHash: adminPasswordHash,
          roleId: adminRole.id,
          active: true,
        },
      });
      await enqueueSyncAction(tx as any, 'User', adminUser.id, 'INSERT', adminUser);
    });
  }

  async listUsers() {
    return await prisma.user.findMany({
      where: { deletedAt: null },
      include: { role: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async createUser(data: Prisma.UserUncheckedCreateInput) {
    return await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data,
        include: { role: true },
      });
      await enqueueSyncAction(tx as any, 'User', user.id, 'INSERT', user);
      return user;
    });
  }

  async updateUser(id: string, data: Prisma.UserUpdateInput) {
    return await prisma.$transaction(async (tx) => {
      const user = await tx.user.update({
        where: { id },
        data,
        include: { role: true },
      });
      await enqueueSyncAction(tx as any, 'User', user.id, 'UPDATE', user);
      return user;
    });
  }

  async listRoles() {
    return await prisma.role.findMany({
      where: { deletedAt: null },
    });
  }
}

export const userRepository = new UserRepository();
