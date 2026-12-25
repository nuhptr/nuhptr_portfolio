import type { PortfolioCollection, PortfolioProject } from "./portfolio.model";

/**
 * Defines the data-access contract for loading portfolio projects and collections.
 * High-level ViewModels depend on this abstraction rather than a concrete backend.
 */
export interface PortfolioRepository {
  /**
   * Retrieves all published portfolio projects.
   */
  getProjects(): Promise<PortfolioProject[]>;

  /**
   * Retrieves all published portfolio collections ordered for display.
   */
  getCollections(): Promise<PortfolioCollection[]>;

  /**
   * Retrieves a single portfolio project by its URL slug, or null if absent.
   */
  getProjectBySlug(slug: string): Promise<PortfolioProject | null>;
}
