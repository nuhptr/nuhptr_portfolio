import { defineField, defineType } from "sanity";
import {
  pricingAddonObject,
  pricingClientLogoObject,
  pricingFaqObject,
  pricingMentorshipField,
  pricingProcessStepObject,
  pricingTierObject,
} from "./objects";

/**
 * Defines the Sanity document schema for the Freelance Pricing page content.
 */
export const freelancePricingSchema = defineType({
  name: "freelancePricing",
  title: "Freelance Pricing",
  type: "document",
  fields: [
    defineField({
      name: "headline",
      title: "Headline",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "subtext", title: "Subtext", type: "string" }),
    defineField({
      name: "availabilityNote",
      title: "Availability Note",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "trustBadges",
      title: "Trust Badges",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "trustedLogos",
      title: "Trusted Client Logos",
      type: "array",
      of: [pricingClientLogoObject],
    }),
    defineField({
      name: "tiers",
      title: "Pricing Tiers",
      type: "array",
      of: [pricingTierObject],
    }),
    defineField({
      name: "addons",
      title: "Optional Add-ons",
      type: "array",
      of: [pricingAddonObject],
    }),
    pricingMentorshipField,
    defineField({
      name: "processSteps",
      title: "Engagement Process Steps",
      type: "array",
      of: [pricingProcessStepObject],
    }),
    defineField({
      name: "faqs",
      title: "Frequently Asked Questions",
      type: "array",
      of: [pricingFaqObject],
    }),
  ],
  preview: {
    select: { title: "headline", subtitle: "subtext" },
  },
});
