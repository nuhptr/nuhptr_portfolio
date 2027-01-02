import type { PricingCurrency, PricingEngagementTier } from "@models/pricing.model";

/**
 * Engagement tier enriched with presenter-computed brief and WhatsApp URLs (DIP).
 */
export interface PricingTierWithLink extends PricingEngagementTier {
  briefHref: string;
  whatsappHref?: string;
}

/** Presentation props for a single freelance engagement tier card. */
interface PricingTierCardProperties {
  tier: PricingTierWithLink;
  currency: PricingCurrency;
}

/**
 * Renders one minimalist editorial freelance engagement tier with synced currency pricing,
 * numbered deliverables, risk-reversal note, and dual-path inquiry CTAs.
 */
export function PricingTierCard({ tier, currency }: PricingTierCardProperties) {
  const displayedPrice = currency === "IDR" ? tier.priceIdr : tier.priceUsd;
  const badgeText = tier.badgeLabel ?? (tier.isFeatured ? "Recommended" : undefined);
  const metadataParts = [tier.cadence, tier.turnaround, tier.scopeCap].filter(Boolean);
  const primaryCtaClass = tier.isFeatured
    ? "border border-accent bg-accent px-4 py-2 font-mono text-[11px] font-medium tracking-wider text-white uppercase transition-colors hover:border-accent-hover hover:bg-accent-hover"
    : "border border-hairline px-3.5 py-2 font-mono text-[11px] font-medium tracking-wider text-ink uppercase transition-colors hover:border-ink";
  const footerNote = tier.riskReversalNote || tier.idealFor;

  return (
    <li className="py-6 first:pt-5">
      <div className="space-y-2">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <div className="flex min-w-0 flex-wrap items-center gap-2.5">
            <span className="text-ink-subtle font-mono text-xs tabular-nums">
              {tier.indexLabel}
            </span>
            <h3 className="text-ink text-base font-medium tracking-tight sm:text-lg">
              {tier.name}
            </h3>
            {badgeText && (
              <span className="border-accent/25 bg-accent/5 text-accent border px-2 py-0.5 font-mono text-[10px] tracking-wider uppercase">
                {badgeText}
              </span>
            )}
          </div>

          <p className="text-ink shrink-0 text-lg font-medium tracking-tight tabular-nums sm:text-xl">
            {tier.pricePrefix && (
              <span className="text-ink-subtle mr-1.5 font-mono text-[11px] font-normal uppercase">
                {tier.pricePrefix}
              </span>
            )}
            {displayedPrice}
          </p>
        </div>

        <p className="text-ink-subtle font-mono text-[11px] tracking-wider uppercase">
          {metadataParts.join(" · ")}
        </p>

        <p className="text-ink-muted max-w-xl text-sm leading-relaxed">{tier.tagline}</p>
      </div>

      <ol className="mt-4 space-y-1.5">
        {tier.deliverables.map((deliverableText, deliverableIndex) => (
          <li
            key={`${tier.indexLabel}-${deliverableIndex}`}
            className="text-ink flex items-baseline gap-3 text-xs sm:text-sm"
          >
            <span className="text-ink-subtle shrink-0 font-mono text-[11px] tabular-nums">
              {String(deliverableIndex + 1).padStart(2, "0")}
            </span>
            <span>{deliverableText}</span>
          </li>
        ))}
      </ol>

      <div className="mt-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center sm:gap-6">
        <p className="text-ink-muted max-w-sm text-xs leading-relaxed">{footerNote}</p>

        <div className="flex shrink-0 flex-wrap items-center gap-4">
          <a href={tier.briefHref} className={primaryCtaClass}>
            {tier.ctaLabel}
          </a>
          {tier.whatsappHref && (
            <a
              href={tier.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-muted hover:text-ink font-mono text-[11px] tracking-wider uppercase underline underline-offset-4 transition-colors"
            >
              WhatsApp
            </a>
          )}
        </div>
      </div>
    </li>
  );
}
