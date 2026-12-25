/**
 * Represents a standalone process study case covering UX research, business, and engineering.
 */
export interface StudyCase {
  identifier: string;
  title: string;
  slug: string;
  scope: string;
  year: string;
  role: string;
  summary: string;
  methods: string[];
  businessProblem: string;
  researchInsights: string[];
  decisions: string[];
  expectedImpact: string;
  figjamUrl?: string;
  displayOrder: number;
}
