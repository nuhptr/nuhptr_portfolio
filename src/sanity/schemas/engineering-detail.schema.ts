import { defineField } from "sanity";
import { createGalleryField } from "./gallery-field.schema";

/**
 * Investor-focused technical and business due-diligence fields for coding projects.
 */
export const engineeringDetailField = defineField({
  name: "engineeringDetail",
  title: "Engineering & Investor Brief",
  type: "object",
  hidden: ({ document }) => document?.discipline !== "engineering",
  fields: [
    defineField({ name: "tagline", title: "One-Line Value Proposition", type: "string" }),
    defineField({
      name: "problem",
      title: "Market / Workflow Problem",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "solution",
      title: "Product Solution & Thesis",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "targetUsers",
      title: "Target Users & Use Case",
      type: "string",
    }),
    defineField({
      name: "metrics",
      title: "Key Traction & Technical Signals",
      type: "array",
      of: [
        {
          type: "object",
          name: "projectMetric",
          fields: [
            defineField({
              name: "value",
              title: "Metric Value",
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
      name: "architectureSummary",
      title: "System Architecture",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "keyCapabilities",
      title: "Shipped Capabilities",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "securityHighlights",
      title: "Security & Reliability",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "deploymentPlatform",
      title: "Deployment Infrastructure",
      type: "string",
    }),
    defineField({
      name: "roadmapNext",
      title: "Next Scaling Milestone",
      type: "text",
      rows: 2,
    }),
    createGalleryField(
      "Technical & Visual Showcase Gallery",
      "Optional architecture diagrams, interface screenshots, or product visual artifacts.",
    ),
  ],
});
