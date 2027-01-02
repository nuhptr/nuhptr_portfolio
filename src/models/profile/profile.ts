import type { NavigationColumn } from "@models/portfolio/portfolio";

/**
 * Represents global branding, navigation columns, and SEO defaults managed in Sanity.
 */
export interface SiteSettings {
  brandName: string;
  defaultDescription: string;
  navigationColumns: NavigationColumn[];
  availabilityHeadline: string;
  availabilitySubtext: string;
}

/**
 * Represents a grouped set of design or technical capabilities.
 */
export interface SkillGroup {
  title: string;
  items: string[];
}

/**
 * Represents core biographical and capability data shown on the About page.
 */
export interface AboutProfile {
  fullName: string;
  headline: string;
  location: string;
  experienceYears: string;
  portraitImageUrl?: string;
  portraitImageAlt?: string;
  bioParagraphs: string[];
  education: string;
  languages: string;
  skillGroups: SkillGroup[];
  certifications: string[];
}

/**
 * Represents a single work experience record displayed on the Experience page.
 */
export interface ExperienceEntry {
  identifier: string;
  role: string;
  company: string;
  location: string;
  period: string;
  employmentType: string;
  summary: string;
}

/**
 * Represents a direct contact or social channel displayed on the Contact page.
 */
export interface ContactChannel {
  identifier: string;
  label: string;
  value: string;
  href: string;
  isExternal: boolean;
}
