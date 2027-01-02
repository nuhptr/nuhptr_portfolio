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
    ? "border border-ink bg-ink px-4 py-2 font-mono text-[11px] font-medium tracking-wider text-canvas uppercase transition-opacity hover:opacity-80"
    : "border border-hairline px-3.5 py-2 font-mono text-[11px] font-medium tracking-wider text-ink uppercase transition-colors hover:border-ink";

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
            {badgeText && (
              <span className="border-hairline text-ink-muted border px-2 py-0.5 font-mono text-[10px] tracking-wider uppercase">
                {badgeText}
              </span>
            )}
          </div>
          <p className="text-ink-muted max-w-xl text-sm leading-relaxed">
            {tier.tagline}
          </p>
        </div>

        <div className="shrink-0 sm:text-right">
          {tier.pricePrefix && (
            <span className="text-ink-subtle block font-mono text-xs uppercase">
              {tier.pricePrefix}
            </span>
          )}
          <p className="text-ink text-lg font-medium tracking-tight tabular-nums sm:text-xl">
            {displayedPrice}
          </p>
          <p className="text-ink-subtle mt-0.5 font-mono text-[11px] uppercase">
            {metadataParts.join(" · ")}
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
              {String(deliverableIndex + 1).padStart(2, "0")}
            </span>
            <span>{deliverableText}</span>
          </li>
        ))}
      </ol>

      {tier.riskReversalNote && (
        <p className="text-ink-muted mt-4 text-xs">{tier.riskReversalNote}</p>
      )}

      <div className="mt-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center sm:gap-6">
        <p className="text-ink-muted text-xs leading-relaxed">
          <span className="text-ink-subtle font-mono text-[11px] uppercase">
            Ideal for:
          </span>{" "}
          {tier.idealFor}
        </p>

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
