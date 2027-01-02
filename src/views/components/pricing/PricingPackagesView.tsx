import type {
  PricingAddonService,
  PricingCurrency,
  PricingMentorshipOffer,
  PricingSegment,
} from "@models/pricing/pricing";
import { PricingAddonsSection } from "@views/components/pricing/PricingAddonsSection";
import { PricingFilterToolbar } from "@views/components/pricing/PricingFilterToolbar";
import { PricingMentorshipCard } from "@views/components/pricing/PricingMentorshipCard";
import {
  PricingTierCard,
  type PricingTierWithLink,
} from "@views/components/pricing/PricingTierCard";
import { useState } from "react";

/**
 * Presentation props for the interactive freelance packages, add-ons, and 1-on-1 session view.
 */
interface PricingPackagesViewProperties {
  tiers: readonly PricingTierWithLink[];
  addons: readonly PricingAddonService[];
  mentorship: PricingMentorshipOffer;
  mentorshipHref: string;
}

/**
 * Minimalist interactive pricing island with client segment filtering, synchronized
 * IDR / USD currency toggle, add-on services, and a dedicated 1-on-1 session offer.
 */
export function PricingPackagesView({
  tiers,
  addons,
  mentorship,
  mentorshipHref,
}: PricingPackagesViewProperties) {
  const [selectedSegment, setSelectedSegment] = useState<PricingSegment>("enterprise");
  const [selectedCurrency, setSelectedCurrency] = useState<PricingCurrency>("IDR");

  const visibleTiers = tiers.filter(
    (tierItem) => (tierItem.segment ?? "enterprise") === selectedSegment,
  );

  return (
    <div className="space-y-8">
      <section aria-label="Packages and rates" className="space-y-4">
        <PricingFilterToolbar
          selectedSegment={selectedSegment}
          selectedCurrency={selectedCurrency}
          onSelectSegment={setSelectedSegment}
          onSelectCurrency={setSelectedCurrency}
        />

        <ul className="divide-hairline/70 border-hairline/70 divide-y border-t">
          {visibleTiers.map((tierItem) => (
            <PricingTierCard
              key={tierItem.identifier}
              tier={tierItem}
              currency={selectedCurrency}
            />
          ))}
        </ul>
      </section>

      <PricingAddonsSection addons={addons} currency={selectedCurrency} />

      <PricingMentorshipCard
        mentorship={mentorship}
        mentorshipHref={mentorshipHref}
        currency={selectedCurrency}
      />
    </div>
  );
}
