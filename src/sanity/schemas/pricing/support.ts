import { defineArrayMember, defineField } from "sanity";

/**
 * Defines the Sanity array-member object for a freelance engagement process step.
 */
export const pricingProcessStepObject = defineArrayMember({
  type: "object",
  name: "pricingProcessStep",
  title: "Process Step",
  fields: [
    defineField({
      name: "title",
      title: "Step Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "detail",
      title: "Step Detail",
      type: "text",
      rows: 2,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "detail" },
  },
});

/**
 * Defines the Sanity array-member object for a freelance pricing FAQ entry.
 */
export const pricingFaqObject = defineArrayMember({
  type: "object",
  name: "pricingFaq",
  title: "FAQ Item",
  fields: [
    defineField({
      name: "question",
      title: "Question",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "answer",
      title: "Answer",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: "question", subtitle: "answer" },
  },
});

/**
 * Defines the Sanity object field for the affordable 1-on-1 mentorship and portfolio session.
 */
export const pricingMentorshipField = defineField({
  name: "mentorship",
  title: "1-on-1 Session / Mentorship",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Session Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "tagline",
      title: "Session Tagline",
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
    defineField({ name: "duration", title: "Duration & Format", type: "string" }),
    defineField({ name: "ctaLabel", title: "CTA Button Label", type: "string" }),
  ],
});
