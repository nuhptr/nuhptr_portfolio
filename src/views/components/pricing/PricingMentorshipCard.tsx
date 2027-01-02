import type { PricingCurrency, PricingMentorshipOffer } from "@models/pricing/pricing";

/**
 * Presentation props for the 1-on-1 mentorship and portfolio review session block.
 */
interface PricingMentorshipCardProperties {
  mentorship: PricingMentorshipOffer;
  mentorshipHref: string;
  currency: PricingCurrency;
}

/**
 * Renders the dedicated 1-on-1 session editorial block synced to the selected currency.
 */
export function PricingMentorshipCard({
  mentorship,
  mentorshipHref,
  currency,
}: PricingMentorshipCardProperties) {
  const sessionPrice = currency === "IDR" ? mentorship.priceIdr : mentorship.priceUsd;

  return (
    <section
      aria-label="1-on-1 session"
      className="border-hairline space-y-4 border-t pt-7"
    >
      <h2 className="text-ink-muted font-mono text-[11px] font-medium tracking-wider uppercase">
        1-on-1 Session
      </h2>

      <div className="border-hairline/70 space-y-4 border-t pt-5">
        <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline sm:gap-6">
          <h3 className="text-ink min-w-0 text-base font-medium tracking-tight">
            {mentorship.title}
          </h3>
          <p className="text-ink shrink-0 text-base font-medium tracking-tight tabular-nums sm:text-lg">
            {sessionPrice}
          </p>
        </div>

        <p className="text-ink-muted leading-description max-w-xl text-sm">
          {mentorship.tagline}
        </p>

        <div className="flex flex-col justify-between gap-3 pt-1 sm:flex-row sm:items-center sm:gap-6">
          <p className="text-ink-subtle font-mono text-[11px] uppercase">
            {mentorship.duration}
          </p>
          <a
            href={mentorshipHref}
            className="border-hairline text-ink hover:border-ink shrink-0 self-start border px-3.5 py-2 font-mono text-[11px] font-medium tracking-wider uppercase transition-colors sm:self-auto"
          >
            {mentorship.ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
