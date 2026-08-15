# Spécification Fonctionnelle Complète : QuincaStock Pro

**Date** : 2026-08-15
**Statut** : Version Finale (Spécifications Globales)

## 1. Objectif (Le "Pourquoi")

L'application **QuincaStock Pro** a pour but de centraliser et d'optimiser la gestion quotidienne d'une entreprise de quincaillerie. Elle permet au personnel de gagner en efficacité et en fiabilité sur la gestion des produits, du stock, des clients, des fournisseurs, des ventes (caisse), des paiements, des achats, des dépenses et de la production de rapports.

---

## 2. Acteurs, Rôles et Permissions

Le système doit identifier clairement qui exécute quelle action.

| Rôle                  | Description et Permissions globales                                                                                                                                                                    |
| :-------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Administrateur**    | Accès total au système. Gère les utilisateurs, les paramètres globaux, les sauvegardes, et a accès à toutes les opérations financières et rapports stratégiques.                                       |
| **Gérant / Manager**  | Supervise l'activité. Peut gérer le catalogue produit, les prix, valider les achats, consulter les rapports complets et gérer les alertes, mais ne gère pas les configurations système.                |
| **Responsable Stock** | Gère physiquement l'inventaire. Peut faire des entrées/sorties manuelles, des ajustements, créer des fournisseurs et réceptionner des achats. N'a pas accès à la caisse ni aux rapports financiers.    |
| **Caissier**          | S'occupe de la vente aux clients. Peut créer un panier, encaisser, imprimer un reçu et créer un profil client. Ne peut pas modifier les prix (sauf remise autorisée) ni ajuster le stock manuellement. |

---

## 3. Navigation Générale

L'application doit offrir une navigation par menu latéral (sidebar) ou supérieur (topbar) donnant accès aux modules suivants :

- **Tableau de bord** (Vue d'ensemble, métriques)
- **Caisse / Point de Vente** (Interface de vente rapide)
- **Catalogue** (Produits et Catégories)
- **Stock** (Mouvements, inventaire, alertes)
- **Ventes & Reçus** (Historique, réimpressions)
- **Achats & Fournisseurs** (Réceptions de marchandises)
- **Dépenses** (Suivi des charges)
- **Contacts** (Clients)
- **Rapports** (Analyses financières et logistiques)
- **Paramètres** (Configuration, Utilisateurs, Sauvegardes)

---

## 4. User Stories & Critères d'Acceptation

### 4.1. Authentification & Utilisateurs

- **US-AUTH-01** : En tant qu'utilisateur, je veux me connecter avec mes identifiants pour accéder aux fonctions de mon rôle.
  - _Critère_ : Connexion réussie si identifiants valides. Redirection vers le tableau de bord approprié au rôle.
- **US-AUTH-02** : En tant qu'administrateur, je veux créer et gérer les comptes du personnel.
  - _Critère_ : Création d'un compte avec attribution d'un rôle. Désactivation d'un compte possible.

### 4.2. Gestion du Catalogue (Produits & Catégories)

- **US-PROD-01** : En tant que gérant, je veux créer une fiche produit complète (nom, référence, code-barres, prix, catégorie, etc.).
  - _Critère_ : Le produit est enregistré et immédiatement cherchable.
- **US-PROD-02** : En tant que caissier, je veux rechercher rapidement un produit par son code-barres ou son nom.
  - _Critère_ : Recherche instantanée retournant le produit exact ou une liste filtrée pertinente.

### 4.3. Point de Vente (Caisse) & Reçus

- **US-VENTE-01** : En tant que caissier, je veux ajouter des articles au panier, définir les quantités, et calculer le total automatiquement.
  - _Critère_ : Le sous-total, les taxes éventuelles et le total final se mettent à jour en temps réel.
- **US-VENTE-02** : En tant que caissier, je veux encaisser une vente avec différents moyens de paiement (Espèces, Carte, Mobile Money, Crédit).
  - _Critère_ : La validation génère un reçu, décrémente le stock, enregistre la vente financièrement et trace l'auteur.
- **US-VENTE-03** : En tant que client, je veux un reçu clair contenant les informations de l'entreprise, les articles achetés et le montant payé.
  - _Critère_ : Le système propose d'imprimer un reçu structuré immédiatement après l'encaissement.

### 4.4. Gestion des Stocks & Achats

- **US-STOCK-01** : En tant que responsable stock, je veux enregistrer une livraison fournisseur pour augmenter le stock.
  - _Critère_ : À la réception, les quantités des produits concernés augmentent. L'opération est tracée.
- **US-STOCK-02** : En tant que gérant, je veux être alerté quand le stock d'un produit critique est bas.
  - _Critère_ : Le tableau de bord affiche clairement la liste des produits sous leur seuil d'alerte spécifique.

### 4.5. Clients & Fournisseurs

- **US-CRM-01** : En tant que caissier, je veux associer une vente à un client existant ou en créer un nouveau à la volée.
  - _Critère_ : Le profil client archive l'historique de ses achats et le montant de ses crédits/dettes.

### 4.6. Rapports & Tableau de bord

- **US-RAPP-01** : En tant que manager, je veux consulter le chiffre d'affaires du jour, les bénéfices et les dépenses sur le tableau de bord.
  - _Critère_ : Les indicateurs clés (KPI) se calculent automatiquement sur la période sélectionnée (jour/semaine/mois).

### 4.7. Sauvegarde & Paramètres

- **US-SYS-01** : En tant qu'admin, je veux sauvegarder la base de données localement pour prévenir toute perte.
  - _Critère_ : Export d'un fichier de sauvegarde complet de la base de données. Restauration possible et protégée.

---

## 5. Exigences Fonctionnelles (Functional Requirements)

- **FR-001 (Traçabilité Vente)** : Une vente finalisée DOIT générer une transaction financière, des lignes de vente, un paiement, et un mouvement de stock décrémentiel.
- **FR-002 (Traçabilité Achat)** : La réception d'un achat DOIT générer un mouvement de stock incrémentiel et tracer le fournisseur.
- **FR-003 (Mouvements)** : Tout ajustement manuel (perte, casse, inventaire) DOIT générer un mouvement de stock qualifié (raison, auteur, date, quantité avant/après).
- **FR-004 (Caisse)** : La caisse DOIT empêcher la finalisation d'une vente si le stock est insuffisant (sauf paramètre dérogatoire "autoriser stock négatif" si configuré).
- **FR-005 (Intégrité)** : Une vente validée ne peut pas être partiellement enregistrée.
- **FR-006 (Impression)** : Le système DOIT supporter l'impression sur imprimante thermique standard.

---

## 6. Règles Métier (Business Rules)

1. **Inviolabilité du stock** : Le stock est une valeur calculée (ou absolue mais strictement auditable). Il ne peut être modifié sans qu'une "raison" traçable (Mouvement de stock) ne soit enregistrée en base.
2. **Disponibilité** : Une vente ne peut s'effectuer que sur le stock disponible réel à l'instant T.
3. **Paiement** : Une vente à "Crédit" met à jour le stock mais enregistre une dette sur la fiche du client.
4. **Permissions Strictes** : Une action sensible (ex: supprimer un ticket, modifier un prix de vente, voir les bénéfices) est bloquée au niveau de l'interface et du système si l'utilisateur n'a pas le rôle adéquat.

---

## 7. Cas Limites (Edge Cases)

- **Coupure d'électricité / Crash pendant une vente** : La session doit être récupérable ou la transaction annulée (rollback) pour ne pas fausser le stock sans paiement associé.
- **Produit supprimé** : Un produit vendu dans le passé ne doit jamais disparaître des anciens reçus ou rapports, même s'il est supprimé du catalogue (Principe de soft-delete ou d'archivage).
- **Modification de prix** : Si le prix de vente d'un produit est modifié, les ventes antérieures conservent leur prix de vente historique.

