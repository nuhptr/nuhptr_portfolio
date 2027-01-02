import type { PortableTextBlock } from "@models/blog/blog";

/**
 * Helper constructing a Portable Text block with deterministic keys.
 */
function block(
  key: string,
  text: string,
  style: PortableTextBlock["style"] = "normal",
  listItem?: "bullet",
): PortableTextBlock {
  return {
    _key: key,
    _type: "block",
    style,
    listItem,
    children: [{ _key: `${key}-span`, _type: "span", text }],
  };
}

/**
 * Long-form 5W+1H storytelling narrative for the minimalist portfolio architecture essay.
 */
export const MINIMALIST_PORTFOLIO_STORY: {
  readingTime: string;
  body: PortableTextBlock[];
} = {
  readingTime: "6 min read",
  body: [
    block(
      "mp-1",
      "Late one Tuesday evening in Jakarta, I watched a European founder open my old portfolio during a live intro call. The hero animation stuttered for three seconds, a heavy JavaScript bundle delayed the case study grid, and by the time the page settled, we had already lost the calm authority the work itself deserved.",
    ),
    block(
      "mp-2",
      "That single ten-second moment exposed a quiet contradiction most product designers ignore. We spend years advocating for clarity, low cognitive load, and fast time-to-value inside client products—yet our own portfolios often ship as bloated single-page apps packed with gratuitous motion and fragile CMS wiring.",
    ),
    block("mp-h1", "Why Heavy Portfolios Quietly Erode Trust", "h2"),
    block(
      "mp-3",
      "Busy founders, hiring leads, and design directors rarely browse a portfolio linearly. They arrive between meetings on airport Wi-Fi or a split laptop screen, scanning for two signals within thirty seconds: does this designer think systematically, and can they ship work that holds up in production?",
    ),
    block(
      "mp-4",
      "When a portfolio buries real case studies under slow hydration, inconsistent spacing, or generic templates, visitors subconsciously transfer that friction onto how they imagine working with you. Speed and restraint are not stylistic preferences—they are proof of craft.",
    ),
    block(
      "mp-q1",
      "A portfolio should never compete with the work it presents. The interface succeeds the moment the reader forgets the chrome and remembers the thinking.",
      "blockquote",
    ),
    block("mp-h2", "Choosing Astro, Sanity, and a Strict MVP Architecture", "h2"),
    block(
      "mp-5",
      "To rebuild from first principles, I paired Astro 7 static generation with Sanity CMS and a strict Model–View–Presenter architecture. Every route compiles to lean HTML with zero unnecessary client runtime, reserving React islands strictly for moments that genuinely need interactivity—like instant works filtering, currency toggling, and contact briefs.",
    ),
    block(
      "mp-6",
      "Separating domain models, Sanity data repositories, presenters, and passive views solved a second problem that plagues personal sites over time: content rot. Because the views never depend directly on raw CMS shapes, updating a Sanity schema or adding a new freelance pricing tier never triggers a cascade of template rewrites.",
    ),
    block(
      "mp-b1",
      "Pure domain contracts live in models/ with repository ports, keeping presenters decoupled from Sanity or static fallbacks.",
      "normal",
      "bullet",
    ),
    block(
      "mp-b2",
      "Every content surface—projects, study cases, blog essays, and pricing—pulls dynamically from Sanity Studio while preserving safe fallbacks so pages never ship blank.",
      "normal",
      "bullet",
    ),
    block(
      "mp-b3",
      "A three-column Swiss editorial shell anchors identity on the left, calm single-column reading in the center, and predictable navigation on the right.",
      "normal",
      "bullet",
    ),
    block("mp-h3", "What Changed After Shipping Restraint", "h2"),
    block(
      "mp-7",
      "Within the first month of launching the rebuilt site, client conversations shifted noticeably. Instead of asking for a separate PDF deck because the site felt slow or hard to scan, founders arrived on discovery calls already referencing specific case study decisions, pricing scopes, and engineering trade-offs.",
    ),
    block(
      "mp-8",
      "Treating a personal portfolio like a real production product—governed by typography tokens, SOLID boundaries, and sub-second HTML delivery—turns the site itself into your strongest live case study.",
    ),
  ],
};
