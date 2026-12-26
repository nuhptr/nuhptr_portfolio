import type { PortfolioCollection, PortfolioProject } from "@models/portfolio.model";
import type { PortfolioRepository } from "@models/portfolio-repository.port";
import { extractUniqueCategories, extractUniqueYears } from "./portfolio-filter.service";

/**
 * Represents the presentation state passed from Astro routes into portfolio views.
 */
export interface PortfolioIndexPresentation {
  projects: PortfolioProject[];
  collections: PortfolioCollection[];
  categories: string[];
  years: string[];
}

/**
 * Coordinates portfolio data retrieval and derived filter facets via an injected repository.
 */
export class PortfolioPresenter {
  /**
   * Constructs the Presenter with an abstract PortfolioRepository implementation (DIP).
   */
  public constructor(private readonly portfolioRepository: PortfolioRepository) {}

  /**
   * Loads projects, collections, and derived facet lists for the index view.
   */
  public async presentIndex(): Promise<PortfolioIndexPresentation> {
    const [projects, collections] = await Promise.all([
      this.portfolioRepository.getProjects(),
      this.portfolioRepository.getCollections(),
    ]);

    return {
      projects,
      collections,
      categories: extractUniqueCategories(projects),
      years: extractUniqueYears(projects),
    };
  }

  /**
   * Loads a single project record by URL slug.
   */
  public async presentProjectDetail(slug: string): Promise<PortfolioProject | null> {
    return this.portfolioRepository.getProjectBySlug(slug);
  }
}

/**
 * Factory creating a PortfolioPresenter bound to the supplied repository port.
 */
export function createPortfolioPresenter(
  portfolioRepository: PortfolioRepository,
): PortfolioPresenter {
  return new PortfolioPresenter(portfolioRepository);
}
