import type { BrandDetail } from "./brand.model";
import type { CaseStudyDetail, CaseStudyGalleryItem } from "./case-study.model";

/** Primary creative and engineering discipline tracks across the portfolio. */
export type ProjectDiscipline =
  "product-design" | "social-media" | "art-direction" | "engineering";

/** Lifecycle status of a portfolio project. */
export type ProjectStatus = "completed" | "in-progress" | "deprecated-migration";

/** Key technical or traction proof metric shown on project detail pages. */
export interface ProjectMetric {
  value: string;
  label: string;
}

/** Investor-oriented product and technical details for coding projects. */
export interface EngineeringDetail {
  tagline?: string;
  problem?: string;
  solution?: string;
  targetUsers?: string;
  metrics?: ProjectMetric[];
  architectureSummary?: string;
  keyCapabilities?: string[];
  securityHighlights?: string[];
  deploymentPlatform?: string;
  roadmapNext?: string;
  gallery?: CaseStudyGalleryItem[];
}

/** Represents a single portfolio project entry displayed across index and detail views. */
export interface PortfolioProject {
  identifier: string;
  title: string;
  slug: string;
  discipline: ProjectDiscipline;
  clientLocation: string;
  year: string;
  category: string;
  role: string;
  status: ProjectStatus;
  collectionSlug: string;
  collectionTitle: string;
  deliverables: string[];
  techStack: string[];
  liveUrl?: string;
  repositoryUrl?: string;
  coverImageUrl: string;
  coverImageAlt: string;
  summary: string;
  engineeringDetail?: EngineeringDetail;
  brandDetail?: BrandDetail;
  caseStudy?: CaseStudyDetail;
  featured: boolean;
}

/** Represents a curated group of related portfolio projects. */
export interface PortfolioCollection {
  identifier: string;
  title: string;
  slug: string;
  description: string;
  displayOrder: number;
}

/** Supported sortable columns in the projects ledger table. */
export type SortField = "name" | "clientLocation" | "year";

/** Sort direction applied to the active ledger column. */
export type SortDirection = "ascending" | "descending";

/** Active tab displayed inside the main portfolio index view. */
export type PortfolioTab = "projects" | "collections";

/** Filter and search state controlled by legacy ledger components. */
export interface PortfolioFilterState {
  searchQuery: string;
  selectedCategory: string;
  selectedYear: string;
  selectedCollectionSlug: string;
  sortField: SortField;
  sortDirection: SortDirection;
}

/** Represents a single navigation link shown in the header or mobile drawer. */
export interface NavigationLinkItem {
  label: string;
  href: string;
  isActive?: boolean;
}

/** Represents a vertical column of links inside the two-column desktop header. */
export interface NavigationColumn {
  identifier: string;
  items: NavigationLinkItem[];
}
