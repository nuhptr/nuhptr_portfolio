import type { SanityImageSource } from "@sanity/image-url";
import type { NavigationLinkItem } from "@models/portfolio/portfolio";
import type { AboutProfile } from "@models/profile/profile";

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
