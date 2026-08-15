import {
  supplierRepository,
  CreateSupplierInput,
  UpdateSupplierInput,
} from '../repositories/supplier.repository';

export const supplierService = {
  async getSuppliers() {
    return supplierRepository.getSuppliers();
  },

  async getAllSuppliers() {
    return supplierRepository.getAllSuppliers();
  },

  async getSupplierById(id: string) {
    const supplier = await supplierRepository.getSupplierById(id);
    if (!supplier) throw new Error('Fournisseur introuvable');
    const debt = await supplierRepository.getSupplierDebt(id);
    return { ...supplier, debt };
  },

  async createSupplier(data: CreateSupplierInput) {
    if (!data.name || data.name.trim() === '') {
      throw new Error('Le nom du fournisseur est obligatoire.');
    }
    return supplierRepository.createSupplier(data);
  },

  async updateSupplier(id: string, data: UpdateSupplierInput) {
    if (data.name !== undefined && data.name.trim() === '') {
      throw new Error('Le nom du fournisseur ne peut pas être vide.');
    }
    return supplierRepository.updateSupplier(id, data);
  },

  async disableSupplier(id: string) {
    // Vérifier s'il y a des dettes ou commandes en cours? Optionnel selon la règle d'affaires.
    return supplierRepository.disableSupplier(id);
  },
};
