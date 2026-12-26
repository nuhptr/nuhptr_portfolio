# nuhptr

Minimalist editorial portfolio built with **Astro 7**, **React 19**, **Tailwind CSS v4**, and embedded **Sanity Studio** (`/studio`), following **MVP (Model–View–Presenter)** architecture and **SOLID** principles. The index view adapts an architectural ledger layout with sortable columns (`NAME`, `CLIENT / LOCATION`, `YEAR`), `Projects` / `Collections` tabs, filter controls, live search, and responsive views.

## Architecture

| Layer      | Path              | Responsibility                                                                         |
| ---------- | ----------------- | -------------------------------------------------------------------------------------- |
| Models     | `src/models/`     | Pure domain interfaces (`*.model.ts`) and repository ports (`*-repository.port.ts`)    |
| Data       | `src/data/`       | Sanity CMS repositories, GROQ queries, mappers, and GitHub contributions data service  |
| Presenters | `src/presenters/` | `PortfolioPresenter`, `ProfilePresenter`, `BlogPresenter`, `StudyCasePresenter`, hooks |
| Views      | `src/views/`      | Layouts, presentational components, and interactive React islands                      |
| Sanity     | `src/sanity/`     | Environment reader, Sanity client/image builder, and Studio document schemas           |
| Pages      | `src/pages/`      | Thin route binders wiring `@data/*` repositories into `@presenters/*` and `@views/*`   |
| Styles     | `src/styles/`     | Tailwind CSS v4 `@theme` design tokens and `.section-defer` rendering optimization     |

## Prerequisites

- **Bun** (`>= 1.3`)
- **Node.js** (`>= 26.0.0`)
- A **Sanity** project configured via environment variables (optional during local UI work — repositories degrade gracefully when `PUBLIC_SANITY_PROJECT_ID` is unset)

## Environment Setup (`varlock`)

Inspect `.env.schema` for required variables. Create a local `.env` (gitignored) with your Sanity and optional contact form credentials:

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
