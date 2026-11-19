# Guide de contribution & Conventions - Station Météo

*Lire ce document dans d'autres langues : [English 🇬🇧](CONTRIBUTING.md)*

Ce document définit les règles de développement, la structure du monorepo, les normes de code et le workflow Git à respecter avant de pousser du code ou d'ouvrir une Pull Request.

---

## Langue & Localisation

- **Base de code & Git :** Tout le code (variables, fonctions, types), les commentaires techniques, les messages de commit et les descriptions de PR doivent être écrits en **anglais**.
- **Contenu visible par les utilisateurs :** L'application est destinée à des utilisateurs français. Tous les textes de l'interface, les libellés, les messages de validation, les messages d'erreur de l'API et les données de la base de données affichées dans l'UI doivent être écrits en **français**.

---

## Architecture & Structure du Monorepo

Le projet est géré sous forme de monorepo avec **Turborepo** et **pnpm workspaces** :

```text
├── apps/
│   ├── nextjs/          # Application web Next.js App Router (Fullstack & Route Handlers API)
│   └── expo/            # Application mobile React Native propulsée par Expo & Expo Router
└── packages/
    ├── db/              # Schéma Drizzle ORM partagé, migrations et client PostgreSQL
    ├── validation/      # Schémas Zod partagés pour les routes API et la validation de formulaires
    └── ui/              # Composants UI partagés stylisés avec NativeWind
```
---

## Conventions de code et règles de nommage

### Dossiers et fichiers
- **Dossiers** : Utiliser le `kebab-case` (ex. `station-meteo/`, `weather-card/`), à l'exception des segments dynamiques (`[id]/`) ou groupes de routes (`(tabs)/`) d'Expo Router et Next.js App Router
- **Composants UI (`@repo/ui` et composants d'application)** : Utiliser `PascalCase.tsx` pour les composants par défaut/mobile et `PascalCase.web.tsx` pour les surcharges spécifiques au web (ex. `Header.tsx`, `Header.web.tsx`, `ScrollToTopButton.tsx`)
- **Fichiers de routage (`apps/nextjs/src/app` et `apps/expo/app`)** : Respecter les noms en minuscules imposés par les frameworks (`page.tsx`, `layout.tsx`, `_layout.tsx`, `index.tsx`, `globals.css`)
- **Hooks** : Utiliser le `camelCase` préfixé par `use` (ex. `useWeatherData.ts`)
- **Utilitaires, schémas et services** : Utiliser le `kebab-case.ts` ou le `camelCase.ts` de manière cohérente au sein de chaque package (ex. `weather-schema.ts`, `formatDate.ts`)

### Code et variables
- **Variables et fonctions** : Utiliser le `camelCase` (ex. `currentTemperature`, `fetchForecast()`)
- **Constantes et variables d'environnement** : Utiliser le `UPPER_SNAKE_CASE` (ex. `API_BASE_URL`, `MAX_RETRY_COUNT`)
- **Types et interfaces** : Utiliser le `PascalCase` sans préfixe `I` (ex. `WeatherData`, `ScrollToTopButtonProps`)
- **Composants React** : Utiliser le `PascalCase` et typer la prop `children` des layouts avec `Readonly<{ children: React.ReactNode }>` plutôt qu'avec des types générés par le build

---

## Workflow des branches

- `main`: Branche de production (protégée, commits directs interdits)
- `dev`: Branche principale d'intégration
- Les branches secondaires (feature/fix) doivent impérativement être créées depuis `dev` selon la nomenclature :
  - `feature/nom-de-la-fonctionnalite`
  - `fix/description-du-bug`
  - `refactor/nom-du-refactoring`
  - `docs/mise-a-jour-documentation`
  - `chore/tache-de-maintenance`

---

## Conventions de commit

`<type>(<scope>): <courte description en anglais>`

### Types autorisés :
- `feat`: Nouvelle fonctionnalité
- `fix`: Correction d'un bug
- `refactor`: Modification du code sans changement de comportement ni ajout de fonctionnalité
- `style`: Mise en forme, espaces, points-virgules manquants (aucun changement logique)
- `docs`: Modifications de la documentation (README, CONTRIBUTING, etc.)
- `chore`: Tâches de maintenance, mises à jour de dépendances, configuration CI/CD

### Scopes courants :

`nextjs`, `expo`, `db`, `validation`, `ui`, `deps`, `ci`

#### Exemples :

- `feat(expo): add live weather data widget to home screen`
- `fix(db): correct timestamp column type in telemetry table`
- `refactor(nextjs): convert telemetry endpoint to Zod validation`

---

## Normes de code & Bonnes pratiques

- Le typage strict est obligatoire dans l'ensemble des espaces de travail (`apps/` et `packages/`). L'utilisation de `any` est interdite.
- Exécutez les outils de vérification avant chaque push :
```powershell
pnpm lint
pnpm check-types
```

---

## Base de données & Drizzle ORM (`packages/db`)

- Ne modifiez jamais le schéma PostgreSQL directement en base. Mettez toujours à jour les fichiers de schéma Drizzle situés dans `packages/db/schema`.
- Générez et vérifiez les fichiers de migration avant d'ouvrir une PR :
```powershell
pnpm db:generate
```

---

## Validation des données (`packages/validation`)

Le corps des requêtes (body), les paramètres d'URL et les formulaires doivent être validés à l'aide des schémas Zod définis dans `packages/validation` afin de garantir la cohérence entre le Web, le Mobile et l'API.

---

## Styling & UI (`packages/ui`, `apps/nextjs`, `apps/expo`)

- Utilisez les classes utilitaires **Tailwind CSS / NativeWind** pour la mise en page et le style.
- Les composants visuels réutilisables à la fois sur Web et Mobile doivent résider dans `packages/ui`.

---

## Installation locale & Processus de Pull Request (PR)

1. Installer les dépendances :
    ```powershell
    pnpm install
    ```
2. Lancer les serveurs de développement locaux :
    ```powershell
    pnpm dev
    ```
3. Avant d'ouvrir une PR :
      - Assurez-vous que toutes les vérifications de types et de linting passent sans erreur
      - Ciblez la branche `dev` pour vos PRs de type feature ou fix
      - Donnez un titre clair et explicite (par exemple : `feat(api): implement sensor telemetry ingestion route`)
      - Exigez au moins **1 approbation (review)** avant la fusion dans `dev` ou `main`
