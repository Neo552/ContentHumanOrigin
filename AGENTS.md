# Repository Guidelines

## Project Structure & Module Organization
Work inside `client/`, which houses the full-stack Next.js app. Key directories include `src/app/` for routed UI (localized via `[locale]/` folders), `src/actions/` for server actions, `src/components/` for reusable React pieces, and `src/lib/` plus `src/types/` for shared utilities and type definitions. Internationalization strings live in `messages/{de,en}.json`. Database assets sit under `prisma/`, where `schema.prisma` defines models and `migrations/` captures schema changes. Static assets belong in `public/`. Avoid committing generated artifacts such as `.next/` or the SQLite files under `prisma/database/`.

## Build, Test, and Development Commands
Run `npm install` once in `client/`. Use `npm run dev` for the local server at http://localhost:3000 (switch locales with `/de` or `/en`). Ship-ready bundles come from `npm run build` followed by `npm start`. Execute `npm run lint` before opening a PR to enforce Next.js and TypeScript rules. Database workflows: `npx prisma generate` refreshes the Prisma client, `npx prisma migrate dev --name <migration>` applies schema updates, and `npx prisma studio` opens a local data browser.

## Coding Style & Naming Conventions
Favor TypeScript-first development; new files should use `.ts` or `.tsx`. Components and server actions are PascalCase, hooks and util helpers use camelCase, and route segments follow kebab-case to match existing paths. ESLint inherits from `next/core-web-vitals`; resolve warnings rather than suppressing them. Tailwind CSS 4 provides styling—layer utility classes logically and keep custom CSS to a minimum. Default formatting is two-space indentation; align imports by purpose (React, Next.js, local).

## Testing Guidelines
Automated tests are not yet established. When adding critical logic (e.g., server actions or Prisma access), pair it with lightweight smoke coverage—prefer colocated test files (e.g., `component.test.tsx`) or integration checks triggered via CI once available. Always run `npm run lint` after making structural changes, and verify form flows manually in both supported locales.

## Commit & Pull Request Guidelines
This snapshot lacks repository history, so keep commits scoped, written in imperative mood (e.g., `Add creator profile wizard`), and include relevant file or migration notes in the body. Pull requests should describe motivation, summarize UI/API changes, list manual or automated checks performed, and highlight impacts on translations or database schema. Attach screenshots or recordings for UI updates and reference related issues when applicable.

## Database & Environment Notes
Environment variables reside in `client/.env` (copy from `.env.example`). SQLite is the default via `DATABASE_URL`; regenerate Prisma types after editing `schema.prisma`. Check new migrations into version control, but exclude the generated database files. Treat application secrets (Stripe, auth) as required before deploying to shared environments.
