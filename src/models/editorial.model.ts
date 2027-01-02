import type { BrandColorSwatch, BrandTypographySpec } from "./brand.model";
import type { CaseStudyGalleryItem } from "./case-study.model";
import type { PortfolioProject, ProjectMetric } from "./portfolio.model";

/**
 * Visual theme variant for an editorial category chapter opener.
 */
export type CategoryOpenerVariant = "product" | "social" | "art" | "engineering";

/**
 * Represents a grouped editorial chapter of portfolio projects on the home index.
 */
export interface ProjectCategoryGroup {
  readonly slug: string;
  readonly title: string;
  readonly titleLines: readonly string[];
  readonly partLabel: string;
  readonly openerVariant: CategoryOpenerVariant;
  readonly description: string;
  readonly projects: readonly PortfolioProject[];
}

/**
 * Represents a single label-value metadata row in the unified project detail header.
 */
export interface ProjectMetadataRow {
  readonly label: string;
  readonly value: string;
}

/**
 * Single crumb item inside an editorial breadcrumb navigation trail.
 */
export interface BreadcrumbTrailItem {
  readonly label: string;
  readonly href?: string;
}

/**
 * Represents one normalized editorial narrative section with optional bullets and images.
 */
export interface ProjectEditorialSection {
  readonly heading: string;
  readonly body?: string;
  readonly bullets?: readonly string[];
  readonly images: readonly CaseStudyGalleryItem[];
}

/**
 * Unified presentation contract normalizing all project disciplines for the detail view.
 */
export interface UnifiedProjectDetailPresentation {
  readonly title: string;
  readonly categoryLabel: string;
  readonly collectionSlug: string;
  readonly statusLabel: string;
  readonly year: string;
  readonly leadThesis: string;
  readonly summary: string;
  readonly liveUrl?: string;
  readonly repositoryUrl?: string;
  readonly coverImageUrl: string;
  readonly coverImageAlt: string;
  readonly metadataRows: readonly ProjectMetadataRow[];
  readonly metrics: readonly ProjectMetric[];
  readonly sections: readonly ProjectEditorialSection[];
  readonly showcaseGallery: readonly CaseStudyGalleryItem[];
  readonly isVisualHeavy: boolean;
  readonly colorPalette: readonly BrandColorSwatch[];
  readonly typography: readonly BrandTypographySpec[];
}
