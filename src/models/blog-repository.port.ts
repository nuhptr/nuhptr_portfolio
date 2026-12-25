import type { BlogPost } from "./blog.model";

/**
 * Defines the data-access contract for loading blog articles from a CMS backend.
 */
export interface BlogRepository {
  /**
   * Retrieves all published blog posts ordered newest first.
   */
  getPosts(): Promise<BlogPost[]>;

  /**
   * Retrieves a single blog post matching the requested URL slug.
   */
  getPostBySlug(slug: string): Promise<BlogPost | null>;
}
