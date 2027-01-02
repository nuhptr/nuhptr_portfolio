import { buildSanityImageUrl } from "@sanity/sanity-client";
import type {
  FreelancePricingPageData,
  PricingEngagementTier,
} from "@models/pricing.model";
import { FREELANCE_PRICING_DATA } from "./freelance-pricing.data";
import type {
  SanityFreelancePricingRecord,
  SanityPricingTierRecord,
} from "./sanity-pricing.queries";

/** Formats a zero-based array position into a two-digit editorial index string. */
function formatEditorialIndex(position: number): string {
  return String(position + 1).padStart(2, "0");
}

/** Returns mapped items when non-empty, otherwise falls back to static defaults. */
function selectNonEmptyList<ItemType>(
  mappedItems: readonly ItemType[],
  fallbackItems: readonly ItemType[],
): readonly ItemType[] {
  return mappedItems.length > 0 ? mappedItems : fallbackItems;
}

/**
 * Maps raw Sanity engagement tier records into domain PricingEngagementTier objects.
 */
function mapPricingTiers(
  tierRecords?: SanityPricingTierRecord[],
): PricingEngagementTier[] {
  return (tierRecords ?? [])
    .filter((tierRecord) => Boolean(tierRecord.name?.trim()))
    .map((tierRecord, index) => ({
      identifier: tierRecord._key || `tier-${index + 1}`,
      indexLabel: formatEditorialIndex(index),
      name: tierRecord.name!.trim(),
      tagline: tierRecord.tagline ?? "",
      cadence: tierRecord.cadence ?? "",
      pricePrefix: tierRecord.pricePrefix || undefined,
      priceIdr: tierRecord.priceIdr ?? "",
      priceUsd: tierRecord.priceUsd ?? "",
      turnaround: tierRecord.turnaround ?? "",
      scopeCap: tierRecord.scopeCap || undefined,
      idealFor: tierRecord.idealFor ?? "",
      deliverables: (tierRecord.deliverables ?? []).filter(Boolean),
      riskReversalNote: tierRecord.riskReversalNote || undefined,
      badgeLabel: tierRecord.badgeLabel || undefined,
      isFeatured: Boolean(tierRecord.isFeatured),
      ctaLabel: tierRecord.ctaLabel || "Start Brief",
    }));
}

/**
 * Maps a raw Sanity freelancePricing document into FreelancePricingPageData with static fallbacks.
 */
export function mapSanityPricingWithFallback(
  record: SanityFreelancePricingRecord | null,
): FreelancePricingPageData {
  if (!record) return FREELANCE_PRICING_DATA;

  const fallback = FREELANCE_PRICING_DATA;
  const trustBadges = (record.trustBadges ?? []).filter(Boolean);
  const trustedLogos = (record.trustedLogos ?? [])
    .filter((logoItem) => Boolean(logoItem.name?.trim()))
    .map((logoItem) => ({
      name: logoItem.name!.trim(),
      src: logoItem.logoImage ? buildSanityImageUrl(logoItem.logoImage, 240) : undefined,
    }));
  const addons = (record.addons ?? [])
    .filter((addonItem) => Boolean(addonItem.title?.trim()))
    .map((addonItem, index) => ({
      identifier: addonItem._key || `addon-${index + 1}`,
      title: addonItem.title!.trim(),
      scope: addonItem.scope ?? "",
      priceIdr: addonItem.priceIdr ?? "",
      priceUsd: addonItem.priceUsd ?? "",
      turnaround: addonItem.turnaround ?? "",
    }));
  const processSteps = (record.processSteps ?? [])
    .filter((stepItem) => Boolean(stepItem.title?.trim()))
    .map((stepItem, index) => ({
      stepNumber: formatEditorialIndex(index),
      title: stepItem.title!.trim(),
      detail: stepItem.detail ?? "",
    }));
  const faqs = (record.faqs ?? [])
    .filter((faqItem) => Boolean(faqItem.question?.trim() && faqItem.answer?.trim()))
    .map((faqItem) => ({
      question: faqItem.question!.trim(),
      answer: faqItem.answer!.trim(),
    }));
  const trustedTeamNames = trustedLogos.map((logoItem) => logoItem.name);

  return {
    headline: record.headline?.trim() || fallback.headline,
    subtext: record.subtext?.trim() || fallback.subtext,
    availabilityNote: record.availabilityNote?.trim() || fallback.availabilityNote,
    trustedTeams: selectNonEmptyList(trustedTeamNames, fallback.trustedTeams),
    trustedLogos: selectNonEmptyList(trustedLogos, fallback.trustedLogos),
    trustBadges: selectNonEmptyList(trustBadges, fallback.trustBadges),
    tiers: selectNonEmptyList(mapPricingTiers(record.tiers), fallback.tiers),
    addons: selectNonEmptyList(addons, fallback.addons),
    processSteps: selectNonEmptyList(processSteps, fallback.processSteps),
    faqs: selectNonEmptyList(faqs, fallback.faqs),
  };
}
