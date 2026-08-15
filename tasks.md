# Plan des Tâches d'Implémentation : QuincaStock Pro

**Date** : 2026-08-15
**Basé sur** : Constitution, Spécification, Plan Technique
**Objectif** : Décomposer le projet en tâches individuelles, testables et organisées par dépendances.

> **Validation de cohérence** : Toutes les tâches respectent le principe d'isolation (Preload IPC), l'utilisation stricte de transactions Prisma pour les flux critiques (Ventes, Stocks) et l'interdiction pour le Renderer d'accéder au backend directement.

---

## 🟢 PHASE 1 : MVP (Minimum Viable Product)

Ces tâches sont ordonnées de manière séquentielle en respectant les dépendances techniques.

### Étape 1 : Fondations Techniques & Electron

- [x] **Tâche 1.1** : Initialiser le projet Vite avec React et TypeScript. Configurer ESLint et Prettier.
- [x] **Tâche 1.2** : Intégrer Electron. Créer `main.ts` et `preload.ts` en garantissant la sécurité `contextIsolation: true` et l'absence d'intégration Node côté client.
- [x] **Tâche 1.3** : Configurer Tailwind CSS, shadcn/ui et intégrer les premiers composants UI de base (Boutons, Inputs, Layout principal).
- [x] **Tâche 1.4** : Mettre en place l'architecture de routing React (React Router) avec un shell applicatif vide (Sidebar, Topbar).
- [x] **Tâche 1.5** : Initialiser Prisma avec SQLite. Créer le `schema.prisma` avec les entités de base (User, Role, Product, Category, Settings).
- [x] **Tâche 1.6** : Établir la fondation IPC côté Main Process (routeur de requêtes, validation Zod générique, wrapper de retour d'erreur `{ success, data/error }`).

### Étape 2 : Authentification & Sécurité (Dépend de 1.6)

- [x] **Tâche 2.1** : Créer le service d'authentification (`AuthService`) côté Main Process (Hash de mot de passe avec bcrypt/argon2, génération de tokens/session sécurisée).
- [x] **Tâche 2.2** : Créer l'interface de connexion (`LoginPage`) et l'état global React (Zustand ou Context) pour stocker l'utilisateur connecté.
- [x] **Tâche 2.3** : Créer l'interface d'administration des utilisateurs (Création, Attribution des rôles, Désactivation).
- [x] **Tâche 2.4** : Mettre à jour le routeur IPC pour vérifier les permissions (Middleware d'autorisation).

### Étape 3 : Catalogue (Dépend de 1.5 & 2.4)

- [x] **Tâche 3.1** : Implémenter les Services Métier (`ProductService`, `CategoryService`, `SupplierService`) pour le CRUD.
- [x] **Tâche 3.2** : Configurer les routes IPC correspondantes et imposer les permissions (`products:read`, `products:write`).
- [x] **Tâche 3.3** : Implémenter l'interface du catalogue (`CatalogPage.tsx`) avec React, Tailwind et une grille de données (table shadcn/ui). Permettre l'affichage, l'ajout et la modification. avec validation Zod).
- [ ] **Tâche 3.4** : Développer l'interface React pour la gestion des Produits (Tableau de données avec recherche/filtres, formulaire de création avec validation Zod).

### Étape 4 : Gestion de Stock (Dépend de 3.4)

- [ ] **Tâche 4.1** : Implémenter `StockMovementRepository` et `StockService`. **Règle absolue** : Le service doit empêcher toute modification directe du stock sans mouvement associé (Transaction Prisma).
- [ ] **Tâche 4.2** : Créer le handler IPC `stock:adjust` et écrire les tests unitaires (Vitest) pour s'assurer de l'intégrité de la transaction de stock.
- [ ] **Tâche 4.3** : Développer la vue React des stocks (Liste des produits avec alertes visuelles de stock faible).
- [ ] **Tâche 4.4** : Développer la modale React d'ajustement manuel du stock (perte, inventaire) et l'historique des mouvements.

### Étape 5 : Caisse / Point de Vente (Dépend de 4.4)

- [ ] **Tâche 5.1** : Développer l'interface de Caisse (POS) en React : Recherche/Scan de produits, Panier, gestion des quantités, total dynamique.
- [ ] **Tâche 5.2** : Créer le `SalesService`. **Règle absolue** : Implémenter une transaction Prisma stricte qui crée la Vente, les Lignes de vente, le Paiement, décrémente le stock et insère un Mouvement de stock.
- [ ] **Tâche 5.3** : Créer les handlers IPC `sales:create` et `sales:list`.
- [ ] **Tâche 5.4** : Développer la modale d'encaissement React (Choix du moyen de paiement) et lier l'appel IPC `sales:create`.
- [ ] **Tâche 5.5** : Implémenter le service d'impression dans le Main Process (`webContents.print` / HTML-to-PDF). Ajouter le handler `receipts:print`.

### Étape 6 : Tableau de bord & Administration (Dépend de 5.4)

- [ ] **Tâche 6.1** : Créer un service de rapport générant les métriques du jour (CA, Ventes) et l'IPC `reports:dashboard`.
- [ ] **Tâche 6.2** : Développer la vue React du Tableau de Bord (Widgets de statistiques, listes des stocks bas).
- [ ] **Tâche 6.3** : Développer l'interface React de configuration (Nom boutique, seuils) et lier à `SettingsService`.
- [ ] **Tâche 6.4** : Implémenter la sauvegarde manuelle (`fs.copyFile` du fichier SQLite) déclenchée par un dialogue natif Electron (`backup:create`).

---

## 🟡 PHASE 2 : V2 (Fonctionnalités CRM, Achats & Rapports Avancés)

Ces tâches seront exécutées une fois le MVP stabilisé et testé en production réelle.

- [ ] **Tâche 7.1 (Clients)** : Créer l'entité `Customer`, ses services et l'interface pour associer un client à une vente (Gestion des dettes/crédits).
- [ ] **Tâche 7.2 (Fournisseurs)** : Créer l'entité `Supplier` et son interface de gestion.
- [ ] **Tâche 7.3 (Achats)** : Implémenter le flux des Bons de Commande et de Réception (Entrées en stock massives, transactionnelles).
- [ ] **Tâche 7.4 (Dépenses)** : Créer les entités `ExpenseCategory` et `Expense`, et l'interface de suivi des charges quotidiennes.
- [ ] **Tâche 7.5 (Audit)** : Implémenter l'interface permettant à l'Admin de consulter l'`AuditLog` complet.
- [ ] **Tâche 7.6 (Rapports)** : Développer la vue complète des rapports financiers avec filtres de date et export CSV/PDF.
- [ ] **Tâche 7.7 (Tests E2E)** : Implémenter les scénarios critiques sous Playwright (Ex: Cycle complet de création de produit jusqu'à la vente).

---

## 🔵 PHASE 3 : V3 (Scalabilité & Cloud)

Ces tâches concernent l'évolution architecturale du projet à long terme.

- [ ] **Tâche 8.1 (Migration BDD)** : Basculer le provider Prisma de `sqlite` vers `postgresql`. Gérer les migrations.
- [ ] **Tâche 8.2 (Synchronisation)** : Implémenter une synchronisation bidirectionnelle ou un mode hors-ligne premier (Offline-first avec PouchDB/CouchDB si architecture repensée).
- [ ] **Tâche 8.3 (API)** : Exposer une API REST locale ou cloud pour connecter une éventuelle application mobile (scanners Android).
- [ ] **Tâche 8.4 (Cloud Backup)** : Intégrer une sauvegarde chiffrée automatisée vers un bucket AWS S3 ou équivalent.
