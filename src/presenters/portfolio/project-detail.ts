import type { CaseStudyGalleryItem } from "@models/portfolio/case-study";
import type {
  ProjectMetadataRow,
  UnifiedProjectDetailPresentation,
} from "@models/portfolio/editorial";
import type {
  PortfolioProject,
  ProjectMetric,
  ProjectStatus,
} from "@models/portfolio/portfolio";
import {
  buildNormalizedProjectSections,
  partitionGalleryBySection,
} from "./project-sections";

const STATUS_LABELS: Record<ProjectStatus, string> = {
  completed: "Completed",
  "in-progress": "In Progress",
  "deprecated-migration": "Deprecated + On-Migration",
};

/**
 * Extracts the active gallery items from whichever discipline detail block is populated.
 */
function resolveProjectGallery(
  project: PortfolioProject,
): readonly CaseStudyGalleryItem[] {
  if (project.discipline === "engineering")
    return project.engineeringDetail?.gallery ?? [];
  if (project.discipline === "art-direction") return project.brandDetail?.gallery ?? [];
  return project.caseStudy?.gallery ?? [];
}

/**
 * Resolves the lead editorial thesis statement for a project across all disciplines.
 */
function resolveLeadThesis(project: PortfolioProject): string {
  if (project.discipline === "engineering")
    return project.engineeringDetail?.tagline ?? project.summary;
  if (project.discipline === "art-direction")
    return project.brandDetail?.brandThesis ?? project.summary;
  return project.caseStudy?.thesis ?? project.summary;
}

/**
 * Resolves key KPI metrics from engineering or case-study detail blocks.
 */
function resolveProjectMetrics(project: PortfolioProject): readonly ProjectMetric[] {
  return project.discipline === "engineering"
    ? (project.engineeringDetail?.metrics ?? [])
    : (project.caseStudy?.metrics ?? []);
}

/**
 * Builds structured label-value metadata rows for the unified project header.
 */
function buildMetadataRows(project: PortfolioProject): ProjectMetadataRow[] {
  const rows: ProjectMetadataRow[] = [
    { label: "Client / Location", value: project.clientLocation },
    { label: "Role", value: project.role },
    { label: "Year", value: project.year },
  ];

  const sectorValue =
    project.caseStudy?.sector ??
    project.brandDetail?.industry ??
    project.engineeringDetail?.targetUsers;

  if (sectorValue) rows.push({ label: "Sector", value: sectorValue });
  if (project.deliverables.length > 0) {
    rows.push({ label: "Deliverables", value: project.deliverables.join(", ") });
  }
  if (project.techStack.length > 0) {
    rows.push({ label: "Tools & Stack", value: project.techStack.join(", ") });
  }

  return rows;
}

/**
 * Normalizes any portfolio project discipline into a single unified editorial detail contract.
 */
export function presentUnifiedProjectDetail(
  project: PortfolioProject,
): UnifiedProjectDetailPresentation {
  const rawGallery = resolveProjectGallery(project);
  const { overviewImages, processImages, showcaseImages } =
    partitionGalleryBySection(rawGallery);

  return {
    title: project.title,
    categoryLabel: project.category,
    collectionSlug: project.collectionSlug,
    statusLabel: STATUS_LABELS[project.status] ?? "Completed",
    year: project.year,
    leadThesis: resolveLeadThesis(project),
    summary: project.summary,
    liveUrl: project.liveUrl,
    repositoryUrl: project.repositoryUrl,
    coverImageUrl: project.coverImageUrl,
    coverImageAlt: project.coverImageAlt,
    metadataRows: buildMetadataRows(project),
    metrics: resolveProjectMetrics(project),
    sections: buildNormalizedProjectSections(project, overviewImages, processImages),
    showcaseGallery: showcaseImages,
    isVisualHeavy:
      project.discipline === "social-media" || project.discipline === "art-direction",
    colorPalette: project.brandDetail?.colorPalette ?? [],
    typography: project.brandDetail?.typography ?? [],
  };
}
