import { userRepository } from '../repositories/user.repository';
import bcrypt from 'bcryptjs';

export class UserService {
  async listUsers() {
    const users = await userRepository.listUsers();
    return users.map((u: any) => {
      const { passwordHash, ...rest } = u;
      return rest;
    });
  }

  async createUser(data: { name: string; email: string; roleId: string; passwordPlain: string }) {
    const passwordHash = await bcrypt.hash(data.passwordPlain, 10);
    const user = await userRepository.createUser({
      name: data.name,
      email: data.email,
      roleId: data.roleId,
      passwordHash,
      active: true,
    });
    const { passwordHash: _, ...rest } = user;
    return rest;
  }

  async updateUser(
    id: string,
    data: { name?: string; email?: string; roleId?: string; active?: boolean },
  ) {
    const user = await userRepository.updateUser(id, data);
    const { passwordHash, ...rest } = user;
    return rest;
  }

  async listRoles() {
    return await userRepository.listRoles();
  }
}

export const userService = new UserService();
