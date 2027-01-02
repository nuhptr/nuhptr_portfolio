import type { StudyCase } from "@models/study-case/study-case";
import type { StudyCaseRepository } from "@models/study-case/repository";

/**
 * Coordinates standalone study case presentation via an injected StudyCaseRepository (DIP).
 */
export class StudyCasePresenter {
  /**
   * Initializes the Presenter with an abstract StudyCaseRepository implementation.
   */
  public constructor(private readonly studyCaseRepository: StudyCaseRepository) {}

  /**
   * Loads all published study cases for the index view.
   */
  public async presentStudyCases(): Promise<StudyCase[]> {
    return this.studyCaseRepository.getStudyCases();
  }

  /**
   * Loads a single study case by URL slug.
   */
  public async presentStudyCaseDetail(slug: string): Promise<StudyCase | null> {
    return this.studyCaseRepository.getStudyCaseBySlug(slug);
  }
}

/**
 * Factory creating a StudyCasePresenter bound to the supplied repository port.
 */
export function createStudyCasePresenter(
  studyCaseRepository: StudyCaseRepository,
): StudyCasePresenter {
  return new StudyCasePresenter(studyCaseRepository);
}
