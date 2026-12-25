import type { StudyCase } from "@models/study-case.model";
import type { StudyCaseRepository } from "@models/study-case-repository.port";

/**
 * Coordinates standalone study case retrieval via an injected StudyCaseRepository (DIP).
 */
export class StudyCaseViewModel {
  /**
   * Initializes the ViewModel with an abstract StudyCaseRepository implementation.
   */
  public constructor(private readonly studyCaseRepository: StudyCaseRepository) {}

  /**
   * Loads all published study cases for the index page.
   */
  public async loadStudyCases(): Promise<StudyCase[]> {
    return this.studyCaseRepository.getStudyCases();
  }

  /**
   * Loads a single study case by URL slug.
   */
  public async loadStudyCaseDetail(slug: string): Promise<StudyCase | null> {
    return this.studyCaseRepository.getStudyCaseBySlug(slug);
  }
}
