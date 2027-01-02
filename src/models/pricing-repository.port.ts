import type { FreelancePricingPageData } from "./pricing.model";

/**
 * Repository port contract for loading freelance pricing tiers, add-ons, workflow, and FAQs.
 */
export interface PricingRepository {
  /**
   * Retrieves the complete structured dataset for the Freelance Pricing page.
   */
  getPricingPageData(): Promise<FreelancePricingPageData>;
}
