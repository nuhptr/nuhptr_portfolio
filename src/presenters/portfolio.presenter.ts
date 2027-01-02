import type { ProjectCategoryGroup } from "@models/editorial.model";
import type { PortfolioCollection, PortfolioProject } from "@models/portfolio.model";
import type { PortfolioRepository } from "@models/portfolio-repository.port";
import { groupProjectsByEditorialCategory } from "./portfolio-category.helper";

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
 * Represents the categorized editorial presentation state for the home index view.
 */
export interface CategorizedPortfolioPresentation {
  categories: ProjectCategoryGroup[];
  totalProjects: number;
}

/**
 * Coordinates portfolio data retrieval and editorial grouping via an injected repository.
 */
export class PortfolioPresenter {
  /**
   * Constructs the Presenter with an abstract PortfolioRepository implementation (DIP).
   */
  public constructor(private readonly portfolioRepository: PortfolioRepository) {}

  /**
   * Loads projects, collections, and derived facet lists for archive views.
   */
  public async presentIndex(): Promise<PortfolioIndexPresentation> {
    const [projects, collections] = await Promise.all([
      this.portfolioRepository.getProjects(),
      this.portfolioRepository.getCollections(),
    ]);

    const categories = Array.from(
      new Set(projects.map((project) => project.category)),
    ).sort();
    const years = Array.from(new Set(projects.map((project) => project.year))).sort(
      (first, second) => second.localeCompare(first),
    );

    return { projects, collections, categories, years };
  }

  /**
   * Loads all projects grouped into ordered editorial chapters, omitting empty chapters.
   */
  public async presentCategorizedIndex(): Promise<CategorizedPortfolioPresentation> {
    const projects = await this.portfolioRepository.getProjects();
    const categories = groupProjectsByEditorialCategory(projects);

    return {
      categories,
      totalProjects: projects.length,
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
