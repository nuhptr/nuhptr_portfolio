import type { SanityImageSource } from "@sanity/image-url";
import { buildSanityImageUrl } from "@sanity/sanity-client";
import type { BrandDetail, BrandGalleryItem } from "@models/brand.model";
import type { CaseStudyDetail, CaseStudyGalleryItem } from "@models/case-study.model";
import type { EngineeringDetail, PortfolioProject } from "@models/portfolio.model";
import type {
  RawBrandDetailRecord,
  RawCaseStudyDetailRecord,
  RawEngineeringDetailRecord,
  RawGalleryImageRecord,
  SanityProjectRecord,
} from "./sanity-project.queries";

/**
 * Resolves raw Sanity gallery images into CDN URLs with editorial section slots.
 */
function mapGalleryItems(
  rawGallery: RawGalleryImageRecord[] | undefined,
  fallbackAlt: string,
): BrandGalleryItem[] {
  return (rawGallery ?? []).map((imageItem) => ({
    imageUrl: buildSanityImageUrl(imageItem as SanityImageSource, 1200),
    alt: imageItem.alt ?? fallbackAlt,
    caption: imageItem.caption,
    section: imageItem.section,
  }));
}

/**
 * Resolves raw Sanity engineering detail records into immutable EngineeringDetail.
 */
function mapEngineeringDetail(
  rawDetail?: RawEngineeringDetailRecord,
): EngineeringDetail | undefined {
  if (!rawDetail) return undefined;
  const gallery: CaseStudyGalleryItem[] | undefined = rawDetail.gallery
    ? mapGalleryItems(rawDetail.gallery, "Engineering visual artifact")
    : undefined;
  return { ...rawDetail, gallery };
}

/**
 * Resolves raw Sanity brand detail records into immutable BrandDetail.
 */
function mapBrandDetail(rawDetail?: RawBrandDetailRecord): BrandDetail | undefined {
  if (!rawDetail) return undefined;
  return {
    ...rawDetail,
    gallery: mapGalleryItems(rawDetail.gallery, "Brand identity artifact"),
  };
}

/**
 * Resolves raw Sanity case study records into immutable CaseStudyDetail.
 */
function mapCaseStudyDetail(
  rawDetail?: RawCaseStudyDetailRecord,
): CaseStudyDetail | undefined {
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
    engineeringDetail: mapEngineeringDetail(record.engineeringDetail),
    brandDetail: mapBrandDetail(record.brandDetail),
    caseStudy: mapCaseStudyDetail(record.caseStudy),
    featured: Boolean(record.featured),
  };
}
