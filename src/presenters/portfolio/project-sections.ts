import type { CaseStudyGalleryItem } from "@models/portfolio/case-study";
import type { ProjectEditorialSection } from "@models/portfolio/editorial";
import type { PortfolioProject } from "@models/portfolio/portfolio";

interface RawEditorialSection {
  readonly heading: string;
  readonly body?: string;
  readonly bullets?: readonly string[];
}

/**
 * Splits project gallery items into overview, process, and bottom showcase buckets.
 */
export function partitionGalleryBySection(gallery: readonly CaseStudyGalleryItem[]): {
  overviewImages: CaseStudyGalleryItem[];
  processImages: CaseStudyGalleryItem[];
  showcaseImages: CaseStudyGalleryItem[];
} {
  const overviewImages: CaseStudyGalleryItem[] = [];
  const processImages: CaseStudyGalleryItem[] = [];
  const showcaseImages: CaseStudyGalleryItem[] = [];

  for (const galleryItem of gallery) {
    if (galleryItem.section === "overview") overviewImages.push(galleryItem);
    else if (galleryItem.section === "process") processImages.push(galleryItem);
    else showcaseImages.push(galleryItem);
  }

  return { overviewImages, processImages, showcaseImages };
}

/**
 * Filters out empty sections and attaches overview and process gallery items to sections 1 and 2.
 */
function finalizeEditorialSections(
  candidates: readonly RawEditorialSection[],
  overviewImages: readonly CaseStudyGalleryItem[],
  processImages: readonly CaseStudyGalleryItem[],
): ProjectEditorialSection[] {
  const populated = candidates.filter(
    (candidate) =>
      Boolean(candidate.body?.trim()) || (candidate.bullets?.length ?? 0) > 0,
  );

  return populated.map((section, sectionIndex) => ({
    ...section,
    images: sectionIndex === 0 ? overviewImages : sectionIndex === 1 ? processImages : [],
  }));
}

/**
 * Builds normalized editorial sections for any portfolio project discipline.
 */
export function buildNormalizedProjectSections(
  project: PortfolioProject,
  overviewImages: readonly CaseStudyGalleryItem[],
  processImages: readonly CaseStudyGalleryItem[],
): ProjectEditorialSection[] {
  if (project.discipline === "engineering" && project.engineeringDetail) {
    const detail = project.engineeringDetail;
    return finalizeEditorialSections(
      [
        { heading: "Problem & Product Thesis", body: detail.problem },
        {
          heading: "Solution & System Architecture",
          body: detail.solution ?? detail.architectureSummary,
        },
        {
          heading: "Shipped Capabilities",
          body: detail.solution ? detail.architectureSummary : undefined,
          bullets: detail.keyCapabilities,
        },
        {
          heading: "Security, Reliability & Next Milestone",
          body: detail.roadmapNext,
          bullets: detail.securityHighlights,
        },
      ],
      overviewImages,
      processImages,
    );
  }

  if (project.discipline === "art-direction" && project.brandDetail) {
    const detail = project.brandDetail;
    return finalizeEditorialSections(
      [
        { heading: "Brand Challenge & Market Gap", body: detail.challenge },
        { heading: "Art Direction & Identity Rationale", body: detail.artDirection },
        { heading: "System Applications", bullets: detail.applications },
        { heading: "Commercial Impact & Scalability", body: detail.impact },
      ],
      overviewImages,
      processImages,
    );
  }

  const caseStudy = project.caseStudy;
  return finalizeEditorialSections(
    [
      {
        heading: "Context & Diagnostic Framing",
        body: caseStudy?.context ?? project.summary,
      },
      { heading: "Design Intervention & Craft", body: caseStudy?.intervention },
      { heading: "Key Shipped Outcomes", bullets: caseStudy?.outcomes },
      {
        heading: "Commercial Impact & Takeaway",
        body:
          [caseStudy?.impact, caseStudy?.learning].filter(Boolean).join("\n\n") ||
          undefined,
      },
    ],
    overviewImages,
    processImages,
  );
}
