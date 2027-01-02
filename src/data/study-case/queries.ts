import type { StudyCase } from "@models/study-case/study-case";

/**
 * Raw Sanity document shape returned by GROQ studyCase queries.
 */
export interface SanityStudyCaseRecord {
  _id: string;
  title: string;
  slug: string;
  scope: string;
  year: string;
  role?: string;
  summary?: string;
  methods?: string[];
  businessProblem?: string;
  researchInsights?: string[];
  decisions?: string[];
  expectedImpact?: string;
  figjamUrl?: string;
  displayOrder?: number;
}

const STUDY_CASE_PROJECTION = `{
  _id,
  title,
  "slug": slug.current,
  scope,
  year,
  role,
  summary,
  methods,
  businessProblem,
  researchInsights,
  decisions,
  expectedImpact,
  figjamUrl,
  displayOrder
}`;

/**
 * GROQ query fetching all published study cases ordered by displayOrder ascending.
 */
export const STUDY_CASES_GROQ_QUERY = `*[_type == "studyCase"] | order(displayOrder asc, year desc) ${STUDY_CASE_PROJECTION}`;

/**
 * GROQ query fetching a single study case by slug.
 */
export const SINGLE_STUDY_CASE_GROQ_QUERY = `*[_type == "studyCase" && slug.current == $slug][0] ${STUDY_CASE_PROJECTION}`;

/**
 * Maps a raw Sanity studyCase record into the immutable domain StudyCase type.
 */
export function mapSanityStudyCase(record: SanityStudyCaseRecord): StudyCase {
  return {
    identifier: record._id,
    title: record.title,
    slug: record.slug,
    scope: record.scope,
    year: record.year,
    role: record.role ?? "Product & UX Researcher",
    summary: record.summary ?? "",
    methods: record.methods ?? [],
    businessProblem: record.businessProblem ?? "",
    researchInsights: record.researchInsights ?? [],
    decisions: record.decisions ?? [],
    expectedImpact: record.expectedImpact ?? "",
    figjamUrl: record.figjamUrl,
    displayOrder: record.displayOrder ?? 0,
  };
}
