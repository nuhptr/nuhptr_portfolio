import type { NavigationColumn, NavigationLinkItem } from "@models/portfolio/portfolio";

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
 * Determines whether a navigation link duplicates the Resume channel already listed in contact links.
 */
function isDuplicateResumeLink(item: NavigationLinkItem): boolean {
  const normalizedLabel = item.label.trim().toLowerCase();
  const normalizedHref = normalizeNavigationHref(item.href);

  return (
    normalizedLabel === "resume" ||
    normalizedLabel === "short resume" ||
    normalizedHref.includes("short-resume")
  );
}

/**
 * Removes duplicate Resume links from top navigation and ensures Pricing exists in column two.
 */
export function ensurePricingNavigationLink(
  navigationColumns: NavigationColumn[],
): NavigationColumn[] {
  const cleanedColumns = navigationColumns.map((column) => ({
    ...column,
    items: column.items
      .filter((item) => !isDuplicateResumeLink(item))
      .map((item) =>
        item.label.trim().toLowerCase() === "study case"
          ? { ...item, label: "Case Studies" }
          : item,
      ),
  }));

  if (hasPricingLink(cleanedColumns)) {
    return cleanedColumns;
  }

  if (cleanedColumns.length === 0) {
    return [{ identifier: "primary-navigation", items: [PRICING_LINK_ITEM] }];
  }

  const targetColumnIndex = cleanedColumns.length > 1 ? 1 : 0;

  return cleanedColumns.map((column, columnIndex) => {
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
