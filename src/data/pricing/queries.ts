export type {
  SanityFreelancePricingRecord,
  SanityPricingAddonRecord,
  SanityPricingFaqRecord,
  SanityPricingImageRecord,
  SanityPricingLogoRecord,
  SanityPricingMentorshipRecord,
  SanityPricingProcessStepRecord,
  SanityPricingTierRecord,
} from "./sanity-records";

/**
 * GROQ query fetching the singleton freelancePricing document.
 */
export const FREELANCE_PRICING_GROQ_QUERY = `*[_type == "freelancePricing"][0] {
  headline, subtext, availabilityNote, trustBadges,
  trustedLogos[] { name, logoImage },
  tiers[] { _key, segment, name, tagline, cadence, pricePrefix, priceIdr, priceUsd, turnaround, scopeCap, idealFor, deliverables, riskReversalNote, badgeLabel, isFeatured, ctaLabel },
  addons[] { _key, title, scope, priceIdr, priceUsd, turnaround },
  mentorship { title, tagline, priceIdr, priceUsd, duration, ctaLabel },
  processSteps[] { title, detail },
  faqs[] { question, answer }
}`;
