import { defineField, defineType } from "sanity";

/**
 * Defines the Sanity document schema for the About page profile content.
 */
export const aboutProfileSchema = defineType({
  name: "aboutProfile",
  title: "About Profile",
  type: "document",
  fields: [
    defineField({
      name: "fullName",
      title: "Full Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "headline",
      title: "Headline",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "experienceYears", title: "Experience Summary", type: "string" }),
    defineField({
      name: "portraitImage",
      title: "Portrait Photo",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt Text", type: "string" })],
    }),
    defineField({
      name: "bioParagraphs",
      title: "Bio Paragraphs",
      type: "array",
      of: [{ type: "text" }],
    }),
    defineField({ name: "education", title: "Education", type: "string" }),
    defineField({ name: "languages", title: "Languages", type: "string" }),
    defineField({
      name: "skillGroups",
      title: "Skill Groups",
      type: "array",
      of: [
        {
          type: "object",
          name: "skillGroup",
          fields: [
            defineField({
              name: "title",
              title: "Group Title",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "items",
              title: "Skills",
              type: "array",
              of: [{ type: "string" }],
            }),
          ],
        },
      ],
    }),
    defineField({
      name: "certifications",
      title: "Certifications & Mentorship",
      type: "array",
      of: [{ type: "string" }],
    }),
  ],
  preview: {
    select: { title: "fullName", subtitle: "headline" },
  },
});
