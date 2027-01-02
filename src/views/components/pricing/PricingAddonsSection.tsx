import type { PricingAddonService, PricingCurrency } from "@models/pricing/pricing";

/**
 * Presentation props for the optional add-on services list.
 */
interface PricingAddonsSectionProperties {
  addons: readonly PricingAddonService[];
  currency: PricingCurrency;
}

/**
 * Renders the editorial list of optional freelance add-on services synced to the active currency.
 */
export function PricingAddonsSection({
  addons,
  currency,
}: PricingAddonsSectionProperties) {
  if (addons.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Add-on services"
      className="border-hairline space-y-4 border-t pt-7"
    >
      <h2 className="text-ink-muted font-mono text-[11px] font-medium tracking-wider uppercase">
        Add-On Services
      </h2>
      <ul className="divide-hairline/70 border-hairline/70 divide-y border-t">
        {addons.map((addonItem) => {
          const addonPrice = currency === "IDR" ? addonItem.priceIdr : addonItem.priceUsd;
          return (
            <li
              key={addonItem.title}
              className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-baseline sm:gap-6"
            >
              <div className="space-y-1">
                <h3 className="text-ink text-sm font-medium">{addonItem.title}</h3>
                <p className="text-ink-muted leading-description text-xs">
                  {addonItem.scope}
                </p>
              </div>
              <div className="shrink-0 sm:text-right">
                <p className="text-ink text-sm font-medium tabular-nums">{addonPrice}</p>
                <p className="text-ink-subtle mt-0.5 font-mono text-[11px] uppercase">
                  {addonItem.turnaround}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