---

## 8. Exigences Non-Fonctionnelles

### 8.1. Performance

- L'application doit démarrer en moins de 5 secondes.
- La recherche de produit en caisse (scan code-barres) doit répondre en moins de 200 ms pour assurer une fluidité maximale au comptoir, même avec 10 000 références.
- Le chargement des rapports mensuels ne doit pas excéder 3 secondes.

### 8.2. Sécurité

- Les mots de passe utilisateurs doivent être illisibles (hachés).
- La restauration d'une sauvegarde nécessite une double validation administrateur.
- La session de caisse doit pouvoir être verrouillée rapidement en cas d'absence.

### 8.3. Expérience Utilisateur (UX)

- Interface sans fioritures, axée sur la productivité ("Professional & Clean").
- La vue "Caisse" doit être utilisable presque exclusivement au clavier (raccourcis) et à la douchette à code-barres.
- Le vocabulaire utilisé dans l'application doit être métier (ex: SKU, Réception, Encaissement).

---

## 9. Périmètre du Projet

### 9.1. Inclus dans le MVP (Minimum Viable Product)

- Authentification et gestion basique des utilisateurs.
- Catalogue produits complet et catégories.
- Caisse (Point de vente) avec encaissement multi-moyens et reçus imprimables.
- Gestion stricte du stock (Entrées, sorties, alertes).
- Clients et Fournisseurs (Carnet d'adresses et historique).
- Dépenses courantes.
- Tableau de bord avec rapports de base (CA, ventes, stock faible).
- Sauvegarde locale manuelle.

### 9.2. Hors MVP (Évolutions futures)

- Application mobile / tablette connectée pour les magasiniers.
- Synchronisation Cloud multi-boutiques.
- API e-commerce (Liaison avec un site web).
- Intelligence Artificielle pour la prédiction de ruptures de stock.
- Envoi des reçus par SMS/WhatsApp.
