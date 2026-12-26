import type { BlogPost } from "@models/blog.model";
import type { BlogRepository } from "@models/blog-repository.port";

/**
 * Coordinates blog article presentation through an injected BlogRepository (DIP).
 */
export class BlogPresenter {
  /**
   * Initializes the Presenter with an abstract BlogRepository implementation.
   */
  public constructor(private readonly blogRepository: BlogRepository) {}

  /**
   * Loads all published blog posts for the Blog index view.
   */
  public async presentPosts(): Promise<BlogPost[]> {
    return this.blogRepository.getPosts();
  }

  /**
   * Loads a single blog article matching the supplied URL slug.
   */
  public async presentPostDetail(slug: string): Promise<BlogPost | null> {
    return this.blogRepository.getPostBySlug(slug);
  }
}

/**
 * Factory creating a BlogPresenter bound to the supplied repository port.
 */
export function createBlogPresenter(blogRepository: BlogRepository): BlogPresenter {
  return new BlogPresenter(blogRepository);
}
