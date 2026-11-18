# Contribution Guidelines & Conventions - Weather Station

*Read this in other languages: [Français 🇫🇷](CONTRIBUTING.fr.md)*

This document outlines the coding standards, repository workflow, and development rules to follow before pushing code or opening a Pull Request.

---

## Architecture & Monorepo Structure

This project is managed as a monorepo using **Turborepo** and **pnpm workspaces** :

```text
├── apps/
│   ├── nextjs/          # Next.js App Router (Fullstack Web App & REST Route Handlers)
│   └── expo/            # React Native application powered by Expo & Expo Router
└── packages/
    ├── db/              # Shared Drizzle ORM schema, migrations, and PostgreSQL client
    ├── validation/      # Shared Zod schemas for API routes and form validation
    └── ui/              # Shared UI component library styled with NativeWind
```

---

## Branching Workflow

- `main`: Production branch (protected, direct pushes restricted)
- `dev`: Primary integration branch
- Feature/Fix branches must be created from `dev` using the following format :
  - `feature/feature-name`
  - `fix/bug-description`
  - `refactor/refactoring-name`

---

## Commit Message Conventions

`<type>(<scope>): <short description in English>`

### Allowed Types :
- `feat`: A new feature
- `fix`: A bug fix
- `refactor`: Code changes without altering functionality or adding features
- `style`: Formatting, missing semi-colons (no code logic change)
- `docs`: Documentation changes (README, CONTRIBUTING, etc.)
- `chore`: Maintenance tasks, dependency updates, configuration adjustments

### Common Scopes :

`nextjs`, `expo`, `db`, `validation`, `ui`, `deps`, `ci`

#### Examples :

- `feat(expo): add live weather data widget to home screen`
- `fix(db): correct timestamp column type in telemetry table`
- `refactor(nextjs): convert telemetry endpoint to Zod validation`

---

## Coding Standards & Best Practices

- Strict typing is required across all workspaces (`apps/` and `packages/`). Avoid `any`.
- Run formatting and linting tools before pushing :
```powershell
pnpm lint
pnpm check-types
```

---

## Language & Localization

- **Codebase & Git:** All code (variables, functions, types), technical comments, commit messages, and PR descriptions must be written in **English**.
- **User-Facing Content:** The application is intended for French-speaking users. All UI copy, labels, validation messages, API error messages, and user-facing database values must be written in **French**.

---

## Database & Drizzle ORM (`packages/db`)

- Never modify PostgreSQL schema directly in the database. Always update the Drizzle schema files in `packages/db/schema`.
- Generate and verify migration files before opening a PR :
```powershell
pnpm db:generate
```

---

## Data Validation (`packages/validation`)

All request bodies, query params, and form inputs must be validated using Zod schemas defined in `packages/validation` to ensure consistency between Web, Mobile, and API routes.

---

## Styling & UI (`packages/ui`, `apps/nextjs`, `apps/expo`)

- Use **Tailwind CSS / NativeWind** utility classes for layout and styling.
- Reusable visual components intended for both Web and Mobile must reside in `packages/ui`.

---

## Local Setup & Pull Request (PR) Process

1. Install dependencies :
    ```powershell
    pnpm install
    ```
2. Run local development servers :
    ```powershell
    pnpm dev
    ```
3. Before opening a PR :
      - Ensure all type checks and linting rules pass
      - Target the `dev` **branch** for `feature/fix` PRs
      - Provide a clear, descriptive title (e.g., `feat(api): implement sensor telemetry ingestion route`)
      - Require at least **1 code review approval** prior to merging into `dev` or `main`
