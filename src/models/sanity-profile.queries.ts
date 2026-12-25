import type { SanityImageSource } from "@sanity/image-url";
import { buildSanityImageUrl } from "@sanity/sanity-client";
import type { NavigationLinkItem } from "./portfolio.model";
import type { AboutProfile, SiteSettings } from "./profile.model";

/**
 * Raw Sanity document shape returned by the aboutProfile singleton query.
 */
export interface SanityAboutProfileRecord extends Omit<
  AboutProfile,
  "portraitImageUrl" | "portraitImageAlt"
> {
  portraitImage?: SanityImageSource & { alt?: string };
}

/**
 * Raw Sanity document shape returned by the siteSettings singleton query.
 */
export interface SanitySiteSettingsRecord {
  brandName?: string;
  defaultDescription?: string;
  primaryNavigation?: NavigationLinkItem[];
  secondaryNavigation?: NavigationLinkItem[];
  availabilityHeadline?: string;
  availabilitySubtext?: string;
}

/**
 * GROQ query fetching the singleton siteSettings document.
 */
export const SITE_SETTINGS_GROQ_QUERY = `*[_type == "siteSettings"][0] {
  brandName,
  defaultDescription,
  primaryNavigation[] { label, href },
  secondaryNavigation[] { label, href },
  availabilityHeadline,
  availabilitySubtext
}`;

/**
 * GROQ query fetching the singleton aboutProfile document.
 */
export const ABOUT_PROFILE_GROQ_QUERY = `*[_type == "aboutProfile"][0] {
  fullName,
  headline,
  location,
  experienceYears,
  portraitImage,
  bioParagraphs,
  education,
  languages,
  skillGroups[] { title, items },
  certifications
}`;

/**
 * GROQ query fetching all experience entries ordered by displayOrder ascending.
 */
export const EXPERIENCES_GROQ_QUERY = `*[_type == "experience"] | order(displayOrder asc) {
  "identifier": _id,
  role,
  company,
  location,
  period,
  employmentType,
  summary
}`;

/**
 * GROQ query fetching all contact channels ordered by displayOrder ascending.
 */
export const CONTACT_CHANNELS_GROQ_QUERY = `*[_type == "contactChannel"] | order(displayOrder asc) {
  "identifier": _id,
  label,
  value,
  href,
  isExternal
}`;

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
