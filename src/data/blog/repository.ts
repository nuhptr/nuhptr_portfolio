import { createSanityClient } from "@sanity/sanity-client";
import { isSanityConfigured } from "@sanity/sanity-config";
import type { BlogPost } from "@models/blog/blog";
import type { BlogRepository } from "@models/blog/repository";
import { enrichBlogStoryIfShort } from "./editorial-stories";
import {
  BLOG_POSTS_GROQ_QUERY,
  mapSanityBlogPost,
  SINGLE_BLOG_POST_GROQ_QUERY,
  type SanityBlogPostRecord,
} from "./queries";

/**
 * Loads published blog articles from Sanity CMS, enriching short placeholder bodies
 * with full-length 5W+1H storytelling narratives until expanded in Sanity Studio.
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
      return (records ?? []).map((record) =>
        enrichBlogStoryIfShort(mapSanityBlogPost(record)),
      );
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
      return record ? enrichBlogStoryIfShort(mapSanityBlogPost(record)) : null;
    } catch {
      return null;
    }
  }
}
