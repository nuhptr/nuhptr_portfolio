import { createSanityClient } from "@sanity/sanity-client";
import { isSanityConfigured } from "@sanity/sanity-config";
import type { PortfolioCollection, PortfolioProject } from "@models/portfolio/portfolio";
import type { PortfolioRepository } from "@models/portfolio/repository";
import { mapSanityProject } from "./mapper";
import {
  COLLECTIONS_GROQ_QUERY,
  PROJECTS_GROQ_QUERY,
  SINGLE_PROJECT_GROQ_QUERY,
  type SanityProjectRecord,
} from "./queries";

/**
 * Loads portfolio projects and collections exclusively from Sanity CMS.
 */
export class SanityPortfolioRepository implements PortfolioRepository {
  /**
   * Fetches all published projects from Sanity, deduplicating accidental duplicate slugs.
   */
  public async getProjects(): Promise<PortfolioProject[]> {
    if (!isSanityConfigured()) return [];
    try {
      const records =
        await createSanityClient().fetch<SanityProjectRecord[]>(PROJECTS_GROQ_QUERY);
      const seenSlugs = new Set<string>();
      return (records ?? []).map(mapSanityProject).filter((project) => {
        if (!project.slug || seenSlugs.has(project.slug)) return false;
        seenSlugs.add(project.slug);
        return true;
      });
    } catch {
      return [];
    }
  }

  /**
   * Fetches all published collections from Sanity.
   */
  public async getCollections(): Promise<PortfolioCollection[]> {
    if (!isSanityConfigured()) return [];
    try {
      return (
        (await createSanityClient().fetch<PortfolioCollection[]>(
          COLLECTIONS_GROQ_QUERY,
        )) ?? []
      );
    } catch {
      return [];
    }
  }

  /**
   * Fetches a single project matching the requested URL slug from Sanity.
   */
  public async getProjectBySlug(slug: string): Promise<PortfolioProject | null> {
    if (!isSanityConfigured()) return null;
    try {
      const record = await createSanityClient().fetch<SanityProjectRecord | null>(
        SINGLE_PROJECT_GROQ_QUERY,
        { slug },
      );
      return record ? mapSanityProject(record) : null;
    } catch {
      return null;
    }
  }
}
