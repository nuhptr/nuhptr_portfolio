import type { PricingEngagementTier } from "@models/pricing/pricing";

/**
 * Accessible fixed-scope engagement packages tailored for UMKM and growing local businesses.
 */
export const FREELANCE_UMKM_TIERS: readonly PricingEngagementTier[] = [
  {
    identifier: "tier-umkm-landing-page-redesign",
    indexLabel: "01",
    segment: "umkm",
    name: "Website / Landing Page Redesign",
    tagline:
      "5–7 day sprint crafting a clean, conversion-focused landing page ready to launch and convert visitors into inquiries.",
    cadence: "Fixed sprint",
    pricePrefix: "From",
    priceIdr: "Rp 3.500.000",
    priceUsd: "$350",
    turnaround: "5–7 Days",
    scopeCap: "1 conversion landing page",
    idealFor:
      "Growing businesses and local brands upgrading an outdated site to drive leads.",
    deliverables: [
      "Desktop & mobile responsive landing page in Figma",
      "Clear conversion hierarchy, copy framing & WhatsApp / form CTA flow",
      "Export-ready assets & developer handoff notes ready to launch",
    ],
    riskReversalNote: "Two focused revision rounds · 100% source file ownership.",
    ctaLabel: "Start Brief",
  },
  {
    identifier: "tier-umkm-brand-starter-kit",
    indexLabel: "02",
    segment: "umkm",
    name: "Brand Starter & Social Kit",
    tagline:
      "1–2 week sprint delivering a crisp visual identity and ready-to-post social templates so your business looks established on day one.",
    cadence: "Fixed sprint",
    pricePrefix: "From",
    priceIdr: "Rp 4.500.000",
    priceUsd: "$450",
    turnaround: "1–2 Weeks",
    scopeCap: "Logo + 10 social templates",
    idealFor:
      "UMKM founders launching a new brand or refreshing social presence with cohesion.",
    deliverables: [
      "Clean primary logo, mark variations & monochrome exports",
      "Curated typography & color palette starter guide",
      "10 editable Instagram & social media templates (Figma / Canva)",
    ],
    riskReversalNote: "Full vector source files & commercial usage rights included.",
    badgeLabel: "Most Chosen",
    isFeatured: true,
    ctaLabel: "Start Brief",
  },
  {
    identifier: "tier-umkm-mvp-ui-design",
    indexLabel: "03",
    segment: "umkm",
    name: "App / Web MVP UI Design",
    tagline:
      "2-week sprint turning your core product idea into up to 8 essential screens and a clickable prototype ready for engineering.",
    cadence: "Fixed sprint",
    pricePrefix: "From",
    priceIdr: "Rp 8.500.000",
    priceUsd: "$850",
    turnaround: "2 Weeks",
    scopeCap: "Up to 8 essential screens",
    idealFor:
      "Bootstrapped founders and lean teams validating an app or web MVP before build.",
    deliverables: [
      "Up to 8 essential user-flow screens designed for clarity & speed",
      "Clickable Figma prototype for early user testing & dev alignment",
      "Clean component sheet & handoff specs for smooth implementation",
    ],
    riskReversalNote: "Two revision cycles per milestone · 100% IP transfer.",
    ctaLabel: "Start Brief",
  },
];
