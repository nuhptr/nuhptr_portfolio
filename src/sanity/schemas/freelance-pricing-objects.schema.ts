import { defineArrayMember, defineField } from "sanity";

export { pricingTierObject } from "./freelance-pricing-tier.schema";
export {
  pricingFaqObject,
  pricingProcessStepObject,
} from "./freelance-pricing-support.schema";

/**
 * Defines the Sanity array-member object for a trusted client logo item.
 */
export const pricingClientLogoObject = defineArrayMember({
  type: "object",
  name: "pricingClientLogo",
  title: "Client Logo",
  fields: [
    defineField({
      name: "name",
      title: "Client Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "logoImage",
      title: "Logo Image",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt Text", type: "string" })],
    }),
  ],
  preview: {
    select: { title: "name", media: "logoImage" },
  },
});

/**
 * Defines the Sanity array-member object for an optional freelance pricing add-on.
 */
export const pricingAddonObject = defineArrayMember({
  type: "object",
  name: "pricingAddon",
  title: "Pricing Add-on",
  fields: [
    defineField({
      name: "title",
      title: "Add-on Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "scope",
      title: "Scope Summary",
      type: "text",
      rows: 2,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "priceIdr",
      title: "Price (IDR)",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "priceUsd",
      title: "Price (USD)",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "turnaround", title: "Turnaround Time", type: "string" }),
  ],
  preview: {
    select: { title: "title", subtitle: "priceUsd" },
  },
});
