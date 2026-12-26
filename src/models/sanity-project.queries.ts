import type { SanityImageSource } from "@sanity/image-url";
import { buildSanityImageUrl } from "@sanity/sanity-client";
import type { BrandDetail, BrandGalleryItem } from "./brand.model";
import type { CaseStudyDetail, CaseStudyGalleryItem } from "./case-study.model";
import type {
  EngineeringDetail,
  PortfolioProject,
  ProjectDiscipline,
  ProjectStatus,
} from "./portfolio.model";

interface RawBrandGalleryImage extends Record<string, unknown> {
  alt?: string;
  caption?: string;
}

interface RawBrandDetail extends Omit<BrandDetail, "gallery"> {
  gallery?: RawBrandGalleryImage[];
}

interface RawCaseStudyDetail extends Omit<CaseStudyDetail, "gallery"> {
  gallery?: RawBrandGalleryImage[];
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
  engineeringDetail?: EngineeringDetail;
  brandDetail?: RawBrandDetail;
  caseStudy?: RawCaseStudyDetail;
  featured?: boolean;
}

const PROJECT_PROJECTION = `{
  _id, title, "slug": slug.current, discipline, clientLocation, year, category, role, status,
  "collectionSlug": collection->slug.current, "collectionTitle": collection->title,
  deliverables, techStack, liveUrl, repositoryUrl, coverImage, summary, featured,
  engineeringDetail {
    tagline, problem, solution, targetUsers, metrics[] { value, label },
    architectureSummary, keyCapabilities, securityHighlights, deploymentPlatform, roadmapNext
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

/**
 * Resolves raw Sanity gallery images into CDN URLs.
 */
function mapGalleryItems(
  rawGallery: RawBrandGalleryImage[] | undefined,
  fallbackAlt: string,
): BrandGalleryItem[] {
  return (rawGallery ?? []).map((imageItem) => ({
    imageUrl: buildSanityImageUrl(imageItem as SanityImageSource, 1200),
    alt: imageItem.alt ?? fallbackAlt,
    caption: imageItem.caption,
  }));
}

/**
 * Resolves raw Sanity brand detail records into immutable BrandDetail.
 */
function mapBrandDetail(rawDetail?: RawBrandDetail): BrandDetail | undefined {
  if (!rawDetail) return undefined;
  return {
    ...rawDetail,
    gallery: mapGalleryItems(rawDetail.gallery, "Brand identity artifact"),
  };
}

/**
 * Resolves raw Sanity case study records into immutable CaseStudyDetail.
 */
function mapCaseStudyDetail(rawDetail?: RawCaseStudyDetail): CaseStudyDetail | undefined {
  if (!rawDetail) return undefined;
  const gallery: CaseStudyGalleryItem[] = mapGalleryItems(
    rawDetail.gallery,
    "Project visual artifact",
  );
  return { ...rawDetail, gallery };
}

/**
 * Maps a raw Sanity project record into the immutable domain PortfolioProject type.
 */
export function mapSanityProject(record: SanityProjectRecord): PortfolioProject {
  return {
    identifier: record._id,
    title: record.title,
    slug: record.slug,
    discipline: record.discipline ?? "product-design",
    clientLocation: record.clientLocation,
    year: record.year,
    category: record.category,
    role: record.role ?? "Designer",
    status: record.status ?? "completed",
    collectionSlug: record.collectionSlug ?? "",
    collectionTitle: record.collectionTitle ?? "",
    deliverables: record.deliverables ?? [],
    techStack: record.techStack ?? [],
    liveUrl: record.liveUrl,
    repositoryUrl: record.repositoryUrl,
    coverImageUrl: record.coverImage ? buildSanityImageUrl(record.coverImage, 960) : "",
    coverImageAlt: record.coverImage?.alt ?? `${record.title} preview`,
    summary: record.summary ?? "",
    engineeringDetail: record.engineeringDetail,
    brandDetail: mapBrandDetail(record.brandDetail),
    caseStudy: mapCaseStudyDetail(record.caseStudy),
    featured: Boolean(record.featured),
  };
}
