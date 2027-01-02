import { RESUME_FALLBACK_EXPERIENCES } from "@data/resume-fallback.data";
import type {
  AboutProfile,
  ContactChannel,
  ExperienceEntry,
  SiteSettings,
} from "@models/profile.model";
import type { ProfileRepository } from "@models/profile-repository.port";
import {
  mergeAboutWithFallback,
  normalizeContactChannel,
} from "./profile-fallback.helper";
import { ensurePricingNavigationLink } from "./profile-navigation.helper";

/**
 * Coordinates global site settings and profile presentation via an injected ProfileRepository.
 */
export class ProfilePresenter {
  /**
   * Initializes the Presenter with an injected ProfileRepository implementation (DIP).
   */
  public constructor(private readonly profileRepository: ProfileRepository) {}

  /**
   * Loads global branding, SEO description, and navigation columns with the Pricing link ensured.
   */
  public async presentSiteSettings(): Promise<SiteSettings> {
    const siteSettings = await this.profileRepository.getSiteSettings();

    return {
      ...siteSettings,
      navigationColumns: ensurePricingNavigationLink(siteSettings.navigationColumns),
    };
  }

  /**
   * Loads biographical content and skills for the About view, falling back to resume defaults.
   */
  public async presentAbout(): Promise<AboutProfile> {
    const sanityAbout = await this.profileRepository.getAboutProfile();
    return mergeAboutWithFallback(sanityAbout);
  }

  /**
   * Loads work history records for the Experience view, falling back to resume defaults when empty.
   */
  public async presentExperiences(): Promise<ExperienceEntry[]> {
    const sanityExperiences = await this.profileRepository.getExperiences();
    return sanityExperiences.length > 0 ? sanityExperiences : RESUME_FALLBACK_EXPERIENCES;
  }

  /**
   * Loads contact channels for the Contact view and sidebar, converting tel: links to WhatsApp.
   */
  public async presentContactChannels(): Promise<ContactChannel[]> {
    const channels = await this.profileRepository.getContactChannels();

    return channels.map(normalizeContactChannel);
  }
}

/**
 * Factory creating a ProfilePresenter bound to the supplied repository port.
 */
export function createProfilePresenter(
  profileRepository: ProfileRepository,
): ProfilePresenter {
  return new ProfilePresenter(profileRepository);
}
