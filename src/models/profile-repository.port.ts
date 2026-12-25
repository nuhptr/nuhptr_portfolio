import type {
  AboutProfile,
  ContactChannel,
  ExperienceEntry,
  SiteSettings,
} from "./profile.model";

/**
 * Defines the data-access contract for loading global settings and profile pages from CMS.
 */
export interface ProfileRepository {
  /**
   * Retrieves global brand name, SEO description, and navigation columns.
   */
  getSiteSettings(): Promise<SiteSettings>;

  /**
   * Retrieves biographical details, skills, and certifications for the About page.
   */
  getAboutProfile(): Promise<AboutProfile | null>;

  /**
   * Retrieves chronological work experience entries for the Experience page.
   */
  getExperiences(): Promise<ExperienceEntry[]>;

  /**
   * Retrieves direct contact and social channels for the Contact page.
   */
  getContactChannels(): Promise<ContactChannel[]>;
}
