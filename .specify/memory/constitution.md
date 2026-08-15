# Constitution de QuincaStock Pro

**QuincaStock Pro** est une application Desktop Windows destinée aux entreprises de quincaillerie afin de gérer leurs opérations quotidiennes.

Ce document constitue la norme de développement du projet. Ses principes sont **obligatoires** et doivent servir de référence pour toutes les spécifications, planifications, tâches et implémentations futures.

---

## 1. Architecture propre et modulaire

- **Séparation des responsabilités** : L'architecture doit maintenir une stricte séparation entre la présentation (UI), la logique métier (services) et l'accès aux données (repository).
- **Code maintenable et évolutif** : Le code doit être clair, documenté et facile à modifier.
- **Modules métier indépendants** : Chaque domaine métier (stocks, ventes, achats) doit être encapsulé dans son propre module.
- **Principe DRY (Don't Repeat Yourself)** : La duplication de code doit être systématiquement évitée au profit de fonctions et de composants partagés.
- **Composants réutilisables** : Favoriser la création d'éléments génériques pouvant être utilisés dans différentes parties de l'application.

## 2. Architecture Electron sécurisée

L'application repose sur la stack technique suivante : **Electron**, **React**, **TypeScript**, et **Vite**.

**Flux d'architecture obligatoire** :
`Renderer React` → `Preload sécurisé` → `Electron Main Process` → `Services métier` → `Repository / Prisma` → `SQLite`

- Le processus **Renderer ne doit jamais** avoir un accès direct à : Node.js, au système de fichiers (filesystem), à Prisma, à SQLite ou aux API systèmes sensibles.
- Toute communication entre le Renderer et le Main Process doit impérativement transiter par une **API IPC sécurisée et exposée via `contextBridge`** dans le script de preload.

## 3. Sécurité

- **TypeScript strict** : Le mode strict de TypeScript doit être activé et respecté (pas de type `any` abusif).
- **Validation** : Toutes les entrées utilisateurs et toutes les données transitant par l'IPC doivent être validées.
- **Contrôle des permissions** : Le processus principal (Main Process) est responsable de la vérification des autorisations avant d'exécuter toute action.
- **Gestion des mots de passe** : Les mots de passe ne doivent jamais être stockés en clair. Ils doivent être hachés de manière sécurisée.
- **Principe du moindre privilège** : Chaque composant et utilisateur ne doit avoir accès qu'aux ressources strictement nécessaires.
- **Protection** : L'architecture doit prévenir les accès non autorisés.
- **Journalisation (Logging)** : Toutes les actions sensibles doivent être journalisées.

## 4. Intégrité des données

- Les opérations critiques doivent être systématiquement encapsulées dans des **transactions**.
- Cela concerne particulièrement : les ventes, les achats, les paiements, et les mouvements de stock.
- Une opération métier ne doit jamais échouer partiellement et laisser la base de données dans un état incohérent (tout ou rien).

## 5. Gestion du stock

Le stock est la donnée la plus critique de l'application. Toute modification du niveau de stock doit :

- Être parfaitement **traçable**.
- Être obligatoirement associée à un **utilisateur** (ou au système).
- Générer une entrée de type **mouvement de stock** (historique).
- Conserver systématiquement l'ancien niveau de stock et le nouveau niveau de stock lors de la modification.

## 6. Architecture des données

- L'ORM **Prisma** doit être utilisé pour toutes les interactions avec la base de données.
- **SQLite** est le moteur de base de données retenu pour cette version Desktop.
- L'architecture du code (notamment les abstractions via Repositories) doit permettre une migration future vers **PostgreSQL** sans nécessiter la réécriture majeure de la logique métier.

## 7. UI / UX

L'interface utilisateur doit s'appuyer sur **Tailwind CSS** et **shadcn/ui**.
Elle doit être :

- Moderne, professionnelle et cohérente visuellement.
- Claire et rapide (réactivité instantanée).
- Parfaitement adaptée à une utilisation quotidienne intensive en entreprise (ergonomie pensée pour l'efficacité).
- Responsive, s'adaptant à différentes résolutions de fenêtres Windows.
- Accessible.

## 8. Tests

La fiabilité de l'application est garantie par des tests automatisés ciblant les fonctionnalités clés :

- **Tests unitaires** pour les fonctions utilitaires et algorithmes.
- **Tests des services métier** pour garantir les règles de gestion.
- **Tests d'intégration** et **tests IPC** pour vérifier la communication entre le Renderer et le Main Process.
- **Tests E2E (End-to-End)** pour les parcours utilisateurs critiques lorsque cela est pertinent.

## 9. Gestion des erreurs

- Toutes les erreurs doivent être **capturées** et **journalisées** par le système.
- Elles doivent être présentées de manière **claire et compréhensible** à l'utilisateur, sans jargon technique.
- Les messages d'erreur et les logs ne doivent **jamais exposer d'informations sensibles** ou de détails de l'infrastructure sous-jacente.

## 10. Audit et Traçabilité

Afin de garantir la transparence, les actions importantes doivent pouvoir être retracées, notamment :

- Connexions et déconnexions.
- Opérations de création, modification et suppression (CRUD) sur les entités majeures.
- Ventes et achats.
- Mouvements et corrections de stock.
- Dépenses.
- Opérations administratives (gestion des utilisateurs, configuration).

## 11. Git et Versioning

Le développement suit un processus structuré via Git :

- Utilisation des branches principales `main` et `develop`.
- Développement des nouvelles fonctionnalités sur des branches dédiées (`feature/nom-fonctionnalite`).
- Les messages de commits doivent suivre la spécification des **commits conventionnels** (ex: `feat: ...`, `fix: ...`, `chore: ...`).

## 12. Documentation

- Toute fonctionnalité ou composant important doit faire l'objet d'une documentation claire.
- La documentation technique (README, commentaires d'architecture, descriptions d'API) doit impérativement être mise à jour en cohérence avec l'évolution du code.

## 13. Performance

L'application doit être optimisée pour offrir une expérience fluide, même sur des ordinateurs Windows standards disposant de ressources matérielles limitées.

## 14. Maintenabilité

Pour assurer la pérennité du code, les pratiques suivantes sont prohibées :

- Les fichiers sources gigantesques (favoriser le découpage).
- Les fonctions trop longues ou à forte complexité cyclomatique.
- L'ajout de dépendances NPM inutiles ou redondantes.
- Les duplications de code (copier-coller).
- _Rappel crucial_ : Les accès directs à la base de données depuis les composants de l'interface (Renderer).

## 15. Évolutivité

L'architecture logicielle doit être pensée dès le premier jour pour anticiper et faciliter les évolutions futures suivantes :

- Synchronisation des données dans le cloud.
- Migration vers une base de données PostgreSQL.
- Exposition d'une API REST.
- Développement d'une application mobile compagne.
- Système de sauvegarde distante sécurisée.
- Intégration potentielle de fonctionnalités d'intelligence artificielle.

---

**Règle absolue** : Aucune fonctionnalité métier ne doit être implémentée si elle déroge aux principes énoncés dans cette Constitution.
