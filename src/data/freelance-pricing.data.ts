import type { FreelancePricingPageData } from "@models/pricing.model";
import {
  FREELANCE_PRICING_ADDONS,
  FREELANCE_PRICING_FAQS,
  FREELANCE_PRICING_PROCESS_STEPS,
} from "./freelance-pricing-extras.data";
import { FREELANCE_PRICING_TIERS } from "./freelance-pricing-tiers.data";

/**
 * Complete static dataset powering the Freelance Pricing page.
 */
export const FREELANCE_PRICING_DATA: FreelancePricingPageData = {
  headline:
    "Transparent freelance rates built for founders shipping high-trust digital products.",
  subtext: "FIXED-SCOPE SPRINTS OR EMBEDDED RETAINER · 100% IP TRANSFER",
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
  trustBadges: ["6+ Years Experience", "NDA-Ready", "2 Slots Open · Q2"],
  tiers: FREELANCE_PRICING_TIERS,
  addons: FREELANCE_PRICING_ADDONS,
  processSteps: FREELANCE_PRICING_PROCESS_STEPS,
  faqs: FREELANCE_PRICING_FAQS,
};
