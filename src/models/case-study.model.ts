import type { ProjectMetric } from "./portfolio.model";

/**
 * Represents a curated visual artifact (UI screen, flow, or deck slide) from Sanity.
 */
export interface CaseStudyGalleryItem {
  imageUrl: string;
  alt: string;
  caption?: string;
}

/**
 * Investor-oriented case study fields shared across Product Design, UI/UX, and Social/Deck projects.
 */
export interface CaseStudyDetail {
  thesis?: string;
  sector?: string;
  metrics?: ProjectMetric[];
  context?: string;
  intervention?: string;
  outcomes?: string[];
  impact?: string;
  learning?: string;
  gallery?: CaseStudyGalleryItem[];
}
