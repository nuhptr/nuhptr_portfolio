# Agents Guide — `nuhptr_portfolio`

## Architecture (MVVM + SOLID)

This project uses **Astro** with **React** islands, **Tailwind CSS v4**, and embedded **Sanity Studio** (`/studio`), structured with strict **MVVM** and **SOLID** boundaries:

```text
src/
├── models/       # Domain interfaces, repository ports (DIP), Sanity & fallback repos
├── viewmodels/   # Pure filtering, OCP sorting strategies, and PortfolioViewModel
├── views/
│   ├── layouts/     # Base HTML shells & SEO metadata
│   ├── components/  # Reusable UI components (header, drawer, toolbar, table, preview)
│   └── sections/    # Interactive section islands composed from components
├── sanity/       # Sanity config, client helpers, and schemas (project, collection)
├── styles/       # Tailwind CSS v4 (@theme design tokens)
├── pages/        # Thin composition roots wiring ViewModels to Views
└── middleware.ts # OWASP security headers and AI crawler guards on /api/*
```

## Coding Standards

1. **Package Manager**: Always use `bun` (`bun install`, `bun add`, `bun run`).
2. **Environment Variables**: Always manage env variables via `varlock` (`.env.schema`). Never commit `.env` or read secret `.env` files.
3. **File Length**: Keep every hand-written source file strictly under 100 lines (`< 100` lines).
4. **Naming**: Use full, descriptive variable and parameter names (no single-letter or abbreviated names).
5. **Documentation**: Add `/** ... */` JSDoc use-case comments on every function, method, class, interface, and component.
6. **Tailwind CSS v4**: Always use canonical utility classes (no non-canonical arbitrary pixel sizes or deprecated aliases).
7. **Detail Page**: `src/pages/projects/[slug].astro` is an intentional minimal placeholder until the full detail-page schema is finalized.

## Verification Commands

```bash
bun run check           # astro check && tsc --noEmit
bun run build           # astro build
bun run format          # prettier --write .
bun run security:audit  # bun audit
```
