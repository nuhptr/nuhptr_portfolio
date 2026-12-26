import { defineField } from "sanity";

/**
 * Investor-focused brand positioning, visual system, and gallery fields for art-direction projects.
 */
export const brandDetailField = defineField({
  name: "brandDetail",
  title: "Brand Identity & Art Direction",
  type: "object",
  hidden: ({ document }) => document?.discipline !== "art-direction",
  fields: [
    defineField({ name: "brandThesis", title: "One-Line Brand Thesis", type: "string" }),
    defineField({ name: "industry", title: "Industry / Sector", type: "string" }),
    defineField({ name: "brandTone", title: "Brand Archetype / Tone", type: "string" }),
    defineField({
      name: "challenge",
      title: "Brand Challenge & Market Gap",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "artDirection",
      title: "Art Direction & Logo Rationale",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "applications",
      title: "System Applications",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "impact",
      title: "Commercial Impact & Scalability",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "colorPalette",
      title: "Color Palette Swatches",
      type: "array",
      of: [
        {
          type: "object",
          name: "brandColorSwatch",
          fields: [
            defineField({
              name: "name",
              title: "Color Name",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "hex",
              title: "HEX Code (e.g. #0A0A0A)",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({ name: "usage", title: "Role / Usage", type: "string" }),
          ],
        },
      ],
    }),
    defineField({
      name: "typography",
      title: "Typography System",
      type: "array",
      of: [
        {
          type: "object",
          name: "brandTypographySpec",
          fields: [
            defineField({
              name: "fontName",
              title: "Typeface Name",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "role",
              title: "Role (Display / Body / Mono)",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({ name: "notes", title: "Usage Rationale", type: "string" }),
          ],
        },
      ],
    }),
    defineField({
      name: "gallery",
      title: "Brand Artifact Gallery",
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
