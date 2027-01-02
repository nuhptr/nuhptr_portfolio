/**
 * SEO presenter helpers for canonical URL normalization and Schema.org JSON-LD
 * rich snippet builders (FAQPage, BlogPosting, and CreativeWork).
 */
import type { BlogPost } from "@models/blog/blog";
import type { PricingFaqItem } from "@models/pricing/pricing";

/**
 * Normalizes a route pathname against the site origin so canonical tags and
 * sitemap entries stay 100% consistent without trailing-slash mismatches.
 */
export function normalizeCanonicalUrl(pathname: string, siteOrigin: string): string {
  const cleanOrigin = siteOrigin.replace(/\/+$/, "");
  const cleanPath = pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";
  return cleanPath === "/" ? `${cleanOrigin}/` : `${cleanOrigin}${cleanPath}`;
}

/**
 * Builds a Schema.org FAQPage JSON-LD object for Google rich FAQ snippets.
 */
export function buildFaqPageSchema(
  faqs: readonly PricingFaqItem[],
): Record<string, unknown> {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faqItem) => ({
      "@type": "Question",
      name: faqItem.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faqItem.answer,
      },
    })),
  };
}

/**
 * Builds a Schema.org BlogPosting JSON-LD object for editorial article routes.
 */
export function buildBlogPostingSchema(
  post: BlogPost,
  canonicalUrl: string,
  siteOrigin: string,
): Record<string, unknown> {
  const cleanOrigin = siteOrigin.replace(/\/+$/, "");
  return {
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    url: canonicalUrl,
    image: post.coverImageUrl || `${cleanOrigin}/openers/product-design.png`,
    author: { "@id": `${cleanOrigin}/#person` },
    publisher: { "@id": `${cleanOrigin}/#person` },
  };
}

/**
 * Builds a Schema.org CreativeWork JSON-LD object for portfolio project routes.
 */
export function buildCreativeWorkSchema(
  title: string,
  description: string,
  imageUrl: string,
  year: string,
  canonicalUrl: string,
  siteOrigin: string,
): Record<string, unknown> {
  const cleanOrigin = siteOrigin.replace(/\/+$/, "");
  return {
    "@type": "CreativeWork",
    name: title,
    description,
    url: canonicalUrl,
    dateCreated: year || undefined,
    image: imageUrl || `${cleanOrigin}/openers/product-design.png`,
    creator: { "@id": `${cleanOrigin}/#person` },
  };
}
