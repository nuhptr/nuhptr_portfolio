import type { PricingCurrency, PricingSegment } from "@models/pricing/pricing";

/**
 * Presentation props for the pricing client-segment and currency switcher toolbar.
 */
interface PricingFilterToolbarProperties {
  selectedSegment: PricingSegment;
  selectedCurrency: PricingCurrency;
  onSelectSegment: (segment: PricingSegment) => void;
  onSelectCurrency: (currency: PricingCurrency) => void;
}

const CURRENCY_OPTIONS: readonly PricingCurrency[] = ["IDR", "USD"];

const SEGMENT_OPTIONS: readonly { value: PricingSegment; label: string }[] = [
  { value: "enterprise", label: "Startup & Enterprise" },
  { value: "umkm", label: "UMKM / Growing" },
];

/**
 * Renders the minimalist client-segment toggle alongside the IDR / USD currency selector.
 */
export function PricingFilterToolbar({
  selectedSegment,
  selectedCurrency,
  onSelectSegment,
  onSelectCurrency,
}: PricingFilterToolbarProperties) {
  return (
    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center sm:gap-4">
      <div
        role="radiogroup"
        aria-label="Client segment"
        className="flex flex-wrap items-center gap-4 font-mono text-[11px] tracking-wider uppercase"
      >
        {SEGMENT_OPTIONS.map((segmentOption) => {
          const isSelected = selectedSegment === segmentOption.value;
          const buttonClass = isSelected
            ? "cursor-pointer font-medium text-ink uppercase underline underline-offset-4"
            : "cursor-pointer text-ink-muted uppercase transition-colors hover:text-ink";
          return (
            <button
              key={segmentOption.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectSegment(segmentOption.value)}
              className={buttonClass}
            >
              {segmentOption.label}
            </button>
          );
        })}
      </div>

      <div
        role="radiogroup"
        aria-label="Display currency"
        className="flex items-center gap-3 font-mono text-[11px] uppercase"
      >
        {CURRENCY_OPTIONS.map((currencyOption) => {
          const isSelected = selectedCurrency === currencyOption;
          const buttonClass = isSelected
            ? "cursor-pointer font-medium text-ink uppercase underline underline-offset-4"
            : "cursor-pointer text-ink-muted uppercase transition-colors hover:text-ink";
          return (
            <button
              key={currencyOption}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectCurrency(currencyOption)}
              className={buttonClass}
            >
              {currencyOption}
            </button>
          );
        })}
      </div>
    </div>
  );
}
