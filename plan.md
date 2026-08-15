# Plan Technique Complet : QuincaStock Pro

**Date** : 2026-08-15
**Basé sur** : Constitution et Spécifications QuincaStock Pro
**Type** : Plan d'implémentation Desktop

---

## 1. Architecture des Dossiers

```text
/
├── electron/                 # Code spécifique au Backend (Main Process)
│   ├── main.ts               # Point d'entrée principal Electron
│   ├── preload.ts            # Script de Preload sécurisé (contextBridge)
│   ├── ipc/                  # Gestionnaires IPC (Handlers)
│   ├── services/             # Logique métier pure (indépendante d'Electron)
│   ├── repositories/         # Couche d'accès aux données (Prisma)
│   └── utils/                # Utilitaires (pdf, imprimante, logger)
├── src/                      # Code React (Renderer)
│   ├── assets/               # Ressources statiques
│   ├── components/           # Composants UI partagés (shadcn, etc.)
│   ├── features/             # Modules métier (Caisse, Stock, etc.)
│   ├── hooks/                # Hooks pour les appels IPC
│   ├── layouts/              # Structures de page
│   └── App.tsx               # Point d'entrée React
├── prisma/                   # Base de données
│   ├── schema.prisma         # Schéma de la base de données
│   └── migrations/           # Migrations SQLite
├── tests/                    # Tests
│   ├── unit/                 # Tests unitaires Vitest
│   ├── integration/          # Tests des services et DB
│   └── e2e/                  # Tests Playwright
├── dist/                     # Build de production
└── package.json
```

## 2. Architecture Electron

- **Main Process (Node.js)** : Exécute Prisma, gère le système de fichiers (sauvegardes), contrôle les imprimantes, et vérifie les autorisations.
- **Renderer Process (React)** : Uniquement de l'UI. Séparé de Node.js par les paramètres de sécurité (`nodeIntegration: false`, `contextIsolation: true`).
- **Preload** : Expose une API stricte via `window.electron.invoke(channel, data)`. Interdiction absolue d'exposer les modules `fs`, `path`, ou `child_process`.

## 3. Architecture React

- **Vite** : Configuration pour compiler l'application web pour Electron.
- **Tailwind CSS & shadcn/ui** : Construction de l'interface avec des composants modernes et accessibles. Lucide React pour l'iconographie.
- **Gestion d'état** : React Context ou Zustand pour gérer l'état global léger (Session utilisateur, Panier de caisse).

## 4. Architecture IPC

Les communications entre le Renderer et le Main respectent le modèle asynchrone Request/Response.

**Convention de nommage stricte :** `module:action`

_Exemples de canaux :_

- `auth:login`, `auth:logout`, `auth:session`
- `products:create`, `products:list`, `products:update`, `products:archive`
- `stock:adjust`, `stock:history`
- `sales:create`, `sales:list`
- `receipts:print`
- `backup:create`, `backup:restore`

**Cycle de vie d'un appel IPC :**

1. **Validation** : Le payload est validé avec `Zod` côté Main.
2. **Autorisation** : Vérification des permissions de la session active.
3. **Exécution** : Appel du service métier.
4. **Réponse Standardisée** : `{ success: true, data: T }` ou `{ success: false, error: string }`.

## 5. Services Métier & Repositories

- **Repositories** : Couche d'abstraction (ex: `ProductRepository.ts`). Gère l'API Prisma directement. Permet de changer la logique de base de données sans impacter le métier.
- **Services** : Orchestrent les règles (ex: `SalesService.ts`). Appellent plusieurs Repositories (ex: Créer une vente -> Maj Stock).

## 6. Modèle Prisma (Base de Données)

Le schéma couvrira les tables exigées par la spécification avec les relations adéquates.

- **User / Role / Permission / RolePermission** : Gestion des accès RBAC.
- **Category / Product** : Catalogue (Un Produit appartient à une Catégorie).
- **Supplier / Purchase / PurchaseItem** : Gestion des achats aux fournisseurs.
- **Customer / Sale / SaleItem** : Gestion des clients et de leurs commandes.
- **Payment / Receipt** : Trace financière et justificatifs.
- **StockMovement** : Historique intouchable. Champs: `productId`, `type` (VENTE, ACHAT, AJUSTEMENT), `quantityChange`, `previousStock`, `newStock`, `userId`, `date`.
- **Expense / ExpenseCategory** : Suivi des charges.
- **AuditLog** : Traçabilité des actions sensibles.
- **Settings** : Configuration globale de l'app (JSON).

