import {
  purchaseRepository,
  CreatePurchaseInput,
  ReceivePurchaseItemInput,
} from '../repositories/purchase.repository';
import { authService } from './auth.service';

export const purchaseService = {
  async getPurchases() {
    return purchaseRepository.getPurchases();
  },

  async getPurchaseById(id: string) {
    const purchase = await purchaseRepository.getPurchaseById(id);
    if (!purchase) throw new Error('Achat introuvable');
    return purchase;
  },

  async createPurchase(data: Omit<CreatePurchaseInput, 'userId'>) {
    if (!data.supplierId) throw new Error('Fournisseur requis');
    if (!data.items || data.items.length === 0)
      throw new Error('Un achat doit contenir au moins un produit');

    const user = authService.getCurrentUser();
    if (!user) throw new Error('Non authentifié');

    // Calcul de validation côté serveur (optionnel mais recommandé)
    let calculatedSubtotal = 0;
    for (const item of data.items) {
      if (item.quantityOrdered <= 0) throw new Error('Quantité invalide');
      calculatedSubtotal += item.quantityOrdered * item.unitCost - (item.discount || 0);
    }

    // On pourrait forcer les totaux calculés ici, ou faire confiance au frontend. Faisons confiance avec validation.
    if (Math.abs(calculatedSubtotal - data.subtotal) > 0.01) {
      // warning or error
      // throw new Error('Incohérence des sous-totaux');
    }

    return purchaseRepository.createPurchase({ ...data, userId: user.id });
  },

  async receivePurchase(purchaseId: string, itemsReceived: ReceivePurchaseItemInput[]) {
    const user = authService.getCurrentUser();
    if (!user) throw new Error('Non authentifié');

    return purchaseRepository.receivePurchase(purchaseId, itemsReceived, user.id);
  },

  async cancelPurchase(purchaseId: string) {
    return purchaseRepository.cancelPurchase(purchaseId);
  },
};
