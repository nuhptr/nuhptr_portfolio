import type { PortfolioTab } from "@models/portfolio.model";

interface ProjectsToolbarProperties {
  activeTab: PortfolioTab;
  projectCount: number;
  collectionCount: number;
  activeFilterCount: number;
  isFilterOpen: boolean;
  onSelectTab: (nextTab: PortfolioTab) => void;
  onToggleFilters: () => void;
}

/**
 * Renders the oversized Projects display heading, Collections switcher, and Filters trigger.
 */
export function ProjectsToolbar({
  activeTab,
  projectCount,
  collectionCount,
  activeFilterCount,
  isFilterOpen,
  onSelectTab,
  onToggleFilters,
}: ProjectsToolbarProperties) {
  return (
    <section className="px-5 pt-10 pb-8 sm:px-8 sm:pt-14 sm:pb-12 lg:px-10 lg:pt-20">
      <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-12">
        <div className="flex items-start md:col-span-6">
          <button
            type="button"
            onClick={() => onSelectTab("projects")}
            className={`tracking-heading text-left text-5xl leading-none font-normal transition-colors sm:text-7xl lg:text-8xl ${
              activeTab === "projects"
                ? "text-ink"
                : "text-ink-subtle hover:text-ink-muted"
            }`}
          >
            Projects
          </button>
          <span className="text-ink mt-1 ml-1.5 font-mono text-[11px] font-medium sm:text-xs">
            ({projectCount})
          </span>
        </div>

        <div className="flex items-baseline justify-between gap-4 md:col-span-6 md:pb-2">
          <button
            type="button"
            onClick={() => onSelectTab("collections")}
            className={`tracking-heading text-xl font-normal transition-colors sm:text-2xl ${
              activeTab === "collections"
                ? "text-ink underline underline-offset-8"
                : "text-ink-subtle hover:text-ink"
            }`}
          >
            Collections
            <span className="ml-1 align-super font-mono text-[10px]">
              ({collectionCount})
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleFilters}
            aria-expanded={isFilterOpen}
            className="text-ink inline-flex items-start text-base font-normal tracking-tight transition-opacity hover:opacity-60 sm:text-lg"
          >
            <span>Filters</span>
            <span className="ml-0.5 font-mono text-[10px] font-medium">
              ({activeFilterCount})
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
