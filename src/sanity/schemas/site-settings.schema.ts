import { defineField, defineType } from "sanity";

const navigationLinkFields = [
  defineField({
    name: "label",
    title: "Label",
    type: "string",
    validation: (rule) => rule.required(),
  }),
  defineField({
    name: "href",
    title: "URL / Path",
    type: "string",
    validation: (rule) => rule.required(),
  }),
];

/**
 * Defines global branding, SEO metadata, and two-column navigation links in Sanity.
 */
export const siteSettingsSchema = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "brandName",
      title: "Brand Wordmark",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "defaultDescription",
      title: "Default SEO Description",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "primaryNavigation",
      title: "Primary Navigation Column",
      type: "array",
      of: [{ type: "object", name: "primaryNavLink", fields: navigationLinkFields }],
    }),
    defineField({
      name: "secondaryNavigation",
      title: "Secondary Navigation Column",
      type: "array",
      of: [{ type: "object", name: "secondaryNavLink", fields: navigationLinkFields }],
    }),
    defineField({
      name: "availabilityHeadline",
      title: "Contact Availability Headline",
      type: "string",
    }),
    defineField({
      name: "availabilitySubtext",
      title: "Contact Availability Subtext",
      type: "string",
    }),
  ],
  preview: {
    select: { title: "brandName", subtitle: "defaultDescription" },
  },
});
