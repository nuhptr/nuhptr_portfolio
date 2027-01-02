import { createSanityClient } from "@sanity/sanity-client";
import { isSanityConfigured } from "@sanity/sanity-config";
import type { BlogPost } from "@models/blog/blog";
import type { BlogRepository } from "@models/blog/repository";
import {
  BLOG_POSTS_GROQ_QUERY,
  mapSanityBlogPost,
  SINGLE_BLOG_POST_GROQ_QUERY,
  type SanityBlogPostRecord,
} from "./queries";

/**
 * Loads published blog articles exclusively from Sanity CMS.
 */
export class SanityBlogRepository implements BlogRepository {
  /**
   * Fetches all published blog posts from Sanity ordered newest first.
   */
  public async getPosts(): Promise<BlogPost[]> {
    if (!isSanityConfigured()) return [];
    try {
      const records =
        await createSanityClient().fetch<SanityBlogPostRecord[]>(BLOG_POSTS_GROQ_QUERY);
      return (records ?? []).map(mapSanityBlogPost);
    } catch {
      return [];
    }
  }

  /**
   * Fetches a single blog post by slug from Sanity.
   */
  public async getPostBySlug(slug: string): Promise<BlogPost | null> {
    if (!isSanityConfigured()) return null;
    try {
      const record = await createSanityClient().fetch<SanityBlogPostRecord | null>(
        SINGLE_BLOG_POST_GROQ_QUERY,
        { slug },
      );
      return record ? mapSanityBlogPost(record) : null;
    } catch {
      return null;
    }
  }
}
