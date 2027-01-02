import type {
  CategoryOpenerVariant,
  ProjectCategoryGroup,
} from "@models/portfolio/editorial";
import type { PortfolioProject } from "@models/portfolio/portfolio";

interface CategoryChapterDefinition {
  readonly slug: string;
  readonly title: string;
  readonly titleLines: readonly string[];
  readonly partLabel: string;
  readonly openerVariant: CategoryOpenerVariant;
  readonly description: string;
}

const CATEGORY_CHAPTER_DEFINITIONS: readonly CategoryChapterDefinition[] = [
  {
    slug: "product-design",
    title: "Product Design",
    titleLines: ["PRODUCT", "DESIGN"],
    partLabel: "PART 1",
    openerVariant: "product",
    description:
      "End-to-end digital products, fintech platforms, and scalable design systems.",
  },
  {
    slug: "ui-ux",
    title: "UI / UX",
    titleLines: ["UI / UX", "SYSTEMS"],
    partLabel: "PART 2",
    openerVariant: "product",
    description:
      "Interface architecture, onboarding flows, and usability-focused redesigns.",
  },
  {
    slug: "social-media",
    title: "Social Media & Decks",
    titleLines: ["SOCIAL MEDIA", "& DECKS"],
    partLabel: "PART 3",
    openerVariant: "social",
    description:
      "Editorial campaign visuals, investor pitch decks, and storytelling systems.",
  },
  {
    slug: "art-direction",
    title: "Art Direction & Branding",
    titleLines: ["ART DIRECTION", "& BRANDING"],
    partLabel: "PART 4",
    openerVariant: "art",
    description:
      "Brand identity systems, typography hierarchies, and visual art direction.",
  },
  {
    slug: "engineering",
    title: "Engineering",
    titleLines: ["CODING &", "ENGINEERING"],
    partLabel: "PART 5",
    openerVariant: "engineering",
    description:
      "Production web applications, architecture blueprints, and shipped software.",
  },
];

/**
 * Resolves the editorial chapter slug for a given portfolio project.
 */
function resolveCategoryChapterSlug(project: PortfolioProject): string {
  if (project.discipline === "engineering") return "engineering";
  if (project.discipline === "art-direction") return "art-direction";
  if (project.discipline === "social-media") return "social-media";

  const normalizedCategory = project.category.toLowerCase();
  const normalizedCollection = project.collectionSlug.toLowerCase();
  const isInterfaceExperienceTrack =
    normalizedCategory.includes("ui/ux") ||
    normalizedCategory.includes("ui / ux") ||
    normalizedCollection.includes("ui-ux");

  return isInterfaceExperienceTrack ? "ui-ux" : "product-design";
}

/**
 * Groups portfolio projects into ordered editorial chapters, omitting empty chapters.
 */
export function groupProjectsByEditorialCategory(
  projects: readonly PortfolioProject[],
): ProjectCategoryGroup[] {
  const buckets = new Map<string, PortfolioProject[]>();

  for (const project of projects) {
    const chapterSlug = resolveCategoryChapterSlug(project);
    const existingGroup = buckets.get(chapterSlug) ?? [];
    existingGroup.push(project);
    buckets.set(chapterSlug, existingGroup);
  }

  return CATEGORY_CHAPTER_DEFINITIONS.reduce<ProjectCategoryGroup[]>(
    (orderedGroups, definition) => {
      const groupedProjects = buckets.get(definition.slug);
      if (groupedProjects && groupedProjects.length > 0) {
        orderedGroups.push({ ...definition, projects: groupedProjects });
      }
      return orderedGroups;
    },
    [],
  );
}
