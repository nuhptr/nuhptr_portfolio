import type {
  FreelancePricingPageData,
  PricingEngagementTier,
} from "@models/pricing.model";
import {
  FREELANCE_PRICING_ADDONS,
  FREELANCE_PRICING_FAQS,
  FREELANCE_PRICING_PROCESS_STEPS,
} from "./freelance-pricing-extras.data";

/**
 * Core freelance engagement packages offered by Adi Nugraha Putra.
 */
const FREELANCE_PRICING_TIERS: readonly PricingEngagementTier[] = [
  {
    identifier: "tier-ux-audit-sprint",
    indexLabel: "01",
    name: "UX Audit & Direction Sprint",
    tagline: "Rapid diagnostic and high-impact redesign for existing products.",
    cadence: "Fixed sprint",
    priceIdr: "Rp 7.500.000",
    priceUsd: "$650",
    turnaround: "1 Week",
    idealFor: "Live SaaS products or MVPs looking to unblock activation and conversion.",
    deliverables: [
      "Heuristic audit",
      "Friction & conversion report",
      "3–5 redesigned key screens",
      "Prioritized FigJam roadmap",
    ],
    ctaLabel: "Book Audit Sprint",
  },
  {
    identifier: "tier-product-design-system",
    indexLabel: "02",
    name: "Product Design & Design System",
    tagline: "End-to-end product UX backed by a scalable Figma component system.",
    cadence: "Fixed scope",
    priceIdr: "Rp 22.000.000",
    priceUsd: "$1,800",
    turnaround: "3–4 Weeks",
    idealFor: "Seed to Series B teams shipping a new product or overhauling core flows.",
    deliverables: [
      "End-to-end user flows & IA",
      "High-fidelity responsive UI",
      "Figma tokens & component library",
      "Interactive prototype & dev handoff",
    ],
    isFeatured: true,
    ctaLabel: "Start Product Sprint",
  },
  {
    identifier: "tier-brand-identity-system",
    indexLabel: "03",
    name: "Brand Identity & Visual System",
    tagline: "Distinctive visual direction engineered for digital-first startups.",
    cadence: "Fixed scope",
    priceIdr: "Rp 15.000.000",
    priceUsd: "$1,200",
    turnaround: "2–3 Weeks",
    idealFor: "Founders launching a new product brand or repositioning for growth.",
    deliverables: [
      "Logo & visual direction",
      "Typography & color tokens",
      "Brand guidelines book",
      "Social media & pitch deck templates",
    ],
    ctaLabel: "Build Brand System",
  },
  {
    identifier: "tier-monthly-design-partner",
    indexLabel: "04",
    name: "Monthly Design Partner",
    tagline: "Embedded senior product design, systems governance, and frontend polish.",
    cadence: "Per month",
    priceIdr: "Rp 28.000.000",
    priceUsd: "$2,400",
    turnaround: "Ongoing · Pause anytime",
    idealFor: "Product teams needing continuous senior UX and Astro / Next.js execution.",
    deliverables: [
      "Dedicated async product & UX design",
      "Continuous design system governance",
      "Astro / Next.js frontend polish",
      "Weekly sync with Slack & Linear integration",
    ],
    ctaLabel: "Reserve Retainer",
  },
];

/**
 * Complete static dataset powering the Freelance Pricing page.
 */
export const FREELANCE_PRICING_DATA: FreelancePricingPageData = {
  headline:
    "Transparent freelance rates for product design, design systems, and brand direction.",
  subtext: "AVAILABLE FOR Q1–Q2 ENGAGEMENTS · FIXED-SCOPE SPRINTS OR MONTHLY RETAINER",
  availabilityNote:
    "All prices can be invoiced in IDR or USD. 50% upfront to reserve your sprint slot, 50% upon final handoff.",
  tiers: FREELANCE_PRICING_TIERS,
  addons: FREELANCE_PRICING_ADDONS,
  processSteps: FREELANCE_PRICING_PROCESS_STEPS,
  faqs: FREELANCE_PRICING_FAQS,
};
