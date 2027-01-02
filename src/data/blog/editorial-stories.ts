import type { BlogPost, PortableTextBlock } from "@models/blog/blog";
import { DESIGN_SYSTEMS_STORY } from "./story-design-systems";
import { FINTECH_ONBOARDING_STORY } from "./story-fintech-onboarding";
import { MINIMALIST_PORTFOLIO_STORY } from "./story-minimalist-portfolio";

interface EnrichedBlogStory {
  readingTime: string;
  body: PortableTextBlock[];
}

const ENRICHED_STORIES_BY_SLUG: Record<string, EnrichedBlogStory> = {
  "minimalist-portfolio-astro-sanity-mvvm": MINIMALIST_PORTFOLIO_STORY,
  "reducing-drop-off-fintech-onboarding": FINTECH_ONBOARDING_STORY,
  "scaling-multi-brand-design-systems": DESIGN_SYSTEMS_STORY,
};

const MINIMUM_FULL_STORY_BLOCK_COUNT = 12;

/**
 * Enriches short Sanity placeholder articles with full-length 5W+1H storytelling
 * narratives while deferring automatically once a longer body is published in Sanity.
 */
export function enrichBlogStoryIfShort(post: BlogPost): BlogPost {
  if (post.body.length >= MINIMUM_FULL_STORY_BLOCK_COUNT) {
    return post;
  }

  const enrichedStory = ENRICHED_STORIES_BY_SLUG[post.slug];
  if (!enrichedStory) {
    return post;
  }

  return {
    ...post,
    readingTime: enrichedStory.readingTime,
    body: enrichedStory.body,
  };
}
