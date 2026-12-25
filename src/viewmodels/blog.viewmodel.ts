import type { BlogPost } from "@models/blog.model";
import type { BlogRepository } from "@models/blog-repository.port";

/**
 * Coordinates blog article retrieval through an injected BlogRepository (DIP).
 */
export class BlogViewModel {
  /**
   * Initializes the ViewModel with an abstract BlogRepository implementation.
   */
  public constructor(private readonly blogRepository: BlogRepository) {}

  /**
   * Loads all published blog posts for the Blog index page.
   */
  public async loadPosts(): Promise<BlogPost[]> {
    return this.blogRepository.getPosts();
  }

  /**
   * Loads a single blog article matching the supplied URL slug.
   */
  public async loadPostDetail(slug: string): Promise<BlogPost | null> {
    return this.blogRepository.getPostBySlug(slug);
  }
}
