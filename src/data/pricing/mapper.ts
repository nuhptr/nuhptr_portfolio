import { buildSanityImageUrl } from "@sanity/sanity-client";
import type { FreelancePricingPageData } from "@models/pricing/pricing";
import { FREELANCE_PRICING_DATA } from "./fallback";
import {
  formatEditorialIndex,
  mapPricingMentorship,
  mapPricingTiers,
  selectNonEmptyList,
} from "./mapper-helpers";
import type { SanityFreelancePricingRecord } from "./queries";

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
    mentorship: mapPricingMentorship(record.mentorship, fallback.mentorship),
    processSteps: selectNonEmptyList(processSteps, fallback.processSteps),
    faqs: selectNonEmptyList(faqs, fallback.faqs),
  };
}
