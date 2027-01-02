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

const TRACK_CLASS =
  "border-hairline/80 bg-row-hover/40 inline-flex w-fit items-center border p-0.5";

/**
 * Resolves segmented tab button classes matching sharp formal Swiss editorial states.
 */
function resolvePillTabClass(isSelected: boolean, horizontalPadding: string): string {
  const baseClass = `cursor-pointer ${horizontalPadding} py-1.5 font-mono text-[11px] tracking-wider uppercase transition-colors`;
  return isSelected
    ? `${baseClass} bg-ink text-canvas font-medium`
    : `${baseClass} text-ink-muted hover:text-ink`;
}

/**
 * Renders segmented pill tab controls for client segment and IDR / USD currency selection.
 */
export function PricingFilterToolbar({
  selectedSegment,
  selectedCurrency,
  onSelectSegment,
  onSelectCurrency,
}: PricingFilterToolbarProperties) {
  return (
    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center sm:gap-4">
      <div role="tablist" aria-label="Client segment" className={TRACK_CLASS}>
        {SEGMENT_OPTIONS.map((segmentOption) => {
          const isSelected = selectedSegment === segmentOption.value;
          return (
            <button
              key={segmentOption.value}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelectSegment(segmentOption.value)}
              className={resolvePillTabClass(isSelected, "px-3.5")}
            >
              {segmentOption.label}
            </button>
          );
        })}
      </div>

      <div role="tablist" aria-label="Display currency" className={TRACK_CLASS}>
        {CURRENCY_OPTIONS.map((currencyOption) => {
          const isSelected = selectedCurrency === currencyOption;
          return (
            <button
              key={currencyOption}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelectCurrency(currencyOption)}
              className={resolvePillTabClass(isSelected, "px-3")}
            >
              {currencyOption}
            </button>
          );
        })}
      </div>
    </div>
  );
}
