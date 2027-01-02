import type { PricingEngagementTier } from "@models/pricing/pricing";

/**
 * Core freelance engagement packages offered by Adi Nugraha Putra.
 */
export const FREELANCE_PRICING_TIERS: readonly PricingEngagementTier[] = [
  {
    identifier: "tier-ux-audit-sprint",
    indexLabel: "01",
    segment: "enterprise",
    name: "UX Audit & Conversion Sprint",
    tagline:
      "1-week fixed diagnostic sprint (up to 5 key flows) to pinpoint where users drop off and recover conversion fast.",
    cadence: "Fixed sprint",
    pricePrefix: "From",
    priceIdr: "Rp 7.500.000",
    priceUsd: "$950",
    turnaround: "1 Week",
    scopeCap: "Up to 5 key flows",
    idealFor: "Live SaaS products or MVPs looking to unblock activation and conversion.",
    deliverables: [
      "Pinpoint conversion leaks & onboarding friction",
      "3–5 redesigned high-impact screens ready to ship",
      "Prioritized FigJam roadmap & executive walkthrough",
    ],
    riskReversalNote:
      "50% credited toward a full Product Sprint if booked within 30 days.",
    ctaLabel: "Start Brief",
  },
  {
    identifier: "tier-product-design-system",
    indexLabel: "02",
    segment: "enterprise",
    name: "Product Design & Design System",
    tagline:
      "3–4 week fixed-scope engagement (up to 15 core screens) delivering end-to-end product UX and a dev-ready Figma component library.",
    cadence: "Fixed scope",
    pricePrefix: "From",
    priceIdr: "Rp 22.000.000",
    priceUsd: "$2,800",
    turnaround: "3–4 Weeks",
    scopeCap: "Up to 15 core screens",
    idealFor: "Seed to Series B teams shipping a new product or overhauling core flows.",
    deliverables: [
      "Conversion-focused flows & responsive UI (up to 15 screens)",
      "Dev-ready Figma tokens & reusable component library",
      "Interactive prototype & clean engineering handoff spec",
    ],
    riskReversalNote: "Two revision cycles per milestone · 100% IP transfer.",
    badgeLabel: "Most Chosen",
    isFeatured: true,
    ctaLabel: "Start Brief",
  },
  {
    identifier: "tier-brand-identity-system",
    indexLabel: "03",
    segment: "enterprise",
    name: "Brand Identity & Visual System",
    tagline:
      "2–3 week fixed-scope visual identity system built for startups preparing to launch, reposition, or fundraise.",
    cadence: "Fixed scope",
    pricePrefix: "From",
    priceIdr: "Rp 15.000.000",
    priceUsd: "$1,800",
    turnaround: "2–3 Weeks",
    scopeCap: "Full visual kit",
    idealFor: "Founders launching a new product brand or repositioning for growth.",
    deliverables: [
      "Distinctive logo system, typography & color tokens",
      "Concise brand guidelines built for product & marketing",
      "Investor pitch deck & social launch templates",
    ],
    riskReversalNote: "Full vector source files & usage rights transferred.",
    ctaLabel: "Start Brief",
  },
  {
    identifier: "tier-monthly-design-partner",
    indexLabel: "04",
    segment: "enterprise",
    name: "Monthly Design Partner",
    tagline:
      "Ongoing monthly async partner (pause anytime) for continuous senior product design, systems governance, and Astro / Next.js polish.",
    cadence: "Per month",
    pricePrefix: "From",
    priceIdr: "Rp 28.000.000",
    priceUsd: "$3,600",
    turnaround: "Ongoing · Pause anytime",
    scopeCap: "Async senior partner",
    idealFor: "Product teams needing continuous senior UX and Astro / Next.js execution.",
    deliverables: [
      "Continuous async product UX & design system governance",
      "Production Astro / Next.js frontend polish & QA",
      "Weekly sync integrated into Slack & Linear",
    ],
    riskReversalNote: "Fraction of a full-time senior hire — pause or cancel anytime.",
    ctaLabel: "Start Brief",
  },
];
