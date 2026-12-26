import { defineField, defineType } from "sanity";
import { brandDetailField } from "./brand-detail.schema";
import { engineeringDetailField } from "./engineering-detail.schema";
import {
  caseStudyField,
  PROJECT_DISCIPLINE_OPTIONS,
  PROJECT_STATUS_OPTIONS,
} from "./project-fields.schema";

/**
 * Defines the multi-discipline Sanity document schema for design and coding projects.
 */
export const projectSchema = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Project Name",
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
      name: "discipline",
      title: "Discipline",
      type: "string",
      options: { list: PROJECT_DISCIPLINE_OPTIONS },
      initialValue: "product-design",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "clientLocation",
      title: "Client / Location",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "year",
      title: "Year",
      type: "string",
      description: "Four-digit year (e.g. 2026) or TBC.",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "role", title: "Role", type: "string" }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: { list: PROJECT_STATUS_OPTIONS },
      initialValue: "completed",
    }),
    defineField({
      name: "collection",
      title: "Collection",
      type: "reference",
      to: [{ type: "collection" }],
    }),
    defineField({
      name: "deliverables",
      title: "Deliverables",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "techStack",
      title: "Tools / Tech Stack",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({ name: "liveUrl", title: "Live URL", type: "url" }),
    defineField({ name: "repositoryUrl", title: "Repository URL", type: "url" }),
    defineField({
      name: "coverImage",
      title: "Cover Image",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt Text", type: "string" })],
    }),
    defineField({ name: "summary", title: "Summary", type: "text", rows: 3 }),
    engineeringDetailField,
    brandDetailField,
    caseStudyField,
    defineField({
      name: "featured",
      title: "Featured",
      type: "boolean",
      initialValue: false,
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "discipline", media: "coverImage" },
  },
});
