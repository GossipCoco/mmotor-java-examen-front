# MMotor – Gestion de Parc Automobile (Frontend)

Application frontend React/TypeScript pour la gestion d'un parc de véhicules.

---

## Table des matières

1. [Technologies et outils](#technologies-et-outils)
2. [Préparation Git et gestion des branches](#préparation-git-et-gestion-des-branches)
3. [Démarche de développement d'une User Story](#démarche-de-développement-dune-user-story)
4. [User Stories](#user-stories)
5. [Installation et lancement](#installation-et-lancement)
6. [Tests unitaires](#tests-unitaires)

---

## Technologies et outils

| Catégorie | Technologie / Outil |
|-----------|---------------------|
| **Framework UI** | React 19 + TypeScript |
| **Bundler / Dev Server** | Vite 8 |
| **Tests unitaires** | Vitest 4 |
| **Testing Library** | @testing-library/react, @testing-library/user-event, @testing-library/jest-dom |
| **Couverture de code** | @vitest/coverage-v8 |
| **Linting** | ESLint 9 + typescript-eslint + eslint-plugin-react-hooks |
| **Gestion de versions** | Git / GitHub |
| **Gestionnaire de paquets** | npm |
| **Environnement de test DOM** | jsdom |
| **Persistance locale** | localStorage (API Web native) |

---

## Préparation Git et gestion des branches

### Initialisation du dépôt

- Clonage du dépôt depuis GitHub : `git clone <url>`
- Configuration de l'identité Git : `git config user.name` / `git config user.email`
- Vérification du `.gitignore` pour exclure `node_modules/`, `dist/`, `coverage/`

### Stratégie de branches (Git Flow simplifié)

```
main
 └── develop
      ├── feature/US1-vehicle-list
      ├── feature/US2-vehicle-detail
      ├── feature/US3-add-vehicle
      ├── feature/US4-edit-vehicle
      ├── feature/US5-delete-vehicle
      └── feature/US6-search-vehicles
```

- **`main`** : branche de production, contient uniquement du code stable et livrable
- **`develop`** : branche d'intégration, cible des pull requests
- **`feature/<code-US>-<description>`** : une branche par User Story
- **Convention de nommage des commits** : `feat:`, `fix:`, `test:`, `docs:`, `refactor:`

### Workflow par feature

1. `git checkout develop && git pull origin develop`
2. `git checkout -b feature/US3-add-vehicle`
3. Développement + commits atomiques (`git commit -m "feat: add VehicleForm component"`)
4. `git push origin feature/US3-add-vehicle`
5. Ouverture d'une Pull Request vers `develop`
6. Revue de code → merge squash
7. Suppression de la branche feature après merge

---

## Démarche de développement d'une User Story

### Exemple : US3 – Ajouter un véhicule

- **Lecture et analyse** : comprendre les critères d'acceptation, identifier les champs obligatoires (marque, modèle, immatriculation)
- **Création de la branche** : `git checkout -b feature/US3-add-vehicle`
- **Définition des types** : création/mise à jour de `src/types/Vehicle.ts` (`VehicleFormData`)
- **Couche service** : implémentation de `vehicleService.create()` dans `src/services/vehicleService.ts`
- **Hook personnalisé** : exposition de `addVehicle()` via `src/hooks/useVehicles.ts`
- **Composant UI** : développement de `VehicleForm.tsx` avec validation des champs
- **Intégration dans l'App** : branchement dans `App.tsx` (navigation, gestion d'état)
- **Tests unitaires** : écriture des tests dans `src/__tests__/VehicleForm.test.tsx` **avant** ou en parallèle du code (approche TDD)
- **Vérification de la couverture** : `npm run test:coverage` → objectif ≥ 80 %
- **Linting** : `npm run lint` → zéro erreur avant commit
- **Build** : `npm run build` → vérification de l'absence d'erreurs TypeScript
- **Commit et push** : `git commit -m "feat: add vehicle form with validation"`
- **Pull Request** : ouverture vers `develop`, description des changements, demande de revue
- **Mise en statut "Done"** : après merge, déplacement de la carte sur le tableau Kanban

---

## User Stories

Toutes les User Stories ci-dessous ont été développées avec les bonnes pratiques (composants React, TypeScript strict, tests unitaires, validation des formulaires) et sont en statut **Done**.

---

### US1 – Consulter la liste des véhicules ✅ Done

**En tant qu'** utilisateur,  
**Je veux** voir la liste complète des véhicules du parc,  
**Afin de** connaître l'état de la flotte.

**Critères d'acceptation :**
- Affichage de tous les véhicules sous forme de cartes
- Chaque carte présente : marque, modèle, année, immatriculation, type de carburant, kilométrage et statut
- Le statut est mis en valeur par un badge coloré (`Disponible`, `En révision`, `Loué`)
- Un compteur indique le nombre de véhicules affichés

**Composants impliqués :** `VehicleList`, `VehicleCard`  
**Tests :** `VehicleList.test.tsx`, `VehicleCard.test.tsx`

---

### US2 – Consulter le détail d'un véhicule ✅ Done

**En tant qu'** utilisateur,  
**Je veux** accéder à la fiche complète d'un véhicule,  
**Afin d'** obtenir toutes les informations détaillées.

**Critères d'acceptation :**
- Clic sur « Détails » depuis la liste affiche la page de détail
- Toutes les propriétés du véhicule sont visibles
- Un bouton « ← Retour » permet de revenir à la liste

**Composants impliqués :** `VehicleDetail`  
**Tests :** `VehicleDetail.test.tsx`

---

### US3 – Ajouter un véhicule ✅ Done

**En tant qu'** utilisateur,  
**Je veux** pouvoir ajouter un nouveau véhicule au parc,  
**Afin de** maintenir la flotte à jour.

**Critères d'acceptation :**
- Formulaire avec les champs : marque, modèle, année, immatriculation, carburant, kilométrage, statut
- Champs obligatoires : marque, modèle, immatriculation
- Messages d'erreur affichés sous chaque champ invalide
- Après soumission réussie, retour à la liste avec le nouveau véhicule visible

**Composants impliqués :** `VehicleForm`  
**Tests :** `VehicleForm.test.tsx`

---

### US4 – Modifier un véhicule ✅ Done

**En tant qu'** utilisateur,  
**Je veux** pouvoir modifier les informations d'un véhicule existant,  
**Afin de** corriger ou mettre à jour les données.

**Critères d'acceptation :**
- Le formulaire d'édition est pré-rempli avec les données actuelles
- La même validation que l'ajout s'applique
- Après soumission, les modifications sont persistées et visibles dans la liste

**Composants impliqués :** `VehicleForm` (mode édition), `useVehicles`  
**Tests :** `VehicleForm.test.tsx`, `useVehicles.test.ts`

---

### US5 – Supprimer un véhicule ✅ Done

**En tant qu'** utilisateur,  
**Je veux** pouvoir supprimer un véhicule du parc,  
**Afin de** retirer les véhicules décommissionnés.

**Critères d'acceptation :**
- Un bouton « Supprimer » est disponible sur la carte et la page de détail
- Une confirmation (`window.confirm`) est demandée avant suppression
- Après confirmation, le véhicule disparaît de la liste

**Composants impliqués :** `VehicleCard`, `VehicleDetail`, `useVehicles`  
**Tests :** `VehicleCard.test.tsx`, `VehicleDetail.test.tsx`

---

### US6 – Rechercher / filtrer des véhicules ✅ Done

**En tant qu'** utilisateur,  
**Je veux** pouvoir rechercher un véhicule par marque, modèle ou immatriculation,  
**Afin de** trouver rapidement un véhicule dans un grand parc.

**Critères d'acceptation :**
- Barre de recherche visible en haut de la liste
- La recherche est insensible à la casse
- Les résultats se filtrent en temps réel à la saisie
- Un bouton ✕ permet d'effacer la recherche instantanément
- Message « Aucun véhicule trouvé » si aucun résultat

**Composants impliqués :** `SearchBar`, `VehicleList`, `useVehicles`  
**Tests :** `SearchBar.test.tsx`, `vehicleService.test.ts`, `useVehicles.test.ts`

---

## Installation et lancement

```bash
# Installation des dépendances
npm install

# Lancement en mode développement
npm run dev

# Build de production
npm run build

# Prévisualisation du build
npm run preview

# Linting
npm run lint
```

---

## Tests unitaires

```bash
# Lancer les tests (mode watch)
npm test

# Lancer les tests une fois (CI)
npm run test:run

# Générer le rapport de couverture
npm run test:coverage
```

### Résultats de couverture

| Fichier | Statements | Branches | Functions | Lines |
|---------|-----------|----------|-----------|-------|
| **App.tsx** | 92.59% | 88.88% | 90% | 95.45% |
| **Header.tsx** | 100% | 100% | 100% | 100% |
| **SearchBar.tsx** | 100% | 100% | 100% | 100% |
| **VehicleCard.tsx** | 100% | 100% | 100% | 100% |
| **VehicleDetail.tsx** | 100% | 100% | 100% | 100% |
| **VehicleForm.tsx** | 94.59% | 85.41% | 100% | 96.77% |
| **VehicleList.tsx** | 100% | 100% | 100% | 100% |
| **useVehicles.ts** | 100% | 100% | 100% | 100% |
| **vehicleService.ts** | 100% | 100% | 100% | 100% |
| **Total** | **97.31%** | **90.32%** | **98.18%** | **98.44%** |

> **Objectif : 80% ✅ – Couverture réelle : 97.31%**

### Organisation des tests

```
src/__tests__/
├── App.test.tsx            # Tests d'intégration de l'application
├── Header.test.tsx         # Tests du composant Header (US nav)
├── SearchBar.test.tsx      # Tests de la barre de recherche (US6)
├── VehicleCard.test.tsx    # Tests de la carte véhicule (US1)
├── VehicleDetail.test.tsx  # Tests du détail véhicule (US2, US5)
├── VehicleForm.test.tsx    # Tests du formulaire (US3, US4)
├── VehicleList.test.tsx    # Tests de la liste (US1, US6)
├── useVehicles.test.ts     # Tests du hook de gestion d'état
└── vehicleService.test.ts  # Tests de la couche service/données
```

### Bonnes pratiques appliquées

- Isolation des tests via `localStorage.clear()` dans `beforeEach`
- Mocking des callbacks avec `vi.fn()` et vérification via `toHaveBeenCalledWith`
- Tests de validation de formulaires avec `@testing-library/user-event`
- Tests d'intégration couvrant les flux complets (ajout, suppression, navigation)
- Pas de mutation des données partagées entre tests (bug `defaultVehicles` corrigé)
