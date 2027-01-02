import type { SanityImageSource } from "@sanity/image-url";

/**
 * Sanity image asset reference record resolved via buildSanityImageUrl.
 */
export type SanityPricingImageRecord = SanityImageSource & {
  alt?: string;
  asset?: {
    _ref?: string;
    _type?: string;
  };
};

/**
 * Raw Sanity client logo item nested inside the freelancePricing document.
 */
export interface SanityPricingLogoRecord {
  name?: string;
  logoImage?: SanityPricingImageRecord;
}

/**
 * Raw Sanity engagement tier item nested inside the freelancePricing document.
 */
export interface SanityPricingTierRecord {
  _key?: string;
  segment?: string;
  name?: string;
  tagline?: string;
  cadence?: string;
  pricePrefix?: string;
  priceIdr?: string;
  priceUsd?: string;
  turnaround?: string;
  scopeCap?: string;
  idealFor?: string;
  deliverables?: string[];
  riskReversalNote?: string;
  badgeLabel?: string;
  isFeatured?: boolean;
  ctaLabel?: string;
}

/**
 * Raw Sanity add-on service item nested inside the freelancePricing document.
 */
export interface SanityPricingAddonRecord {
  _key?: string;
  title?: string;
  scope?: string;
  priceIdr?: string;
  priceUsd?: string;
  turnaround?: string;
}

/**
 * Raw Sanity 1-on-1 mentorship session offer nested inside the freelancePricing document.
 */
export interface SanityPricingMentorshipRecord {
  title?: string;
  tagline?: string;
  priceIdr?: string;
  priceUsd?: string;
  duration?: string;
  ctaLabel?: string;
}

/**
 * Raw Sanity workflow step item nested inside the freelancePricing document.
 */
export interface SanityPricingProcessStepRecord {
  title?: string;
  detail?: string;
}

/**
 * Raw Sanity FAQ item nested inside the freelancePricing document.
 */
export interface SanityPricingFaqRecord {
  question?: string;
  answer?: string;
}

/**
 * Raw Sanity document shape returned by the freelancePricing singleton query.
 */
export interface SanityFreelancePricingRecord {
  headline?: string;
  subtext?: string;
  availabilityNote?: string;
  trustBadges?: string[];
  trustedLogos?: SanityPricingLogoRecord[];
  tiers?: SanityPricingTierRecord[];
  addons?: SanityPricingAddonRecord[];
  mentorship?: SanityPricingMentorshipRecord;
  processSteps?: SanityPricingProcessStepRecord[];
  faqs?: SanityPricingFaqRecord[];
}
