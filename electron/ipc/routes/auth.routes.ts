import { z } from 'zod';
import { registerIpcRoute } from '../router';
import { authService } from '../../services/auth.service';

export function registerAuthRoutes() {
  registerIpcRoute({
    channel: 'auth:login',
    schema: z.object({
      email: z.string().email(),
      password: z.string().min(1),
    }),
    handler: async (data) => {
      return await authService.login(data.email, data.password);
    },
  });

  registerIpcRoute({
    channel: 'auth:setupAdmin',
    handler: async () => {
      await authService.setupInitialAdmin();
      return true;
    },
  });

  registerIpcRoute({
    channel: 'auth:logout',
    handler: () => {
      authService.logout();
      return true;
    },
  });
}
