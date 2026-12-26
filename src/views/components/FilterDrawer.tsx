import type { PortfolioCollection } from "@models/portfolio.model";

interface FilterDrawerProperties {
  isOpen: boolean;
  categories: string[];
  years: string[];
  collections: PortfolioCollection[];
  selectedCategory: string;
  selectedYear: string;
  selectedCollectionSlug: string;
  onSelectCategory: (category: string) => void;
  onSelectYear: (year: string) => void;
  onSelectCollection: (collectionSlug: string) => void;
  onResetFilters: () => void;
}

/**
 * Editorial three-column filter drawer matching the Swiss ledger grid without pill clutter.
 */
export function FilterDrawer({
  isOpen,
  categories,
  years,
  collections,
  selectedCategory,
  selectedYear,
  selectedCollectionSlug,
  onSelectCategory,
  onSelectYear,
  onSelectCollection,
  onResetFilters,
}: FilterDrawerProperties) {
  if (!isOpen) return null;
  const hasSelection = Boolean(
    selectedCategory || selectedYear || selectedCollectionSlug,
  );

  return (
    <div className="border-hairline border-y px-5 py-6 sm:px-8 lg:px-10">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="text-ink-muted font-mono text-[11px] tracking-wider uppercase">
            Collection
          </p>
          <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1.5 text-xs">
            <button
              type="button"
              onClick={() => onSelectCollection("")}
              className={
                !selectedCollectionSlug
                  ? "text-ink underline underline-offset-4"
                  : "text-ink-muted hover:text-ink"
              }
            >
              All
            </button>
            {collections.map((collection) => (
              <button
                key={collection.identifier}
                type="button"
                onClick={() =>
                  onSelectCollection(
                    selectedCollectionSlug === collection.slug ? "" : collection.slug,
                  )
                }
                className={
                  selectedCollectionSlug === collection.slug
                    ? "text-ink underline underline-offset-4"
                    : "text-ink-muted hover:text-ink"
                }
              >
                {collection.title}
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-5">
          <p className="text-ink-muted font-mono text-[11px] tracking-wider uppercase">
            Category
          </p>
          <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1.5 text-xs">
            <button
              type="button"
              onClick={() => onSelectCategory("")}
              className={
                !selectedCategory
                  ? "text-ink underline underline-offset-4"
                  : "text-ink-muted hover:text-ink"
              }
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() =>
                  onSelectCategory(selectedCategory === category ? "" : category)
                }
                className={
                  selectedCategory === category
                    ? "text-ink underline underline-offset-4"
                    : "text-ink-muted hover:text-ink"
                }
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 md:col-span-3 md:items-end">
          <div className="w-full md:text-right">
            <p className="text-ink-muted font-mono text-[11px] tracking-wider uppercase">
              Year
            </p>
            <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs md:justify-end">
              <button
                type="button"
                onClick={() => onSelectYear("")}
                className={
                  !selectedYear
                    ? "text-ink underline underline-offset-4"
                    : "text-ink-muted hover:text-ink"
                }
              >
                All
              </button>
              {years.map((yearLabel) => (
                <button
                  key={yearLabel}
                  type="button"
                  onClick={() =>
                    onSelectYear(selectedYear === yearLabel ? "" : yearLabel)
                  }
                  className={
                    selectedYear === yearLabel
                      ? "text-ink underline underline-offset-4"
                      : "text-ink-muted hover:text-ink"
                  }
                >
                  {yearLabel}
                </button>
              ))}
            </div>
          </div>
          {hasSelection && (
            <button
              type="button"
              onClick={onResetFilters}
              className="text-ink-muted hover:text-ink self-start font-mono text-[11px] uppercase underline underline-offset-4 md:self-end"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
