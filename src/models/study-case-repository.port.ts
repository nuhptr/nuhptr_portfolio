import type { StudyCase } from "./study-case.model";

/**
 * Defines the data-access contract for loading standalone study cases from CMS.
 */
export interface StudyCaseRepository {
  /**
   * Retrieves all published study cases ordered for editorial display.
   */
  getStudyCases(): Promise<StudyCase[]>;

  /**
   * Retrieves a single study case matching the requested URL slug.
   */
  getStudyCaseBySlug(slug: string): Promise<StudyCase | null>;
}
