import type {
  PricingAddonService,
  PricingFaqItem,
  PricingProcessStep,
} from "@models/pricing/pricing";

/**
 * Modular freelance add-on services available standalone or alongside core engagements.
 */
export const FREELANCE_PRICING_ADDONS: readonly PricingAddonService[] = [
  {
    identifier: "addon-landing-page-astro",
    title: "Landing Page Design & Astro Build",
    scope:
      "High-converting responsive landing page designed in Figma and shipped in production-ready Astro + Tailwind CSS.",
    priceIdr: "Rp 9.000.000",
    priceUsd: "$1,100",
    turnaround: "1–2 Weeks",
  },
  {
    identifier: "addon-investor-pitch-deck",
    title: "Investor Pitch Deck Design",
    scope:
      "Narrative restructuring and cohesive visual slide system (12–16 slides) tailored for seed or Series A fundraising.",
    priceIdr: "Rp 6.500.000",
    priceUsd: "$750",
    turnaround: "5–7 Days",
  },
  {
    identifier: "addon-fundraising-prototype",
    title: "Clickable Fundraising Prototype",
    scope:
      "Interactive Figma prototype of your core product vision built to win seed or Series A investor conviction.",
    priceIdr: "Rp 8.500.000",
    priceUsd: "$750",
    turnaround: "1 Week",
  },
];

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

/**
 * Concise answers to common client questions covering invoicing, revisions, and IP ownership.
 */
export const FREELANCE_PRICING_FAQS: readonly PricingFaqItem[] = [
  {
    question: "How do payment terms and currency invoicing work?",
    answer:
      "Invoices can be settled in IDR (local bank transfer) or USD (Wise / international wire). Fixed-scope sprints require 50% upfront to reserve your slot and 50% upon final handoff; retainers are billed monthly in advance.",
  },
  {
    question: "How many revision rounds are included?",
    answer:
      "Each fixed-scope engagement includes two structured revision cycles per milestone. Because we align on flows and direction early via async Loom reviews, surprises are rare.",
  },
  {
    question: "How do we communicate across different timezones?",
    answer:
      "Based in Jakarta (WIB / UTC+7), I work async-first with global remote teams via Slack, Linear, and Loom, paired with overlapping weekly sync windows for APAC, EU, and US teams.",
  },
  {
    question: "Who owns the Figma files and source code after completion?",
    answer:
      "Upon final payment, 100% of intellectual property—including Figma libraries, brand assets, tokens, and frontend code—transfers directly to your organization.",
  },
  {
    question: "Can you sign an NDA before we share product details?",
    answer:
      "Yes. Mutual NDAs are signed prior to discovery, and confidential work is never published in my portfolio without explicit written approval.",
  },
];
