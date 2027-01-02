/**
 * Represents a single inline text span inside a Sanity Portable Text block.
 */
export interface PortableTextSpan {
  _key?: string;
  _type: "span";
  text: string;
  marks?: string[];
}

/**
 * Represents a structured Portable Text block returned by Sanity CMS.
 */
export interface PortableTextBlock {
  _key?: string;
  _type: "block";
  style?: "normal" | "h2" | "h3" | "blockquote";
  listItem?: "bullet" | "number";
  children?: PortableTextSpan[];
}

/**
 * Represents a published blog article displayed on the Blog index and detail pages.
 */
export interface BlogPost {
  identifier: string;
  title: string;
  slug: string;
  category: string;
  publishedAt: string;
  readingTime: string;
  authorName: string;
  excerpt: string;
  keyTakeaways: string[];
  body: PortableTextBlock[];
  coverImageUrl: string;
  coverImageAlt: string;
  featured: boolean;
}
