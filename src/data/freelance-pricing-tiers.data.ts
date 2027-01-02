import type { PricingEngagementTier } from "@models/pricing.model";

/**
 * Core freelance engagement packages offered by Adi Nugraha Putra.
 */
export const FREELANCE_PRICING_TIERS: readonly PricingEngagementTier[] = [
  {
    identifier: "tier-ux-audit-sprint",
    indexLabel: "01",
    name: "UX Audit & Conversion Sprint",
    tagline:
      "Low-risk diagnostic to pinpoint where users drop off and recover conversion fast.",
    cadence: "Fixed sprint",
    pricePrefix: "From",
    priceIdr: "Rp 7.500.000",
    priceUsd: "$950",
    turnaround: "1 Week",
    scopeCap: "Up to 5 key flows",
    idealFor: "Live SaaS products or MVPs looking to unblock activation and conversion.",
    deliverables: [
      "Pinpoint conversion leaks & onboarding friction",
      "Prioritized UX & revenue-impact roadmap in FigJam",
      "3–5 redesigned high-impact screens ready to ship",
      "Recorded executive walkthrough for product & eng",
    ],
    riskReversalNote:
      "50% credited toward a full Product Design Sprint if booked within 30 days.",
    ctaLabel: "Start Brief",
  },
  {
    identifier: "tier-product-design-system",
    indexLabel: "02",
    name: "Product Design & Design System",
    tagline:
      "End-to-end product UX backed by a scalable Figma component library that cuts engineering handoff time.",
    cadence: "Fixed scope",
    pricePrefix: "From",
    priceIdr: "Rp 22.000.000",
    priceUsd: "$2,800",
    turnaround: "3–4 Weeks",
    scopeCap: "Up to 15 core screens",
    idealFor: "Seed to Series B teams shipping a new product or overhauling core flows.",
    deliverables: [
      "Conversion-focused user flows & information architecture",
      "High-fidelity responsive UI across up to 15 core screens",
      "Dev-ready Figma tokens & reusable component library",
      "Interactive prototype & clean engineering handoff spec",
    ],
    riskReversalNote: "Two structured revision cycles per milestone · 100% IP transfer.",
    badgeLabel: "Most Chosen",
    isFeatured: true,
    ctaLabel: "Start Brief",
  },
  {
    identifier: "tier-brand-identity-system",
    indexLabel: "03",
    name: "Brand Identity & Visual System",
    tagline:
      "Authority-building visual direction engineered for startups preparing to launch or fundraise.",
    cadence: "Fixed scope",
    pricePrefix: "From",
    priceIdr: "Rp 15.000.000",
    priceUsd: "$1,800",
    turnaround: "2–3 Weeks",
    scopeCap: "Full visual kit",
    idealFor: "Founders launching a new product brand or repositioning for growth.",
    deliverables: [
      "Distinctive logo system & visual positioning",
      "Scalable typography, color & UI brand tokens",
      "Concise brand guidelines built for product & marketing",
      "Investor pitch deck & social launch templates",
    ],
    ctaLabel: "Start Brief",
  },
  {
    identifier: "tier-monthly-design-partner",
    indexLabel: "04",
    name: "Monthly Design Partner",
    tagline:
      "Embedded senior product design, systems governance, and Astro / Next.js polish without full-time overhead.",
    cadence: "Per month",
    pricePrefix: "From",
    priceIdr: "Rp 28.000.000",
    priceUsd: "$3,600",
    turnaround: "Ongoing · Pause anytime",
    scopeCap: "Async senior partner",
    idealFor: "Product teams needing continuous senior UX and Astro / Next.js execution.",
    deliverables: [
      "Continuous async product UX & feature iteration",
      "Ongoing design system governance & QA reviews",
      "Production Astro / Next.js frontend polish",
      "Weekly sync integrated into Slack & Linear",
    ],
    riskReversalNote: "Fraction of a full-time senior hire — pause or cancel anytime.",
    ctaLabel: "Start Brief",
  },
];
