import type { SortDirection, SortField } from "@models/portfolio.model";
import { ArrowDown, ArrowUp, Search } from "lucide-react";

interface ProjectTableHeaderProperties {
  sortField: SortField;
  sortDirection: SortDirection;
  searchQuery: string;
  onToggleSort: (targetField: SortField) => void;
  onChangeSearch: (nextQuery: string) => void;
}

const SORT_COLUMNS: { field: SortField; label: string; spanClass: string }[] = [
  { field: "name", label: "NAME", spanClass: "md:col-span-6" },
  { field: "clientLocation", label: "CLIENT / LOCATION", spanClass: "md:col-span-3" },
  { field: "year", label: "YEAR", spanClass: "md:col-span-1" },
];

/**
 * Renders sortable column headers and inline search on desktop, plus a mobile-friendly bar.
 */
export function ProjectTableHeader({
  sortField,
  sortDirection,
  searchQuery,
  onToggleSort,
  onChangeSearch,
}: ProjectTableHeaderProperties) {
  const renderSortIcon = (targetField: SortField) => {
    const isActive = sortField === targetField;
    if (isActive && sortDirection === "descending") {
      return <ArrowUp className="size-3 shrink-0 text-ink" strokeWidth={1.75} />;
    }
    return (
      <ArrowDown
        className={`size-3 shrink-0 ${isActive ? "text-ink" : "text-ink-subtle"}`}
        strokeWidth={1.75}
      />
    );
  };

  return (
    <div className="px-5 pt-4 pb-3 sm:px-8 lg:px-10">
      <div className="hidden items-center gap-4 md:grid md:grid-cols-12">
        {SORT_COLUMNS.map((column) => (
          <button
            key={column.field}
            type="button"
            onClick={() => onToggleSort(column.field)}
            className={`${column.spanClass} inline-flex items-center gap-1 text-left font-mono text-[11px] font-medium tracking-wider text-ink uppercase transition-opacity hover:opacity-60`}
          >
            <span>{column.label}</span>
            {renderSortIcon(column.field)}
          </button>
        ))}

        <label className="md:col-span-2 flex items-center justify-end gap-1.5 border-b border-transparent focus-within:border-ink">
          <input
            type="search"
            value={searchQuery}
            onChange={(changeEvent) => onChangeSearch(changeEvent.target.value)}
            placeholder="SEARCH"
            aria-label="Search projects"
            className="w-full max-w-28 bg-transparent text-right font-mono text-[11px] tracking-wider text-ink uppercase placeholder:text-ink outline-none"
          />
          <Search className="size-3 shrink-0 text-ink" strokeWidth={1.75} />
        </label>
      </div>

      <div className="flex flex-col gap-3 md:hidden">
        <label className="flex items-center gap-2 border-b border-hairline pb-2 focus-within:border-ink">
          <Search className="size-3.5 shrink-0 text-ink-muted" strokeWidth={1.75} />
          <input
            type="search"
            value={searchQuery}
            onChange={(changeEvent) => onChangeSearch(changeEvent.target.value)}
            placeholder="Search projects..."
            aria-label="Search projects"
            className="w-full bg-transparent text-sm text-ink placeholder:text-ink-subtle outline-none"
          />
        </label>
        <div className="flex items-center gap-4">
          {SORT_COLUMNS.map((column) => (
            <button
              key={column.field}
              type="button"
              onClick={() => onToggleSort(column.field)}
              className="inline-flex items-center gap-1 text-[10px] font-medium tracking-wider text-ink-muted uppercase"
            >
              <span className={sortField === column.field ? "text-ink" : ""}>
                {column.label}
              </span>
              {renderSortIcon(column.field)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
