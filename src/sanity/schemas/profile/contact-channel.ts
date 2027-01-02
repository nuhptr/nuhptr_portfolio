import { defineField, defineType } from "sanity";

/**
 * Defines the Sanity document schema for direct contact and social channels.
 */
export const contactChannelSchema = defineType({
  name: "contactChannel",
  title: "Contact Channel",
  type: "document",
  fields: [
    defineField({
      name: "label",
      title: "Channel Label",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "value",
      title: "Display Value",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "href",
      title: "Link URL (mailto:, tel:, https://)",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "isExternal",
      title: "Open in New Tab",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "displayOrder",
      title: "Display Order",
      type: "number",
      initialValue: 0,
    }),
  ],
  preview: {
    select: { title: "label", subtitle: "value" },
  },
});
