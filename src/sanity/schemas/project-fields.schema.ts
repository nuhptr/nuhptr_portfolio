/**
 * Allowed primary portfolio disciplines spanning design and engineering tracks.
 */
export const PROJECT_DISCIPLINE_OPTIONS = [
  { title: "Product Design", value: "product-design" },
  { title: "Social Media & Visual", value: "social-media" },
  { title: "Art Direction & Branding", value: "art-direction" },
  { title: "Coding & Engineering", value: "engineering" },
];

/**
 * Allowed project lifecycle status options (matching Figma completed/on-progress states).
 */
export const PROJECT_STATUS_OPTIONS = [
  { title: "Completed", value: "completed" },
  { title: "In Progress", value: "in-progress" },
  { title: "Deprecated + On-Migration", value: "deprecated-migration" },
];

export { caseStudyDetailField as caseStudyField } from "./case-study-detail.schema";

