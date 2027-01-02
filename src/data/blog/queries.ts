import type { SanityImageSource } from "@sanity/image-url";
import { buildSanityImageUrl } from "@sanity/sanity-client";
import type { BlogPost, PortableTextBlock } from "@models/blog/blog";

/**
 * Raw Sanity document shape returned by GROQ blog post queries.
 */
export interface SanityBlogPostRecord {
  _id: string;
  title: string;
  slug: string;
  category: string;
  publishedAt: string;
  readingTime?: string;
  authorName?: string;
  excerpt?: string;
  keyTakeaways?: string[];
  body?: PortableTextBlock[];
  coverImage?: SanityImageSource & { alt?: string };
  featured?: boolean;
}

const BLOG_POST_PROJECTION = `{
  _id,
  title,
  "slug": slug.current,
  category,
  publishedAt,
  readingTime,
  authorName,
  excerpt,
  keyTakeaways,
  body,
  coverImage,
  featured
}`;

/**
 * GROQ query fetching all published blog posts sorted newest first.
 */
export const BLOG_POSTS_GROQ_QUERY = `*[_type == "blogPost"] | order(publishedAt desc, title asc) ${BLOG_POST_PROJECTION}`;

/**
 * GROQ query fetching a single blog post matching the supplied slug parameter.
 */
export const SINGLE_BLOG_POST_GROQ_QUERY = `*[_type == "blogPost" && slug.current == $slug][0] ${BLOG_POST_PROJECTION}`;

/**
 * Formats an ISO date string (e.g. "2026-12-18") into editorial English ("Dec 18, 2026").
 */
function formatEditorialDate(isoDateString: string): string {
  if (!isoDateString) return "";
  const parsedDate = new Date(`${isoDateString}T00:00:00Z`);
  if (Number.isNaN(parsedDate.getTime())) return isoDateString;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsedDate);
}

/**
 * Maps a raw Sanity blog post document into the immutable domain BlogPost type.
 */
export function mapSanityBlogPost(record: SanityBlogPostRecord): BlogPost {
  const coverImageUrl = record.coverImage
    ? buildSanityImageUrl(record.coverImage, 1200)
    : "";

  return {
    identifier: record._id,
    title: record.title,
    slug: record.slug,
    category: record.category,
    publishedAt: formatEditorialDate(record.publishedAt),
    readingTime: record.readingTime ?? "",
    authorName: record.authorName ?? "Adi Nugraha Putra",
    excerpt: record.excerpt ?? "",
    keyTakeaways: record.keyTakeaways ?? [],
    body: record.body ?? [],
    coverImageUrl,
    coverImageAlt: record.coverImage?.alt ?? `${record.title} cover`,
    featured: Boolean(record.featured),
  };
}
