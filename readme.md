# nuhptr

Minimalist editorial portfolio built with **Astro**, **React**, **Tailwind CSS v4**, and embedded **Sanity Studio** (`/studio`), following **MVVM** architecture and **SOLID** principles. The index view adapts an architectural ledger layout with sortable columns (`NAME`, `CLIENT / LOCATION`, `YEAR`), `Projects` / `Collections` tabs, filter controls, live search, desktop hover previews, and a mobile-friendly stacked layout.

## Architecture

| Layer      | Path              | Responsibility                                                                   |
| ---------- | ----------------- | -------------------------------------------------------------------------------- |
| Models     | `src/models/`     | Domain types, `PortfolioRepository` port (DIP), Sanity and fallback repositories |
| ViewModels | `src/viewmodels/` | OCP sort strategies, pure filtering/counting helpers, `PortfolioViewModel`       |
| Views      | `src/views/`      | Layouts, presentational components, and `PortfolioIndexSection` island           |
| Sanity     | `src/sanity/`     | Environment reader, Sanity client/image builder, and document schemas            |
| Pages      | `src/pages/`      | Thin route binders (`/` index and minimal `/projects/[slug]` placeholder)        |
| Styles     | `src/styles/`     | Tailwind CSS v4 `@theme` design tokens                                           |

## Prerequisites

- **Bun** (`>= 1.3`)
- **Node.js** (`>= 26.0.0`)
- A **Sanity** project (optional during local UI development — the app falls back to sample portfolio records until `PUBLIC_SANITY_PROJECT_ID` is configured)

## Environment Setup (`varlock`)

Inspect `.env.schema` for required variables. Create a local `.env` (gitignored) with your Sanity credentials:

```bash
PUBLIC_SANITY_PROJECT_ID=your_project_id
PUBLIC_SANITY_DATASET=production
PUBLIC_SANITY_API_VERSION=2025-01-01
```

## Commands

```bash
bun install             # Install dependencies
bun run dev             # Start Astro dev server (Studio at /studio)
bun run check           # Run astro check and TypeScript verification
bun run build           # Build production site
bun run preview         # Preview built output locally
bun run format          # Format code with Prettier
bun run security:audit  # Audit dependencies with Bun
```
