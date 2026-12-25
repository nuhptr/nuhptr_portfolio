import { defineField } from "sanity";

/**
 * Structured investor-grade fields for Product Design, UI/UX, and Social Media & Deck projects.
 */
export const caseStudyDetailField = defineField({
  name: "caseStudy",
  title: "Case Study & Investor Memo",
  type: "object",
  hidden: ({ document }) =>
    document?.discipline === "engineering" ||
    document?.discipline === "art-direction",
  fields: [
    defineField({
      name: "thesis",
      title: "One-Line Investment / Product Thesis",
      type: "string",
    }),
    defineField({
      name: "sector",
      title: "Industry / Sector",
      type: "string",
    }),
    defineField({
      name: "metrics",
      title: "Key Signals & Metrics (2–4 KPIs)",
      type: "array",
      of: [
        {
          type: "object",
          name: "caseStudyMetric",
          fields: [
            defineField({
              name: "value",
              title: "Metric Value (e.g. 9K → 13K, -35%)",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "label",
              title: "Metric Label",
              type: "string",
              validation: (rule) => rule.required(),
            }),
          ],
        },
      ],
    }),
    defineField({
      name: "context",
      title: "Market Friction / Diagnostic Context",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "intervention",
      title: "Product / UX / Narrative Intervention",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "outcomes",
      title: "Key Shipped Outcomes & Structural Changes",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "impact",
      title: "Commercial Impact & Business Leverage",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "learning",
      title: "Strategic Diligence Takeaway",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "gallery",
      title: "Visual Showcase Gallery (Screens / Slides)",
      type: "array",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({ name: "alt", title: "Alt Text", type: "string" }),
            defineField({ name: "caption", title: "Caption", type: "string" }),
          ],
        },
      ],
    }),
  ],
});
