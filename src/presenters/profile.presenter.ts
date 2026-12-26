import type {
  AboutProfile,
  ContactChannel,
  ExperienceEntry,
  SiteSettings,
} from "@models/profile.model";
import type { ProfileRepository } from "@models/profile-repository.port";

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
   * Loads biographical content and skills for the About view.
   */
  public async presentAbout(): Promise<AboutProfile | null> {
    return this.profileRepository.getAboutProfile();
  }

  /**
   * Loads work history records for the Experience view.
   */
  public async presentExperiences(): Promise<ExperienceEntry[]> {
    return this.profileRepository.getExperiences();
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
