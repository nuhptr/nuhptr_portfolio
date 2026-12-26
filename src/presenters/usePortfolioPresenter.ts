import type {
  PortfolioFilterState,
  PortfolioProject,
  PortfolioTab,
  SortField,
} from "@models/portfolio.model";
import {
  countActiveFilters,
  filterAndSortProjects,
} from "@presenters/portfolio-filter.service";
import { useMemo, useState } from "react";

const INITIAL_FILTER_STATE: PortfolioFilterState = {
  searchQuery: "",
  selectedCategory: "",
  selectedYear: "",
  selectedCollectionSlug: "",
  sortField: "name",
  sortDirection: "ascending",
};

/**
 * Presenter hook managing client-side tab, filter, sort, and search state for the portfolio index.
 */
export function usePortfolioPresenter(projects: PortfolioProject[]) {
  const [activeTab, setActiveTab] = useState<PortfolioTab>("projects");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filterState, setFilterState] =
    useState<PortfolioFilterState>(INITIAL_FILTER_STATE);

  const visibleProjects = useMemo(
    () => filterAndSortProjects(projects, filterState),
    [projects, filterState],
  );
  const availableCategories = useMemo(() => {
    const scopedProjects = filterState.selectedCollectionSlug
      ? projects.filter(
          (project) => project.collectionSlug === filterState.selectedCollectionSlug,
        )
      : projects;
    return [...new Set(scopedProjects.map((project) => project.category))].sort();
  }, [projects, filterState.selectedCollectionSlug]);
  const activeFilterCount = countActiveFilters(filterState);

  const updateFilterField = <FieldKey extends keyof PortfolioFilterState>(
    fieldKey: FieldKey,
    fieldValue: PortfolioFilterState[FieldKey],
  ) => {
    setFilterState((previousState) => ({
      ...previousState,
      [fieldKey]: fieldValue,
      ...(fieldKey === "selectedCollectionSlug" ? { selectedCategory: "" } : {}),
    }));
  };

  const toggleSort = (targetField: SortField) => {
    setFilterState((previousState) => ({
      ...previousState,
      sortField: targetField,
      sortDirection:
        previousState.sortField === targetField &&
        previousState.sortDirection === "ascending"
          ? "descending"
          : "ascending",
    }));
  };

  const selectCollection = (collectionSlug: string) => {
    updateFilterField("selectedCollectionSlug", collectionSlug);
    setActiveTab("projects");
  };

  return {
    activeTab,
    setActiveTab,
    isFilterOpen,
    toggleFilters: () => setIsFilterOpen((previousOpen) => !previousOpen),
    filterState,
    visibleProjects,
    availableCategories,
    activeFilterCount,
    updateFilterField,
    toggleSort,
    selectCollection,
    resetFilters: () => setFilterState(INITIAL_FILTER_STATE),
  };
}
