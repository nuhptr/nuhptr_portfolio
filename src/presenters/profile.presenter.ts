import {
  RESUME_FALLBACK_ABOUT,
  RESUME_FALLBACK_EXPERIENCES,
} from "@data/resume-fallback.data";
import type {
  AboutProfile,
  ContactChannel,
  ExperienceEntry,
  SiteSettings,
} from "@models/profile.model";
import type { ProfileRepository } from "@models/profile-repository.port";

/**
 * Merges a Sanity About profile with authoritative resume fallback values when fields are empty.
 */
function mergeAboutWithFallback(sanityAbout: AboutProfile | null): AboutProfile {
  if (!sanityAbout) return RESUME_FALLBACK_ABOUT;

  return {
    fullName: sanityAbout.fullName || RESUME_FALLBACK_ABOUT.fullName,
    headline: sanityAbout.headline || RESUME_FALLBACK_ABOUT.headline,
    location: sanityAbout.location || RESUME_FALLBACK_ABOUT.location,
    experienceYears: sanityAbout.experienceYears || RESUME_FALLBACK_ABOUT.experienceYears,
    portraitImageUrl: sanityAbout.portraitImageUrl,
    portraitImageAlt: sanityAbout.portraitImageAlt,
    bioParagraphs:
      sanityAbout.bioParagraphs.length > 0
        ? sanityAbout.bioParagraphs
        : RESUME_FALLBACK_ABOUT.bioParagraphs,
    education: sanityAbout.education || RESUME_FALLBACK_ABOUT.education,
    languages: sanityAbout.languages || RESUME_FALLBACK_ABOUT.languages,
    skillGroups:
      sanityAbout.skillGroups.length > 0
        ? sanityAbout.skillGroups
        : RESUME_FALLBACK_ABOUT.skillGroups,
    certifications:
      sanityAbout.certifications.length > 0
        ? sanityAbout.certifications
        : RESUME_FALLBACK_ABOUT.certifications,
  };
}

/**
 * Coordinates global site settings and profile presentation via an injected ProfileRepository.
 */
export class ProfilePresenter {
  /**
   * Initializes the Presenter with an injected ProfileRepository implementation (DIP).
   */
  public constructor(private readonly profileRepository: ProfileRepository) {}

  /**
   * Loads global branding, SEO description, and navigation columns.
   */
  public async presentSiteSettings(): Promise<SiteSettings> {
    return this.profileRepository.getSiteSettings();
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
   * Loads contact channels for the Contact view.
   */
  public async presentContactChannels(): Promise<ContactChannel[]> {
    return this.profileRepository.getContactChannels();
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
