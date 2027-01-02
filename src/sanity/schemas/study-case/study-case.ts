import { defineField, defineType } from "sanity";

/**
 * Defines a dedicated Sanity document schema for deep-dive UX, business, and coding study cases.
 */
export const studyCaseSchema = defineType({
  name: "studyCase",
  title: "Study Case",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "scope",
      title: "Scope",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "year",
      title: "Year",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "role", title: "Role", type: "string" }),
    defineField({ name: "summary", title: "Executive Summary", type: "text", rows: 3 }),
    defineField({
      name: "methods",
      title: "Process & Methods",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "businessProblem",
      title: "Business & User Problem",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "researchInsights",
      title: "Validated Research Insights",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "decisions",
      title: "UX, Business & Tech Decisions",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "expectedImpact",
      title: "Business Impact & Outcome",
      type: "text",
      rows: 3,
    }),
    defineField({ name: "figjamUrl", title: "FigJam / Artifact URL", type: "url" }),
    defineField({
      name: "displayOrder",
      title: "Display Order",
      type: "number",
      initialValue: 0,
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "scope" },
  },
});
