import type { FreelancePricingPageData } from "@models/pricing.model";
import type { PricingRepository } from "@models/pricing-repository.port";

const BRIEF_CONTACT_PATH = "/contact";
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
   * Builds a prefilled contact brief route carrying the selected engagement tier as a query parameter.
   */
  public buildBriefHref(tierName: string): string {
    return `${BRIEF_CONTACT_PATH}?plan=${encodeURIComponent(tierName)}`;
  }

  /**
   * Builds a prefilled WhatsApp inquiry link when a valid wa.me channel URL is configured.
   */
  public buildWhatsappHref(
    tierName: string,
    whatsappChannelHref?: string,
  ): string | undefined {
    const trimmedWhatsappHref = whatsappChannelHref?.trim() ?? "";
    const isWhatsappUrl = trimmedWhatsappHref
      .toLowerCase()
      .startsWith(WHATSAPP_LINK_PREFIX);

    if (!isWhatsappUrl) {
      return undefined;
    }

    const inquiryMessage = `Hi Adi, I'm interested in the ${tierName} engagement. Could we discuss scope and availability?`;
    const querySeparator = trimmedWhatsappHref.includes("?") ? "&" : "?";

    return `${trimmedWhatsappHref}${querySeparator}text=${encodeURIComponent(inquiryMessage)}`;
  }

  /**
   * Resolves the preferred engagement inquiry URL, falling back to the prefilled contact brief route.
   */
  public buildInquiryHref(tierName: string, whatsappChannelHref?: string): string {
    return (
      this.buildWhatsappHref(tierName, whatsappChannelHref) ??
      this.buildBriefHref(tierName)
    );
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
