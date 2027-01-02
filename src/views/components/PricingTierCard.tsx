import type { PricingCurrency, PricingEngagementTier } from "@models/pricing.model";

/**
 * Engagement tier enriched with a presenter-computed inquiry URL (DIP).
 */
export interface PricingTierWithLink extends PricingEngagementTier {
  inquiryHref: string;
}

/**
 * Presentation props for a single freelance engagement tier card.
 */
interface PricingTierCardProperties {
  tier: PricingTierWithLink;
  currency: PricingCurrency;
}

/**
 * Formats a zero-based deliverable index into a two-digit editorial numeral.
 */
function formatDeliverableIndex(itemIndex: number): string {
  return String(itemIndex + 1).padStart(2, "0");
}

/**
 * Renders one minimalist editorial freelance engagement tier with synced currency pricing,
 * numbered deliverables, ideal audience summary, and an inquiry CTA link.
 */
export function PricingTierCard({ tier, currency }: PricingTierCardProperties) {
  const displayedPrice = currency === "IDR" ? tier.priceIdr : tier.priceUsd;
  const isExternalInquiry = tier.inquiryHref.startsWith("http");

  return (
    <li className="py-7 first:pt-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start sm:gap-6">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-ink-subtle font-mono text-xs tabular-nums">
              {tier.indexLabel}
            </span>
            <h3 className="text-ink text-base font-medium tracking-tight sm:text-lg">
              {tier.name}
            </h3>
            {tier.isFeatured && (
              <span className="border-hairline text-ink-muted border px-2 py-0.5 font-mono text-[10px] tracking-wider uppercase">
                Recommended
              </span>
            )}
          </div>
          <p className="text-ink-muted max-w-xl text-sm leading-relaxed">
            {tier.tagline}
          </p>
        </div>

        <div className="shrink-0 sm:text-right">
          <p className="text-ink text-lg font-medium tracking-tight tabular-nums sm:text-xl">
            {displayedPrice}
          </p>
          <p className="text-ink-subtle mt-0.5 font-mono text-[11px] uppercase">
            {tier.cadence} &middot; {tier.turnaround}
          </p>
        </div>
      </div>

      <ol className="mt-5 space-y-2">
        {tier.deliverables.map((deliverableText, deliverableIndex) => (
          <li
            key={`${tier.indexLabel}-${deliverableIndex}`}
            className="text-ink flex items-baseline gap-3 text-xs sm:text-sm"
          >
            <span className="text-ink-subtle shrink-0 font-mono text-[11px] tabular-nums">
              {formatDeliverableIndex(deliverableIndex)}
            </span>
            <span>{deliverableText}</span>
          </li>
        ))}
      </ol>

      <div className="mt-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center sm:gap-6">
        <p className="text-ink-muted text-xs leading-relaxed">
          <span className="text-ink-subtle font-mono text-[11px] uppercase">
            Ideal for:
          </span>{" "}
          {tier.idealFor}
        </p>

        <a
          href={tier.inquiryHref}
          target={isExternalInquiry ? "_blank" : undefined}
          rel={isExternalInquiry ? "noopener noreferrer" : undefined}
          className="text-ink inline-flex shrink-0 items-center font-mono text-xs font-medium tracking-wider uppercase underline underline-offset-4 transition-opacity hover:opacity-70"
        >
          {tier.ctaLabel}
        </a>
      </div>
    </li>
  );
}
