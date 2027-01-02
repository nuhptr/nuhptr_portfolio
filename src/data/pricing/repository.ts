import { createSanityClient } from "@sanity/sanity-client";
import { isSanityConfigured } from "@sanity/sanity-config";
import type { FreelancePricingPageData } from "@models/pricing/pricing";
import type { PricingRepository } from "@models/pricing/repository";
import { mapSanityPricingWithFallback } from "./mapper";
import {
  FREELANCE_PRICING_GROQ_QUERY,
  type SanityFreelancePricingRecord,
} from "./queries";

/**
 * Loads Freelance Pricing content directly from Sanity CMS with static fallbacks.
 */
export class SanityPricingRepository implements PricingRepository {
  /**
   * Fetches the singleton freelancePricing document from Sanity CMS.
   */
  public async getPricingPageData(): Promise<FreelancePricingPageData> {
    if (!isSanityConfigured()) return mapSanityPricingWithFallback(null);

    try {
      const record =
        await createSanityClient().fetch<SanityFreelancePricingRecord | null>(
          FREELANCE_PRICING_GROQ_QUERY,
        );
      return mapSanityPricingWithFallback(record);
    } catch {
      return mapSanityPricingWithFallback(null);
    }
  }
}
