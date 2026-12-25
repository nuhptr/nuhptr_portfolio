import type {
  PortfolioFilterState,
  PortfolioProject,
  SortField,
} from "@models/portfolio.model";
import { ProjectTableHeader } from "./ProjectTableHeader";
import { ProjectTableRow } from "./ProjectTableRow";

interface ProjectLedgerListProperties {
  projects: PortfolioProject[];
  filterState: PortfolioFilterState;
  onToggleSort: (targetField: SortField) => void;
  onChangeSearch: (searchQuery: string) => void;
}

/**
 * Combines the sortable ledger header, project rows, and empty state on the homepage.
 */
export function ProjectLedgerList({
  projects,
  filterState,
  onToggleSort,
  onChangeSearch,
}: ProjectLedgerListProperties) {
  return (
    <section id="projects" className="pt-2">
      <ProjectTableHeader
        sortField={filterState.sortField}
        sortDirection={filterState.sortDirection}
        searchQuery={filterState.searchQuery}
        onToggleSort={onToggleSort}
        onChangeSearch={onChangeSearch}
      />
      {projects.length > 0 ? (
        <ul>
          {projects.map((project) => (
            <ProjectTableRow key={project.identifier} project={project} />
          ))}
        </ul>
      ) : (
        <p className="text-ink-muted px-5 py-12 text-sm sm:px-8 lg:px-10">
          No projects match the current search or filter criteria.
        </p>
      )}
    </section>
  );
}
