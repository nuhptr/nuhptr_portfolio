/**
 * Client-side DOM filter presenter synchronizing search queries and category
 * selections against statically rendered Astro project rows and category sections.
 */

/**
 * Applies search and category filtering to static works sections and returns the matched count.
 */
export function applyWorksFilter(searchQuery: string, selectedSlug: string): number {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const sections = document.querySelectorAll<HTMLElement>("[data-category-section]");
  let matchedTotal = 0;

  sections.forEach((sectionElement) => {
    const sectionSlug = sectionElement.dataset.categorySection ?? "";
    const matchesCategory = selectedSlug === "all" || sectionSlug === selectedSlug;
    const projectItems =
      sectionElement.querySelectorAll<HTMLElement>("[data-project-item]");
    let visibleInSection = 0;

    projectItems.forEach((itemElement) => {
      const searchableText = itemElement.dataset.searchText ?? "";
      const isVisible =
        matchesCategory &&
        (normalizedQuery === "" || searchableText.includes(normalizedQuery));

      itemElement.hidden = !isVisible;
      if (isVisible) visibleInSection += 1;
    });

    sectionElement.hidden = !matchesCategory || visibleInSection === 0;
    matchedTotal += visibleInSection;
  });

  const emptyNotice = document.querySelector<HTMLElement>("[data-works-empty]");
  if (emptyNotice) emptyNotice.hidden = matchedTotal > 0;

  return matchedTotal;
}
