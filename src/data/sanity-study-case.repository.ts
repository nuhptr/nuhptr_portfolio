import { createSanityClient } from "@sanity/sanity-client";
import { isSanityConfigured } from "@sanity/sanity-config";
import type { StudyCase } from "@models/study-case.model";
import type { StudyCaseRepository } from "@models/study-case-repository.port";
import {
  mapSanityStudyCase,
  SINGLE_STUDY_CASE_GROQ_QUERY,
  STUDY_CASES_GROQ_QUERY,
  type SanityStudyCaseRecord,
} from "./sanity-study-case.queries";

/**
 * Loads standalone study cases exclusively from Sanity CMS.
 */
export class SanityStudyCaseRepository implements StudyCaseRepository {
  /**
   * Fetches all published study cases ordered for display.
   */
  public async getStudyCases(): Promise<StudyCase[]> {
    if (!isSanityConfigured()) return [];
    try {
      const records =
        await createSanityClient().fetch<SanityStudyCaseRecord[]>(STUDY_CASES_GROQ_QUERY);
      return (records ?? []).map(mapSanityStudyCase);
    } catch {
      return [];
    }
  }

  /**
   * Fetches a single study case matching the requested URL slug.
   */
  public async getStudyCaseBySlug(slug: string): Promise<StudyCase | null> {
    if (!isSanityConfigured()) return null;
    try {
      const record = await createSanityClient().fetch<SanityStudyCaseRecord | null>(
        SINGLE_STUDY_CASE_GROQ_QUERY,
        { slug },
      );
      return record ? mapSanityStudyCase(record) : null;
    } catch {
      return null;
    }
  }
}
