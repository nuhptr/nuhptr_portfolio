import type { PortfolioProject } from "@models/portfolio.model";

interface ProjectTableRowProperties {
  project: PortfolioProject;
}

/**
 * Renders one full-bleed ledger row on desktop and a clean stacked list item on mobile.
 */
export function ProjectTableRow({ project }: ProjectTableRowProperties) {
  const isDeprecatedMigration = project.status === "deprecated-migration";

  return (
    <li>
      <a
        href={`/projects/${project.slug}`}
        className="hover:bg-row-hover focus-visible:bg-row-hover block px-5 py-3 transition-colors sm:px-8 md:py-1.5 lg:px-10"
      >
        <div className="hidden items-center gap-4 text-[13px] leading-6 md:grid md:grid-cols-12">
          <span className="text-ink flex min-w-0 items-center gap-2 font-normal md:col-span-6">
            <span className="truncate">{project.title}</span>
            {isDeprecatedMigration && (
              <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] tracking-wider uppercase">
                <span className="border border-amber-700/40 bg-amber-50 px-1.5 py-0.5 leading-none text-amber-900">
                  Deprecated
                </span>
                <span className="border-hairline bg-canvas text-ink-muted border px-1.5 py-0.5 leading-none">
                  On-Migration
                </span>
              </span>
            )}
          </span>
          <span className="text-ink-muted truncate md:col-span-3">
            {project.clientLocation}
          </span>
          <span className="text-ink-muted font-mono text-xs md:col-span-3">
            {project.year}
          </span>
        </div>

        <div className="border-hairline/60 border-b pb-3 md:hidden">
          <div className="flex flex-wrap items-center gap-1.5">
            <p className="text-ink truncate text-sm font-medium">{project.title}</p>
            {isDeprecatedMigration && (
              <span className="inline-flex items-center gap-1 font-mono text-[9px] tracking-wider uppercase">
                <span className="border border-amber-700/40 bg-amber-50 px-1.5 py-0.5 leading-none text-amber-900">
                  Deprecated
                </span>
                <span className="border-hairline text-ink-muted border px-1.5 py-0.5 leading-none">
                  On-Migration
                </span>
              </span>
            )}
          </div>
          <p className="text-ink-muted mt-0.5 truncate text-xs">
            {project.clientLocation} · <span className="font-mono">{project.year}</span>
          </p>
        </div>
      </a>
    </li>
  );
}
