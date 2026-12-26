import type { PortfolioFilterState, PortfolioProject } from "@models/portfolio.model";
import { sortProjects } from "./portfolio-sort.strategy";

/**
 * Checks whether a project matches the current search text across key fields.
 */
function matchesSearchQuery(project: PortfolioProject, searchQuery: string): boolean {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  if (!normalizedQuery) {
    return true;
  }

  return (
    project.title.toLowerCase().includes(normalizedQuery) ||
    project.clientLocation.toLowerCase().includes(normalizedQuery) ||
    project.year.toLowerCase().includes(normalizedQuery) ||
    project.category.toLowerCase().includes(normalizedQuery) ||
    project.discipline.toLowerCase().includes(normalizedQuery) ||
    project.role.toLowerCase().includes(normalizedQuery) ||
    project.techStack.some((tool) => tool.toLowerCase().includes(normalizedQuery)) ||
    project.deliverables.some((item) => item.toLowerCase().includes(normalizedQuery))
  );
}

/**
 * Applies search, category, year, collection, and sort rules to a project list.
 */
export function filterAndSortProjects(
  projects: PortfolioProject[],
  filterState: PortfolioFilterState,
): PortfolioProject[] {
  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      !filterState.selectedCategory || project.category === filterState.selectedCategory;
    const matchesYear =
      !filterState.selectedYear || project.year === filterState.selectedYear;
    const matchesCollection =
      !filterState.selectedCollectionSlug ||
      project.collectionSlug === filterState.selectedCollectionSlug;

    return (
      matchesCategory &&
      matchesYear &&
      matchesCollection &&
      matchesSearchQuery(project, filterState.searchQuery)
    );
  });

  return sortProjects(filteredProjects, filterState.sortField, filterState.sortDirection);
}

/**
 * Extracts unique project categories sorted alphabetically for filter controls.
 */
export function extractUniqueCategories(projects: PortfolioProject[]): string[] {
  return [...new Set(projects.map((project) => project.category))].sort();
}

/**
 * Extracts unique project years ordered newest first for filter controls.
 */
export function extractUniqueYears(projects: PortfolioProject[]): string[] {
  return [...new Set(projects.map((project) => project.year))].sort(
    (firstYear, secondYear) => secondYear.localeCompare(firstYear),
  );
}

/**
 * Counts active discrete filters (category, year, and collection selection).
 */
export function countActiveFilters(filterState: PortfolioFilterState): number {
  let activeCount = 0;
  if (filterState.selectedCategory) activeCount += 1;
  if (filterState.selectedYear) activeCount += 1;
  if (filterState.selectedCollectionSlug) activeCount += 1;
  return activeCount;
}
