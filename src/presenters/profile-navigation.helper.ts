import type { NavigationColumn, NavigationLinkItem } from "@models/portfolio.model";

const PRICING_LINK_ITEM: NavigationLinkItem = {
  label: "Pricing",
  href: "/pricing",
};

/**
 * Normalizes a navigation path by trimming whitespace and trailing slashes for reliable matching.
 */
function normalizeNavigationHref(href: string): string {
  const trimmedHref = href.trim().toLowerCase();

  return trimmedHref.length > 1 ? trimmedHref.replace(/\/+$/, "") : trimmedHref;
}

/**
 * Determines whether any navigation column already contains a link pointing to the Pricing route.
 */
function hasPricingLink(navigationColumns: NavigationColumn[]): boolean {
  return navigationColumns.some((column) =>
    column.items.some((item) => normalizeNavigationHref(item.href) === "/pricing"),
  );
}

/**
 * Computes the insertion index inside a navigation column right after Experience or before Contact.
 */
function resolvePricingInsertionIndex(items: NavigationLinkItem[]): number {
  const experienceIndex = items.findIndex(
    (item) =>
      normalizeNavigationHref(item.href) === "/experience" ||
      item.label.trim().toLowerCase() === "experience",
  );

  if (experienceIndex !== -1) {
    return experienceIndex + 1;
  }

  const contactIndex = items.findIndex(
    (item) =>
      normalizeNavigationHref(item.href) === "/contact" ||
      item.label.trim().toLowerCase() === "contact",
  );

  return contactIndex !== -1 ? contactIndex : items.length;
}

/**
 * Ensures the Pricing link exists in the second navigation column without duplicating an existing entry.
 */
export function ensurePricingNavigationLink(
  navigationColumns: NavigationColumn[],
): NavigationColumn[] {
  if (hasPricingLink(navigationColumns)) {
    return navigationColumns;
  }

  if (navigationColumns.length === 0) {
    return [{ identifier: "primary-navigation", items: [PRICING_LINK_ITEM] }];
  }

  const targetColumnIndex = navigationColumns.length > 1 ? 1 : 0;

  return navigationColumns.map((column, columnIndex) => {
    if (columnIndex !== targetColumnIndex) {
      return column;
    }

    const insertionIndex = resolvePricingInsertionIndex(column.items);
    const updatedItems = [
      ...column.items.slice(0, insertionIndex),
      PRICING_LINK_ITEM,
      ...column.items.slice(insertionIndex),
    ];

    return {
      ...column,
      items: updatedItems,
    };
  });
}
