import { z } from 'zod';
import { registerIpcRoute } from '../router';
import { userService } from '../../services/user.service';

export function registerUserRoutes() {
  registerIpcRoute({
    channel: 'users:list',
    requirePermission: 'users:read',
    handler: async () => {
      return await userService.listUsers();
    },
  });

  registerIpcRoute({
    channel: 'users:create',
    requirePermission: 'users:write',
    schema: z.object({
      name: z.string().min(2),
      email: z.string().email(),
      roleId: z.string().uuid(),
      passwordPlain: z.string().min(6),
    }),
    handler: async (data) => {
      return await userService.createUser(data);
    },
  });

  registerIpcRoute({
    channel: 'users:update',
    requirePermission: 'users:write',
    schema: z.object({
      id: z.string().uuid(),
      name: z.string().min(2).optional(),
      email: z.string().email().optional(),
      roleId: z.string().uuid().optional(),
      active: z.boolean().optional(),
    }),
    handler: async (data) => {
      const { id, ...updates } = data;
      return await userService.updateUser(id, updates);
    },
  });

  registerIpcRoute({
    channel: 'roles:list',
    requirePermission: 'users:read',
    handler: async () => {
      return await userService.listRoles();
    },
  });
}
