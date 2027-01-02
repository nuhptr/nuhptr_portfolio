import type { PricingAddonService, PricingCurrency } from "@models/pricing/pricing";
import {
  PricingTierCard,
  type PricingTierWithLink,
} from "@views/components/pricing/PricingTierCard";
import { useState } from "react";

/**
 * Presentation props for the interactive freelance packages and add-on rates view.
 */
interface PricingPackagesViewProperties {
  tiers: readonly PricingTierWithLink[];
  addons: readonly PricingAddonService[];
}

const CURRENCY_OPTIONS: readonly PricingCurrency[] = ["IDR", "USD"];

/**
 * Minimalist interactive pricing island displaying engagement tiers and add-on services
 * with a synchronized IDR / USD currency toggle.
 */
export function PricingPackagesView({ tiers, addons }: PricingPackagesViewProperties) {
  const [selectedCurrency, setSelectedCurrency] = useState<PricingCurrency>("IDR");

  return (
    <div className="space-y-8">
      <section aria-label="Packages and rates" className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-ink-muted font-mono text-[11px] font-medium tracking-wider uppercase">
            Packages &amp; Rates
          </h2>
          <div
            role="radiogroup"
            aria-label="Display currency"
            className="flex items-center gap-3 font-mono text-[11px] uppercase"
          >
            {CURRENCY_OPTIONS.map((currencyOption) => {
              const isSelected = selectedCurrency === currencyOption;
              const buttonClass = isSelected
                ? "cursor-pointer font-medium text-ink underline underline-offset-4"
                : "cursor-pointer text-ink-muted transition-colors hover:text-ink";
              return (
                <button
                  key={currencyOption}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setSelectedCurrency(currencyOption)}
                  className={buttonClass}
                >
                  {currencyOption}
                </button>
              );
            })}
          </div>
        </div>

        <ul className="divide-hairline/70 border-hairline/70 divide-y border-t">
          {tiers.map((tierItem) => (
            <PricingTierCard
              key={`${tierItem.indexLabel}-${tierItem.name}`}
              tier={tierItem}
              currency={selectedCurrency}
            />
          ))}
        </ul>
      </section>

      {addons.length > 0 && (
        <section
          aria-label="Add-on services"
          className="border-hairline space-y-4 border-t pt-7"
        >
          <h2 className="text-ink-muted font-mono text-[11px] font-medium tracking-wider uppercase">
            Add-On Services
          </h2>
          <ul className="divide-hairline/70 border-hairline/70 divide-y border-t">
            {addons.map((addonItem) => {
              const addonPrice =
                selectedCurrency === "IDR" ? addonItem.priceIdr : addonItem.priceUsd;
              return (
                <li
                  key={addonItem.title}
                  className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-baseline sm:gap-6"
                >
                  <div className="space-y-1">
                    <h3 className="text-ink text-sm font-medium">{addonItem.title}</h3>
                    <p className="text-ink-muted text-xs leading-relaxed">
                      {addonItem.scope}
                    </p>
                  </div>
                  <div className="shrink-0 sm:text-right">
                    <p className="text-ink text-sm font-medium tabular-nums">
                      {addonPrice}
                    </p>
                    <p className="text-ink-subtle mt-0.5 font-mono text-[11px] uppercase">
                      {addonItem.turnaround}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
