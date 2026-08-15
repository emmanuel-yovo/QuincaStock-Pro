import { customerRepository } from '../repositories/customer.repository';
import { syncEngine } from './sync.engine';

export class CustomerService {
  async create(data: any) {
    const customer = await customerRepository.create(data);
    syncEngine.sync();
    return customer;
  }

  async update(id: string, data: any) {
    const customer = await customerRepository.update(id, data);
    syncEngine.sync();
    return customer;
  }

  async disable(id: string) {
    const customer = await customerRepository.disable(id);
    syncEngine.sync();
    return customer;
  }

  async list() {
    return customerRepository.list();
  }

  async getById(id: string) {
    const customer = await customerRepository.getById(id);
    if (!customer) throw new Error('Client introuvable');
    return customer;
  }

  async getBalance(id: string) {
    return customerRepository.getBalance(id);
  }

  async getHistory(id: string) {
    return customerRepository.getHistory(id);
  }
}

export const customerService = new CustomerService();
