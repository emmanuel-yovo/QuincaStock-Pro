import { companyRepository, UpdateCompanyInput } from '../repositories/company.repository';

export const companyService = {
  async getSettings() {
    return companyRepository.getSettings();
  },

  async updateSettings(input: UpdateCompanyInput) {
    if (!input.companyName || input.companyName.trim() === '') {
      throw new Error("Le nom de l'entreprise est obligatoire.");
    }

    return companyRepository.updateSettings(input);
  },
};
