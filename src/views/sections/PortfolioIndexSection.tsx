import type {
  NavigationColumn,
  PortfolioCollection,
  PortfolioProject,
} from "@models/portfolio.model";
import { usePortfolioPresenter } from "@presenters/usePortfolioPresenter";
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
  const portfolioPresenter = usePortfolioPresenter(projects);

  return (
    <div className="bg-canvas text-ink min-h-screen pb-20">
      <SiteHeader
        brandName={brandName}
        columns={navigationColumns}
        activeTab={portfolioPresenter.activeTab}
        onSelectTab={portfolioPresenter.setActiveTab}
      />
      <main>
        <ProjectsToolbar
          activeTab={portfolioPresenter.activeTab}
          projectCount={portfolioPresenter.visibleProjects.length}
          collectionCount={collections.length}
          activeFilterCount={portfolioPresenter.activeFilterCount}
          isFilterOpen={portfolioPresenter.isFilterOpen}
          onSelectTab={portfolioPresenter.setActiveTab}
          onToggleFilters={portfolioPresenter.toggleFilters}
        />
        <FilterDrawer
          isOpen={portfolioPresenter.isFilterOpen}
          categories={portfolioPresenter.availableCategories}
          years={years}
          collections={collections}
          selectedCategory={portfolioPresenter.filterState.selectedCategory}
          selectedYear={portfolioPresenter.filterState.selectedYear}
          selectedCollectionSlug={portfolioPresenter.filterState.selectedCollectionSlug}
          onSelectCategory={(category) =>
            portfolioPresenter.updateFilterField("selectedCategory", category)
          }
          onSelectYear={(year) =>
            portfolioPresenter.updateFilterField("selectedYear", year)
          }
          onSelectCollection={(collectionSlug) =>
            portfolioPresenter.updateFilterField("selectedCollectionSlug", collectionSlug)
          }
          onResetFilters={portfolioPresenter.resetFilters}
        />
        {portfolioPresenter.activeTab === "projects" ? (
          <ProjectLedgerList
            projects={portfolioPresenter.visibleProjects}
            filterState={portfolioPresenter.filterState}
            onToggleSort={portfolioPresenter.toggleSort}
            onChangeSearch={(searchQuery) =>
              portfolioPresenter.updateFilterField("searchQuery", searchQuery)
            }
          />
        ) : (
          <section id="collections" className="pt-2">
            <CollectionsList
              collections={collections}
              projects={projects}
              onSelectCollection={portfolioPresenter.selectCollection}
            />
          </section>
        )}
      </main>
    </div>
  );
}
