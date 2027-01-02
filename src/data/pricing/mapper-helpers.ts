import type {
  PricingEngagementTier,
  PricingMentorshipOffer,
  PricingSegment,
} from "@models/pricing/pricing";
import type {
  SanityPricingMentorshipRecord,
  SanityPricingTierRecord,
} from "./sanity-records";

/**
 * Formats a zero-based array position into a two-digit editorial index string.
 */
export function formatEditorialIndex(position: number): string {
  return String(position + 1).padStart(2, "0");
}

/**
 * Returns mapped items when non-empty, otherwise falls back to static defaults.
 */
export function selectNonEmptyList<ItemType>(
  mappedItems: readonly ItemType[],
  fallbackItems: readonly ItemType[],
): readonly ItemType[] {
  return mappedItems.length > 0 ? mappedItems : fallbackItems;
}

/**
 * Resolves a raw Sanity segment string into a valid PricingSegment union value.
 */
function resolvePricingSegment(rawSegment?: string): PricingSegment {
  return rawSegment === "umkm" ? "umkm" : "enterprise";
}

/**
 * Maps raw Sanity engagement tier records into domain PricingEngagementTier objects.
 */
export function mapPricingTiers(
  tierRecords?: SanityPricingTierRecord[],
): PricingEngagementTier[] {
  return (tierRecords ?? [])
    .filter((tierRecord) => Boolean(tierRecord.name?.trim()))
    .map((tierRecord, index) => ({
      identifier: tierRecord._key || `tier-${index + 1}`,
      indexLabel: formatEditorialIndex(index),
      segment: resolvePricingSegment(tierRecord.segment),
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
 * Maps a raw Sanity mentorship record into PricingMentorshipOffer with static fallbacks.
 */
export function mapPricingMentorship(
  mentorshipRecord: SanityPricingMentorshipRecord | undefined,
  fallbackMentorship: PricingMentorshipOffer,
): PricingMentorshipOffer {
  if (!mentorshipRecord) {
    return fallbackMentorship;
  }

  return {
    title: mentorshipRecord.title?.trim() || fallbackMentorship.title,
    tagline: mentorshipRecord.tagline?.trim() || fallbackMentorship.tagline,
    priceIdr: mentorshipRecord.priceIdr?.trim() || fallbackMentorship.priceIdr,
    priceUsd: mentorshipRecord.priceUsd?.trim() || fallbackMentorship.priceUsd,
    duration: mentorshipRecord.duration?.trim() || fallbackMentorship.duration,
    ctaLabel: mentorshipRecord.ctaLabel?.trim() || fallbackMentorship.ctaLabel,
  };
}
