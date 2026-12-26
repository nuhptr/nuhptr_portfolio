import { buildSanityImageUrl } from "@sanity/sanity-client";
import type { AboutProfile, SiteSettings } from "@models/profile.model";
import type {
  SanityAboutProfileRecord,
  SanitySiteSettingsRecord,
} from "./sanity-profile.queries";

/**
 * Maps a raw Sanity siteSettings document into the domain SiteSettings contract.
 */
export function mapSiteSettings(record: SanitySiteSettingsRecord | null): SiteSettings {
  const primaryItems = record?.primaryNavigation ?? [];
  const secondaryItems = record?.secondaryNavigation ?? [];

  return {
    brandName: record?.brandName ?? "",
    defaultDescription: record?.defaultDescription ?? "",
    navigationColumns: [
      { identifier: "primary-column", items: primaryItems },
      { identifier: "secondary-column", items: secondaryItems },
    ],
    availabilityHeadline: record?.availabilityHeadline ?? "",
    availabilitySubtext: record?.availabilitySubtext ?? "",
  };
}

/**
 * Maps a raw Sanity aboutProfile document into AboutProfile with a resolved portrait URL.
 */
export function mapAboutProfile(
  record: SanityAboutProfileRecord | null,
): AboutProfile | null {
  if (!record) return null;
  const portraitImageUrl = record.portraitImage
    ? buildSanityImageUrl(record.portraitImage, 800)
    : undefined;

  return {
    fullName: record.fullName,
    headline: record.headline,
    location: record.location,
    experienceYears: record.experienceYears,
    portraitImageUrl,
    portraitImageAlt: record.portraitImage?.alt ?? `${record.fullName} portrait`,
    bioParagraphs: record.bioParagraphs ?? [],
    education: record.education ?? "",
    languages: record.languages ?? "",
    skillGroups: record.skillGroups ?? [],
    certifications: record.certifications ?? [],
  };
}
