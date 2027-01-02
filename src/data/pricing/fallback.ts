import type { FreelancePricingPageData } from "@models/pricing/pricing";
import {
  FREELANCE_PRICING_ADDONS,
  FREELANCE_PRICING_FAQS,
  FREELANCE_PRICING_MENTORSHIP,
  FREELANCE_PRICING_PROCESS_STEPS,
} from "./fallback-extras";
import { FREELANCE_PRICING_TIERS } from "./fallback-tiers";
import { FREELANCE_UMKM_TIERS } from "./fallback-umkm-tiers";

/**
 * Complete static dataset powering the Freelance Pricing page.
 */
export const FREELANCE_PRICING_DATA: FreelancePricingPageData = {
  headline:
    "Transparent freelance rates built for founders shipping high-trust digital products.",
  subtext:
    "Fixed-scope sprints or monthly retainers backed by 7+ years of product design and engineering experience. NDA-ready with 100% IP transfer — 2 slots open for Q2.",
  availabilityNote:
    "All prices can be invoiced in IDR or USD. 50% upfront to reserve your sprint slot, 50% upon final handoff.",
  trustedTeams: ["Muamalat Bank", "Wings", "Komo AI", "Big Browser", "WISE Qatar"],
  trustedLogos: [
    { name: "Muamalat Bank" },
    { name: "Advsell", src: "/clients/advsell.svg" },
    { name: "Komo AI" },
    { name: "AirInteriur", src: "/clients/airinteriur.svg" },
    { name: "Wings" },
    { name: "Big Browser" },
    { name: "WISE Qatar" },
  ],
  trustBadges: ["7+ Years", "NDA-Ready", "2 Slots Open · Q2"],
  tiers: [...FREELANCE_PRICING_TIERS, ...FREELANCE_UMKM_TIERS],
  addons: FREELANCE_PRICING_ADDONS,
  mentorship: FREELANCE_PRICING_MENTORSHIP,
  processSteps: FREELANCE_PRICING_PROCESS_STEPS,
  faqs: FREELANCE_PRICING_FAQS,
};
