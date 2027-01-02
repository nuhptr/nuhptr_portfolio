import type { SanityImageSource } from "@sanity/image-url";
import type { BrandDetail } from "@models/portfolio/brand";
import type { CaseStudyDetail, GallerySectionSlot } from "@models/portfolio/case-study";
import type {
  EngineeringDetail,
  ProjectDiscipline,
  ProjectStatus,
} from "@models/portfolio/portfolio";

/**
 * Raw Sanity gallery image record before CDN URL resolution.
 */
export interface RawGalleryImageRecord extends Record<string, unknown> {
  alt?: string;
  caption?: string;
  section?: GallerySectionSlot;
}

/**
 * Raw Sanity engineering detail record with unresolved gallery images.
 */
export interface RawEngineeringDetailRecord extends Omit<EngineeringDetail, "gallery"> {
  gallery?: RawGalleryImageRecord[];
}

/**
 * Raw Sanity brand detail record with unresolved gallery images.
 */
export interface RawBrandDetailRecord extends Omit<BrandDetail, "gallery"> {
  gallery?: RawGalleryImageRecord[];
}

/**
 * Raw Sanity case study detail record with unresolved gallery images.
 */
export interface RawCaseStudyDetailRecord extends Omit<CaseStudyDetail, "gallery"> {
  gallery?: RawGalleryImageRecord[];
}

/**
 * Raw Sanity document shape returned by GROQ project queries.
 */
export interface SanityProjectRecord {
  _id: string;
  title: string;
  slug: string;
  discipline?: ProjectDiscipline;
  clientLocation: string;
  year: string;
  category: string;
  role?: string;
  status?: ProjectStatus;
  collectionSlug?: string;
  collectionTitle?: string;
  deliverables?: string[];
  techStack?: string[];
  liveUrl?: string;
  repositoryUrl?: string;
  coverImage?: SanityImageSource & { alt?: string };
  summary?: string;
  engineeringDetail?: RawEngineeringDetailRecord;
  brandDetail?: RawBrandDetailRecord;
  caseStudy?: RawCaseStudyDetailRecord;
  featured?: boolean;
}

const PROJECT_PROJECTION = `{
  _id, title, "slug": slug.current, discipline, clientLocation, year, category, role, status,
  "collectionSlug": collection->slug.current, "collectionTitle": collection->title,
  deliverables, techStack, liveUrl, repositoryUrl, coverImage, summary, featured,
  engineeringDetail {
    tagline, problem, solution, targetUsers, metrics[] { value, label },
    architectureSummary, keyCapabilities, securityHighlights, deploymentPlatform, roadmapNext, gallery
  },
  brandDetail {
    brandThesis, industry, brandTone, challenge, artDirection, applications, impact,
    colorPalette[] { name, hex, usage }, typography[] { fontName, role, notes }, gallery
  },
  caseStudy {
    thesis, sector, metrics[] { value, label }, context, intervention, outcomes, impact, learning, gallery
  }
}`;

/**
 * GROQ query fetching all published projects ordered by year descending.
 */
export const PROJECTS_GROQ_QUERY = `*[_type == "project"] | order(year desc, title asc) ${PROJECT_PROJECTION}`;

/**
 * GROQ query fetching a single project matching the supplied slug parameter.
 */
export const SINGLE_PROJECT_GROQ_QUERY = `*[_type == "project" && slug.current == $slug][0] ${PROJECT_PROJECTION}`;

/**
 * GROQ query fetching all curated collections ordered for display.
 */
export const COLLECTIONS_GROQ_QUERY = `*[_type == "collection"] | order(displayOrder asc, title asc) {
  "identifier": _id, title, "slug": slug.current, description, displayOrder
}`;
