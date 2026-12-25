import type {
  AboutProfile,
  ContactChannel,
  ExperienceEntry,
  SiteSettings,
} from "@models/profile.model";
import type { ProfileRepository } from "@models/profile-repository.port";

/**
 * Coordinates global site settings and profile page data via an injected ProfileRepository.
 */
export class ProfileViewModel {
  /**
   * Initializes the ViewModel with an injected ProfileRepository implementation (DIP).
   */
  public constructor(private readonly profileRepository: ProfileRepository) {}

  /**
   * Loads global branding, SEO description, and navigation columns.
   */
  public async loadSiteSettings(): Promise<SiteSettings> {
    return this.profileRepository.getSiteSettings();
  }

  /**
   * Loads biographical content and skills for the About page.
   */
  public async loadAbout(): Promise<AboutProfile | null> {
    return this.profileRepository.getAboutProfile();
  }

  /**
   * Loads work history records for the Experience page.
   */
  public async loadExperiences(): Promise<ExperienceEntry[]> {
    return this.profileRepository.getExperiences();
  }

  /**
   * Loads contact channels for the Contact page.
   */
  public async loadContactChannels(): Promise<ContactChannel[]> {
    return this.profileRepository.getContactChannels();
  }
}
