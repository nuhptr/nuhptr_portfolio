import { defineArrayMember, defineField } from "sanity";

/**
 * Defines the Sanity array-member object for a freelance pricing tier card.
 */
export const pricingTierObject = defineArrayMember({
  type: "object",
  name: "pricingTier",
  title: "Pricing Tier",
  fields: [
    defineField({
      name: "segment",
      title: "Client Segment",
      type: "string",
      options: {
        layout: "radio",
        list: [
          { title: "Startup & Enterprise", value: "enterprise" },
          { title: "UMKM / Growing", value: "umkm" },
        ],
      },
      initialValue: "enterprise",
    }),
    defineField({
      name: "name",
      title: "Tier Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "tagline",
      title: "Tagline",
      type: "text",
      rows: 2,
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "cadence", title: "Billing Cadence", type: "string" }),
    defineField({ name: "pricePrefix", title: "Price Prefix", type: "string" }),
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
    defineField({ name: "scopeCap", title: "Scope Cap", type: "string" }),
    defineField({ name: "idealFor", title: "Ideal For", type: "string" }),
    defineField({
      name: "deliverables",
      title: "Deliverables",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "riskReversalNote",
      title: "Risk Reversal Note",
      type: "string",
    }),
    defineField({ name: "badgeLabel", title: "Badge Label", type: "string" }),
    defineField({
      name: "isFeatured",
      title: "Featured Tier",
      type: "boolean",
      initialValue: false,
    }),
    defineField({ name: "ctaLabel", title: "CTA Button Label", type: "string" }),
  ],
  preview: {
    select: { title: "name", subtitle: "priceUsd" },
  },
});
