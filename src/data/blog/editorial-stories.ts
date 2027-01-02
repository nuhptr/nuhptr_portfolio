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
const WORDS_PER_MINUTE = 200;

/**
 * Estimates article reading time dynamically from the total word count of its Portable Text blocks.
 */
function calculateReadingTime(blocks: readonly PortableTextBlock[]): string {
  const totalWords = blocks.reduce((wordSum, block) => {
    const blockText = (block.children ?? []).map((span) => span.text).join(" ");
    const wordsInBlock = blockText.trim().split(/\s+/).filter(Boolean).length;
    return wordSum + wordsInBlock;
  }, 0);

  const estimatedMinutes = Math.max(1, Math.ceil(totalWords / WORDS_PER_MINUTE));
  return `${estimatedMinutes} min read`;
}

/**
 * Enriches short Sanity placeholder articles with full-length 5W+1H narratives
 * and always computes reading time dynamically from the final article body.
 */
export function enrichBlogStoryIfShort(post: BlogPost): BlogPost {
  const resolvedBody =
    post.body.length >= MINIMUM_FULL_STORY_BLOCK_COUNT
      ? post.body
      : (ENRICHED_STORIES_BY_SLUG[post.slug]?.body ?? post.body);

  return {
    ...post,
    body: resolvedBody,
    readingTime: calculateReadingTime(resolvedBody),
  };
}
