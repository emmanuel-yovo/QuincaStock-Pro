import {
  supplierPaymentRepository,
  CreateSupplierPaymentInput,
} from '../repositories/supplier-payment.repository';
import { authService } from './auth.service';

export const supplierPaymentService = {
  async getPayments(supplierId?: string) {
    return supplierPaymentRepository.getPayments(supplierId);
  },

  async createPayment(data: Omit<CreateSupplierPaymentInput, 'userId'>) {
    const user = authService.getCurrentUser();
    if (!user) throw new Error('Non authentifié');

    if (data.amount <= 0) throw new Error('Montant invalide');
    if (!data.supplierId) throw new Error('Fournisseur requis');

    return supplierPaymentRepository.createPayment({
      ...data,
      userId: user.id,
    });
  },
};
