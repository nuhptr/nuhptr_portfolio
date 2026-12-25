import type { PortfolioCollection, PortfolioProject } from "@models/portfolio.model";

interface CollectionsListProperties {
  collections: PortfolioCollection[];
  projects: PortfolioProject[];
  onSelectCollection: (collectionSlug: string) => void;
}

/**
 * Renders the curated collections index allowing visitors to filter projects by theme.
 */
export function CollectionsList({
  collections,
  projects,
  onSelectCollection,
}: CollectionsListProperties) {
  return (
    <ul className="divide-hairline border-hairline divide-y border-t px-5 sm:px-8 lg:px-10">
      {collections.map((collection) => {
        const matchedCount = projects.filter(
          (project) => project.collectionSlug === collection.slug,
        ).length;

        return (
          <li key={collection.identifier}>
            <button
              type="button"
              onClick={() => onSelectCollection(collection.slug)}
              className="hover:bg-row-hover grid w-full grid-cols-1 gap-2 py-5 text-left transition-colors md:grid-cols-12 md:items-baseline"
            >
              <span className="text-ink text-lg font-normal md:col-span-6">
                {collection.title}
              </span>
              <span className="text-ink-muted text-xs leading-relaxed md:col-span-5">
                {collection.description}
              </span>
              <span className="text-ink text-xs md:col-span-1 md:text-right">
                ({matchedCount})
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
