/**
 * Supported invoice currencies for freelance design and engineering engagements.
 */
export type PricingCurrency = "IDR" | "USD";

/**
 * Supported client segments for filtering freelance engagement packages.
 */
export type PricingSegment = "enterprise" | "umkm";

/**
 * Represents a structured freelance engagement package displayed on the pricing page.
 */
export interface PricingEngagementTier {
  readonly identifier: string;
  readonly indexLabel: string;
  readonly segment?: PricingSegment;
  readonly name: string;
  readonly tagline: string;
  readonly cadence: string;
  readonly pricePrefix?: string;
  readonly priceIdr: string;
  readonly priceUsd: string;
  readonly turnaround: string;
  readonly scopeCap?: string;
  readonly idealFor: string;
  readonly deliverables: readonly string[];
  readonly riskReversalNote?: string;
  readonly badgeLabel?: string;
  readonly isFeatured?: boolean;
  readonly ctaLabel: string;
}

/**
 * Represents a modular add-on service that can accompany or precede a core engagement.
 */
export interface PricingAddonService {
  readonly identifier: string;
  readonly title: string;
  readonly scope: string;
  readonly priceIdr: string;
  readonly priceUsd: string;
  readonly turnaround: string;
}

/**
 * Represents a single sequential milestone in the freelance collaboration workflow.
 */
export interface PricingProcessStep {
  readonly stepNumber: string;
  readonly title: string;
  readonly detail: string;
}

/**
 * Represents a frequently asked question and answer about engagement terms and delivery.
 */
export interface PricingFaqItem {
  readonly question: string;
  readonly answer: string;
}

/**
 * Represents a client brand logo rendered inside the editorial trust marquee.
 */
export interface ClientLogoItem {
  readonly name: string;
  readonly src?: string;
}

/**
 * Represents an affordable 1-on-1 mentorship, portfolio review, or UX critique session offer.
 */
export interface PricingMentorshipOffer {
  readonly title: string;
  readonly tagline: string;
  readonly priceIdr: string;
  readonly priceUsd: string;
  readonly duration: string;
  readonly ctaLabel: string;
}

/**
 * Aggregates all structured content required to render the Freelance Pricing page.
 */
export interface FreelancePricingPageData {
  readonly headline: string;
  readonly subtext: string;
  readonly availabilityNote: string;
  readonly trustedTeams: readonly string[];
  readonly trustedLogos: readonly ClientLogoItem[];
  readonly trustBadges: readonly string[];
  readonly tiers: readonly PricingEngagementTier[];
  readonly addons: readonly PricingAddonService[];
  readonly mentorship: PricingMentorshipOffer;
  readonly processSteps: readonly PricingProcessStep[];
  readonly faqs: readonly PricingFaqItem[];
}