## 7. Gestion des Transactions & Intégrité

Toute opération modifiant plusieurs tables **doit** utiliser les transactions Prisma (`prisma.$transaction`).
_Exemple de la création d'une vente (`sales:create`) :_

1. Création de `Sale` et `SaleItem`.
2. Création du `Payment`.
3. Décrémentation du `Product.stockCurrent`.
4. Création du `StockMovement` (type: SALE) justifiant la décrémentation.
   Si l'étape 3 ou 4 échoue, la vente et le paiement sont totalement annulés (Rollback).

## 8. Authentification, Autorisation et Audit

- Les mots de passe sont hachés avec `bcrypt` ou `argon2`.
- La session en cours est conservée côté Main. Le Renderer ne possède qu'un token temporaire d'identification.
- Lors des actions sensibles (ex: `stock:adjust`), l'ID de l'utilisateur est injecté par le Main Process dans le `StockMovement` et enregistré dans `AuditLog`.

## 9. Gestion des Erreurs et Logging

- **Logging** : Utilisation d'`electron-log` pour écrire les erreurs système dans le dossier `%APPDATA%/QuincaStockPro/logs/`.
- Les erreurs Prisma ne remontent jamais telles quelles au Renderer (risque de fuite de schéma). Elles sont converties en messages fonctionnels (ex: "Code-barres déjà existant").

## 10. Impression des Reçus et Génération PDF

- La génération de reçus se fera via la construction d'une page HTML/React masquée.
- Utilisation de `webContents.print({ silent: true })` pour envoyer le reçu directement à l'imprimante par défaut ou configurée, sans boîte de dialogue système (gain de temps en caisse).
- Génération PDF via `webContents.printToPDF()`.

## 11. Sauvegarde et Restauration

- Le fichier `quincastock.db` (SQLite) résidera dans le répertoire `appData` sécurisé du système (`%APPDATA%`).
- La **sauvegarde** déclenche un `fs.copyFile` de `quincastock.db` vers l'emplacement choisi par l'utilisateur.
- La **restauration** remplace le fichier actuel (nécessite un redémarrage de l'app et une validation Admin stricte).

## 12. Tests

- **Vitest** : Tests unitaires rapides sur les Services (ex: validation des totaux avec remises).
- **Tests IPC/Intégration** : Validation du flux "Renderer -> IPC -> Main -> DB InMemory".
- **Playwright (E2E)** : Validation des parcours vitaux (Créer un produit, encaisser une vente) sur un build compilé.

## 13. Build, Packaging & Déploiement Windows

- Utilisation de **electron-builder**.
- Format cible : Installateur Windows (`NSIS`) et/ou version `Portable`.
- Configuration stricte des dépendances natives (rebuild pour la cible Electron).

## 14. Stratégie de Migration Future (PostgreSQL)

L'architecture garantit une transition fluide :

1. Le Renderer, l'IPC et les Services ignorent l'existence de SQLite.
2. Le couplage fort est isolé dans `schema.prisma` et les `Repositories`.
3. La migration impliquera de modifier `provider = "sqlite"` à `provider = "postgresql"` et d'adapter les connexions réseau, sans réécrire le code métier.

## 15. Risques et Contraintes Identifiés

1. **Corruption de données** : SQLite est un fichier unique. Coupure d'alimentation = risque.
   _Mitigation_ : Activation du mode WAL (Write-Ahead Logging) sur SQLite.
2. **Performance** : Volume important de mouvements de stock sur la durée.
   _Mitigation_ : Création d'index Prisma sur les colonnes filtrées (`date`, `productId`, `userId`). Pagination stricte pour les historiques.
3. **Sécurité d'accès local** : Toute personne ayant accès physique au PC peut copier le `.db`.
   _Mitigation_ : Sensibiliser l'entreprise à verrouiller l'OS et envisager le chiffrement SQLCipher si critique (évolution future).
