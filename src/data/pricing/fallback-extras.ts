import type {
  PricingAddonService,
  PricingMentorshipOffer,
  PricingProcessStep,
} from "@models/pricing/pricing";

export { FREELANCE_PRICING_FAQS } from "./fallback-faqs";

/**
 * Modular freelance add-on services available standalone or alongside core engagements.
 */
export const FREELANCE_PRICING_ADDONS: readonly PricingAddonService[] = [
  {
    identifier: "addon-landing-page-astro",
    title: "Landing Page Design & Astro Build",
    scope:
      "High-converting responsive landing page designed in Figma and shipped in production-ready Astro + Tailwind CSS.",
    priceIdr: "Rp 5.500.000",
    priceUsd: "$650",
    turnaround: "1–2 Weeks",
  },
  {
    identifier: "addon-investor-pitch-deck",
    title: "Investor Pitch Deck Design",
    scope:
      "Narrative restructuring and cohesive visual slide system (12–16 slides) tailored for seed or Series A fundraising.",
    priceIdr: "Rp 3.500.000",
    priceUsd: "$400",
    turnaround: "5–7 Days",
  },
  {
    identifier: "addon-fundraising-prototype",
    title: "Clickable Fundraising Prototype",
    scope:
      "Interactive Figma prototype of your core product vision built to win seed or Series A investor conviction.",
    priceIdr: "Rp 3.000.000",
    priceUsd: "$350",
    turnaround: "3–5 Days",
  },
];

/**
 * Affordable 1-on-1 live session offer for portfolio teardowns, UX critique, and career guidance.
 */
export const FREELANCE_PRICING_MENTORSHIP: PricingMentorshipOffer = {
  title: "1-on-1 UX, Portfolio & Career Session",
  tagline:
    "Affordable 45-minute live session for designers, students, or solo founders needing direct portfolio teardown, UX critique, or career guidance.",
  priceIdr: "Rp 250.000",
  priceUsd: "$25",
  duration: "45 Min · Google Meet + Recording",
  ctaLabel: "Book 1-on-1",
};

/**
 * Four-stage collaboration workflow from initial scoping through production handoff.
 */
export const FREELANCE_PRICING_PROCESS_STEPS: readonly PricingProcessStep[] = [
  {
    stepNumber: "01",
    title: "Discovery & Scope",
    detail:
      "Align on product goals, constraints, timeline, and measurable deliverables before locking a fixed sprint slot.",
  },
  {
    stepNumber: "02",
    title: "Sprint Execution",
    detail:
      "Focused design and systems work delivered in transparent milestones inside shared Figma and Linear workspaces.",
  },
  {
    stepNumber: "03",
    title: "Async Review",
    detail:
      "Loom walkthroughs and structured feedback rounds keep momentum high across Jakarta, Europe, and US timezones.",
  },
  {
    stepNumber: "04",
    title: "Handoff & Support",
    detail:
      "Clean design tokens, component documentation, and engineering QA support so implementation matches intent.",
  },
];
