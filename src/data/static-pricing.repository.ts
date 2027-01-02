import type { FreelancePricingPageData } from "@models/pricing.model";
import type { PricingRepository } from "@models/pricing-repository.port";
import { FREELANCE_PRICING_DATA } from "./freelance-pricing.data";

/**
 * Static repository implementation serving curated freelance pricing data.
 */
export class StaticPricingRepository implements PricingRepository {
  /**
   * Initializes the repository with an optional pricing dataset override for testing or extension.
   */
  public constructor(
    private readonly pricingPageData: FreelancePricingPageData = FREELANCE_PRICING_DATA,
  ) {}

  /**
   * Returns the complete Freelance Pricing page dataset asynchronously.
   */
  public async getPricingPageData(): Promise<FreelancePricingPageData> {
    return this.pricingPageData;
  }
}
