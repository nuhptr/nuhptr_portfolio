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
 * Long-form 5W+1H storytelling narrative for the multi-brand design systems essay.
 */
export const DESIGN_SYSTEMS_STORY: {
  readingTime: string;
  body: PortableTextBlock[];
} = {
  readingTime: "6 min read",
  body: [
    block(
      "ds-1",
      "When I joined a multi-brand enterprise group in Jakarta to mentor their design systems initiative, four product squads were shipping parallel apps under the same corporate roof—yet every team maintained its own buttons, spacing scales, and modal rules. A simple checkout adjustment that should have taken two days routinely stretched into three weeks of visual QA.",
    ),
    block(
      "ds-2",
      "Engineers were frustrated by inconsistent Figma files, designers felt boxed in by rigid guidelines, and product managers saw design system work as a luxury that slowed roadmap delivery. The real issue was never a lack of components—it was the absence of a shared contract between brand expression and structural architecture.",
    ),
    block("ds-h1", "Separating Brand Expression from Structural Primitives", "h2"),
    block(
      "ds-3",
      "Most multi-brand systems collapse because they bind visual identity directly to raw component code. The moment a sister brand needs a warmer palette, tighter typography, or denser data tables, teams detach components and fork the library.",
    ),
    block(
      "ds-q1",
      "A design system only accelerates delivery when squads feel empowered to ship faster with it than without it.",
      "blockquote",
    ),
    block("ds-h2", "Token Architecture and Lightweight Governance", "h2"),
    block(
      "ds-4",
      "Working directly with lead frontend engineers and squad designers over eight weeks, we restructured the library around a strict three-tier semantic token model and replaced heavy committee reviews with lightweight weekly office hours.",
    ),
    block(
      "ds-b1",
      "Separated primitive values, semantic role tokens (surface, ink, hairline, accent), and brand-specific overrides so switching themes requires zero component rewrites.",
      "normal",
      "bullet",
    ),
    block(
      "ds-b2",
      "Aligned Figma variable names one-to-one with Tailwind CSS and TypeScript design tokens so engineers inspect intent rather than guessing hex codes.",
      "normal",
      "bullet",
    ),
    block(
      "ds-b3",
      "Introduced a clear contribution path: squads build experimental patterns locally first, and only promote battle-tested components into the shared core.",
      "normal",
      "bullet",
    ),
    block("ds-h3", "Velocity Without Sacrificing Craft", "h2"),
    block(
      "ds-5",
      "Within one quarter, design-to-engineering handoff cycles dropped by over 60% and new brand launches stopped requiring a ground-up UI rebuild. When governance respects real delivery pressure, the system stops being a policing tool and becomes the fastest path to production.",
    ),
  ],
};
