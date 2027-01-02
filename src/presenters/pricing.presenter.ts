import type { FreelancePricingPageData } from "@models/pricing.model";
import type { PricingRepository } from "@models/pricing-repository.port";

const FALLBACK_INQUIRY_PATH = "/contact";
const WHATSAPP_LINK_PREFIX = "https://wa.me/";

/**
 * Coordinates freelance pricing presentation and inquiry link generation via an injected repository.
 */
export class PricingPresenter {
  /**
   * Initializes the Presenter with an injected PricingRepository port implementation (DIP).
   */
  public constructor(private readonly pricingRepository: PricingRepository) {}

  /**
   * Loads the structured tiers, add-ons, workflow steps, and FAQs for the Pricing view.
   */
  public async presentPricingPage(): Promise<FreelancePricingPageData> {
    return this.pricingRepository.getPricingPageData();
  }

  /**
   * Builds an engagement inquiry URL, prefilling a concise WhatsApp message when a wa.me link is available.
   */
  public buildInquiryHref(tierName: string, whatsappChannelHref?: string): string {
    const trimmedWhatsappHref = whatsappChannelHref?.trim() ?? "";
    const isWhatsappUrl = trimmedWhatsappHref
      .toLowerCase()
      .startsWith(WHATSAPP_LINK_PREFIX);

    if (!isWhatsappUrl) {
      return FALLBACK_INQUIRY_PATH;
    }

    const inquiryMessage = `Hi Adi, I'm interested in the ${tierName} engagement. Could we discuss scope and availability?`;
    const querySeparator = trimmedWhatsappHref.includes("?") ? "&" : "?";

    return `${trimmedWhatsappHref}${querySeparator}text=${encodeURIComponent(inquiryMessage)}`;
  }
}

/**
 * Factory creating a PricingPresenter bound to the supplied PricingRepository port.
 */
export function createPricingPresenter(
  pricingRepository: PricingRepository,
): PricingPresenter {
  return new PricingPresenter(pricingRepository);
}
