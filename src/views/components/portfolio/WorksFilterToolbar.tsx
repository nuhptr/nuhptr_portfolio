import { applyWorksFilter } from "@presenters/portfolio/works-filter";
import { Check, Search, SlidersHorizontal } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/** Category filter option displayed inside the minimalist filter icon popover. */
export interface CategoryFilterOption {
  readonly slug: string;
  readonly title: string;
  readonly count: number;
}

/** Presentation props for the minimalist Search + Filter icon toolbar on Home. */
interface WorksFilterToolbarProperties {
  readonly categories: readonly CategoryFilterOption[];
  readonly totalProjects: number;
}

/**
 * Minimalist Swiss editorial toolbar combining instant search and an icon-triggered
 * category filter menu delegating DOM filtering to works-filter.presenter.
 */
export function WorksFilterToolbar({
  categories,
  totalProjects,
}: WorksFilterToolbarProperties) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSlug, setSelectedSlug] = useState("all");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(totalProjects);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (pointerEvent: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(pointerEvent.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const updateFilter = (nextQuery: string, nextSlug: string) => {
    setSearchQuery(nextQuery);
    setSelectedSlug(nextSlug);
    setVisibleCount(applyWorksFilter(nextQuery, nextSlug));
  };

  const selectCategory = (slug: string) => {
    updateFilter(searchQuery, slug);
    setIsMenuOpen(false);
  };

  return (
    <>
      <div className="bg-canvas sticky top-0 z-20 -mx-6 -mt-6 flex items-center justify-between gap-3 px-6 pt-4 pb-4 sm:-mx-10 sm:-mt-8 sm:px-10 sm:pt-6 lg:-mx-3 lg:-mt-10 lg:gap-4 lg:px-3 lg:pt-10 xl:-mt-12 xl:pt-12">
        <label className="text-ink-muted focus-within:text-ink flex min-w-0 flex-1 items-center gap-2.5">
          <Search className="size-4 shrink-0" aria-hidden="true" />
          <input
            type="text"
            inputMode="search"
            role="searchbox"
            value={searchQuery}
            onChange={(changeEvent) =>
              updateFilter(changeEvent.target.value, selectedSlug)
            }
            placeholder="Search projects..."
            aria-label="Search projects"
            className="text-ink placeholder:text-ink-subtle w-full bg-transparent text-sm focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => updateFilter("", selectedSlug)}
              className="text-ink-subtle hover:text-ink shrink-0 font-mono text-[11px] tracking-wider uppercase transition-colors"
            >
              Clear search
            </button>
          )}
        </label>

        <div className="flex shrink-0 items-center gap-3">
          <span className="text-ink-subtle font-mono text-[11px] tracking-wider uppercase tabular-nums">
            {visibleCount} projects
          </span>

          <div ref={menuContainerRef} className="relative">
            <button
              type="button"
              onClick={() => setIsMenuOpen((previousState) => !previousState)}
              aria-label="Filter projects by category"
              aria-expanded={isMenuOpen}
              className="text-ink-muted hover:text-ink relative -my-1.5 flex size-8 items-center justify-center transition-colors"
            >
              <SlidersHorizontal className="size-4" aria-hidden="true" />
              {selectedSlug !== "all" && (
                <span
                  aria-hidden="true"
                  className="bg-accent absolute top-1.5 right-1.5 size-1.5 rounded-full"
                />
              )}
            </button>

            {isMenuOpen && (
              <div
                role="menu"
                className="border-hairline bg-canvas absolute right-0 z-30 mt-2 w-60 border py-1.5"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => selectCategory("all")}
                  className="text-ink hover:bg-row-hover/60 flex w-full items-center justify-between px-3.5 py-2 text-left text-xs transition-colors"
                >
                  <span>All Categories</span>
                  {selectedSlug === "all" && <Check className="size-3.5" />}
                </button>
                {categories.map((option) => (
                  <button
                    key={option.slug}
                    type="button"
                    role="menuitem"
                    onClick={() => selectCategory(option.slug)}
                    className="text-ink hover:bg-row-hover/60 flex w-full items-center justify-between px-3.5 py-2 text-left text-xs transition-colors"
                  >
                    <span>{option.title}</span>
                    <span className="text-ink-subtle flex items-center gap-2 font-mono text-[10px]">
                      {option.count}
                      {selectedSlug === option.slug && (
                        <Check className="text-ink size-3.5" />
                      )}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {visibleCount === 0 && (
        <p role="status" className="text-ink-muted py-16 text-sm">
          No projects match your current search or filter.
        </p>
      )}
    </>
  );
}
