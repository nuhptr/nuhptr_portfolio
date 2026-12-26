# Agents Guide — `nuhptr`

## Architecture (MVP + SOLID)

This project uses **Astro** with **React** islands, **Tailwind CSS v4**, and embedded **Sanity Studio** (`/studio`), structured with strict **MVP (Model–View–Presenter)** and **SOLID** boundaries:

```text
src/
├── models/       # Pure domain interfaces (*.model.ts) & repository port contracts (*-repository.port.ts)
├── data/         # Concrete Sanity repositories, GROQ queries, mappers, and external data services
├── presenters/   # Presenter classes/factories, reactive island presenter hook, OCP sort & filter services
├── views/
│   ├── layouts/     # Base HTML shells & SEO metadata
│   ├── components/  # Reusable UI components (header, drawer, toolbar, table, forms, widgets)
│   └── sections/    # Page sections composed from components
├── sanity/       # Sanity config, client helpers, and document schemas
├── styles/       # Tailwind CSS v4 (@theme design tokens & .section-defer utility)
├── pages/        # Thin composition roots wiring concrete data repositories into Presenters and Views
└── middleware.ts # OWASP security headers and AI crawler guards on /api/*
```

## Path Aliases (`tsconfig.json`)

- `@data/*` -> `./src/data/*`
- `@models/*` -> `./src/models/*`
- `@presenters/*` -> `./src/presenters/*`
- `@views/*` -> `./src/views/*`
- `@styles/*` -> `./src/styles/*`
- `@sanity/*` -> `./src/sanity/*`

## Coding & Performance Standards

1. **Package Manager**: Always use `bun` (`bun install`, `bun add`, `bun run`).
2. **Environment Variables**: Always manage env variables via `varlock` (`.env.schema`). Never commit `.env` or read secret `.env` files.
3. **File Length**: Keep every hand-written source file `<= 100` lines (`< 120` hard ceiling).
4. **Naming**: Use full, descriptive variable and parameter names (no single-letter or abbreviated names).
5. **Documentation**: Add `/** ... */` JSDoc use-case comments on every function, method, class, interface, component, and Astro frontmatter.
6. **Tailwind CSS v4**: Always use canonical utility classes (no non-canonical arbitrary pixel sizes or deprecated aliases).
7. **Hydration & Media**: Use `client:idle` for above-the-fold islands and `client:visible` for below-the-fold islands; apply `loading="eager" fetchpriority="high"` on primary hero images and `loading="lazy" decoding="async"` on below-the-fold images.

## Verification Commands

```bash
bun run check           # astro check && tsc --noEmit
bun run build           # astro build
bun run format          # prettier --write .
bun run security:audit  # bun audit
```
