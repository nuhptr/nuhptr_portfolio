import type {
  NavigationColumn,
  PortfolioCollection,
  PortfolioProject,
} from "@models/portfolio.model";
import { usePortfolioIndex } from "@viewmodels/usePortfolioIndex";
import { CollectionsList } from "@views/components/CollectionsList";
import { FilterDrawer } from "@views/components/FilterDrawer";
import { ProjectLedgerList } from "@views/components/ProjectLedgerList";
import { ProjectsToolbar } from "@views/components/ProjectsToolbar";
import { SiteHeader } from "@views/components/SiteHeader";

interface PortfolioIndexSectionProperties {
  brandName: string;
  navigationColumns: NavigationColumn[];
  projects: PortfolioProject[];
  collections: PortfolioCollection[];
  years: string[];
}

/**
 * Renders the interactive Populous-inspired projects ledger, tabs, and filters.
 */
export function PortfolioIndexSection({
  brandName,
  navigationColumns,
  projects,
  collections,
  years,
}: PortfolioIndexSectionProperties) {
  const indexController = usePortfolioIndex(projects);

  return (
    <div className="bg-canvas text-ink min-h-screen pb-20">
      <SiteHeader
        brandName={brandName}
        columns={navigationColumns}
        activeTab={indexController.activeTab}
        onSelectTab={indexController.setActiveTab}
      />
      <main>
        <ProjectsToolbar
          activeTab={indexController.activeTab}
          projectCount={indexController.visibleProjects.length}
          collectionCount={collections.length}
          activeFilterCount={indexController.activeFilterCount}
          isFilterOpen={indexController.isFilterOpen}
          onSelectTab={indexController.setActiveTab}
          onToggleFilters={indexController.toggleFilters}
        />
        <FilterDrawer
          isOpen={indexController.isFilterOpen}
          categories={indexController.availableCategories}
          years={years}
          collections={collections}
          selectedCategory={indexController.filterState.selectedCategory}
          selectedYear={indexController.filterState.selectedYear}
          selectedCollectionSlug={indexController.filterState.selectedCollectionSlug}
          onSelectCategory={(category) =>
            indexController.updateFilterField("selectedCategory", category)
          }
          onSelectYear={(year) => indexController.updateFilterField("selectedYear", year)}
          onSelectCollection={(collectionSlug) =>
            indexController.updateFilterField("selectedCollectionSlug", collectionSlug)
          }
          onResetFilters={indexController.resetFilters}
        />
        {indexController.activeTab === "projects" ? (
          <ProjectLedgerList
            projects={indexController.visibleProjects}
            filterState={indexController.filterState}
            onToggleSort={indexController.toggleSort}
            onChangeSearch={(searchQuery) =>
              indexController.updateFilterField("searchQuery", searchQuery)
            }
          />
        ) : (
          <section id="collections" className="pt-2">
            <CollectionsList
              collections={collections}
              projects={projects}
              onSelectCollection={indexController.selectCollection}
            />
          </section>
        )}
      </main>
    </div>
  );
}
