import { createSanityClient } from "@sanity/sanity-client";
import { isSanityConfigured } from "@sanity/sanity-config";
import type {
  AboutProfile,
  ContactChannel,
  ExperienceEntry,
  SiteSettings,
} from "@models/profile.model";
import type { ProfileRepository } from "@models/profile-repository.port";
import { mapAboutProfile, mapSiteSettings } from "./sanity-profile.mapper";
import {
  ABOUT_PROFILE_GROQ_QUERY,
  CONTACT_CHANNELS_GROQ_QUERY,
  EXPERIENCES_GROQ_QUERY,
  SITE_SETTINGS_GROQ_QUERY,
  type SanityAboutProfileRecord,
  type SanitySiteSettingsRecord,
} from "./sanity-profile.queries";

/**
 * Loads global settings, About, Experience, and Contact content directly from Sanity CMS.
 */
export class SanityProfileRepository implements ProfileRepository {
  /**
   * Fetches global branding, navigation columns, and SEO settings from Sanity.
   */
  public async getSiteSettings(): Promise<SiteSettings> {
    if (!isSanityConfigured()) return mapSiteSettings(null);

    try {
      const record = await createSanityClient().fetch<SanitySiteSettingsRecord | null>(
        SITE_SETTINGS_GROQ_QUERY,
      );
      return mapSiteSettings(record);
    } catch {
      return mapSiteSettings(null);
    }
  }

  /**
   * Fetches the About profile document from Sanity.
   */
  public async getAboutProfile(): Promise<AboutProfile | null> {
    if (!isSanityConfigured()) return null;

    try {
      const record = await createSanityClient().fetch<SanityAboutProfileRecord | null>(
        ABOUT_PROFILE_GROQ_QUERY,
      );
      return mapAboutProfile(record);
    } catch {
      return null;
    }
  }

  /**
   * Fetches all Experience documents from Sanity.
   */
  public async getExperiences(): Promise<ExperienceEntry[]> {
    if (!isSanityConfigured()) return [];

    try {
      return (
        (await createSanityClient().fetch<ExperienceEntry[]>(EXPERIENCES_GROQ_QUERY)) ??
        []
      );
    } catch {
      return [];
    }
  }

  /**
   * Fetches all Contact Channel documents from Sanity.
   */
  public async getContactChannels(): Promise<ContactChannel[]> {
    if (!isSanityConfigured()) return [];

    try {
      return (
        (await createSanityClient().fetch<ContactChannel[]>(
          CONTACT_CHANNELS_GROQ_QUERY,
        )) ?? []
      );
    } catch {
      return [];
    }
  }
}
