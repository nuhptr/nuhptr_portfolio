import type { PortfolioProject, SortDirection, SortField } from "@models/portfolio.model";

/**
 * Defines a comparator function used to order two portfolio projects.
 */
export type ProjectComparator = (
  firstProject: PortfolioProject,
  secondProject: PortfolioProject,
) => number;

/**
 * Converts a project year label into a sortable rank so "TBC" groups cleanly.
 */
function parseYearRank(yearLabel: string): number {
  const numericYear = Number.parseInt(yearLabel, 10);
  return Number.isFinite(numericYear) ? numericYear : Number.MAX_SAFE_INTEGER;
}

/**
 * Open/Closed strategy registry mapping each column key to its comparator.
 */
export const PROJECT_SORT_STRATEGIES: Record<SortField, ProjectComparator> = {
  name: (firstProject, secondProject) =>
    firstProject.title.localeCompare(secondProject.title, "en", {
      sensitivity: "base",
    }),
  clientLocation: (firstProject, secondProject) =>
    firstProject.clientLocation.localeCompare(secondProject.clientLocation, "en", {
      sensitivity: "base",
    }),
  year: (firstProject, secondProject) =>
    parseYearRank(firstProject.year) - parseYearRank(secondProject.year),
};

/**
 * Sorts projects according to the active field strategy and direction.
 */
export function sortProjects(
  projects: PortfolioProject[],
  sortField: SortField,
  sortDirection: SortDirection,
): PortfolioProject[] {
  const comparator = PROJECT_SORT_STRATEGIES[sortField];
  const directionMultiplier = sortDirection === "ascending" ? 1 : -1;

  return [...projects].sort(
    (firstProject, secondProject) =>
      comparator(firstProject, secondProject) * directionMultiplier,
  );
}
