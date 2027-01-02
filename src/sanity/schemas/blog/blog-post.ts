import { defineField, defineType } from "sanity";

/**
 * Defines the Sanity document schema for editorial blog articles.
 */
export const blogPostSchema = defineType({
  name: "blogPost",
  title: "Blog Post",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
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
      name: "category",
      title: "Category",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Published Date",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "readingTime",
      title: "Reading Time",
      type: "string",
      description: "Example: 5 min read",
    }),
    defineField({
      name: "authorName",
      title: "Author",
      type: "string",
      initialValue: "Adi Nugraha Putra",
    }),
    defineField({
      name: "excerpt",
      title: "Standfirst / Excerpt",
      type: "text",
      rows: 3,
      description:
        "Hook the reader in 1-2 sentences by hinting at who is affected, the core tension, and why it matters—woven naturally in prose without literal 5W+1H labels.",
    }),
    defineField({
      name: "keyTakeaways",
      title: "Executive Key Takeaways",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "coverImage",
      title: "Cover Image",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt Text", type: "string" })],
    }),
    defineField({
      name: "body",
      title: "Article Body",
      type: "array",
      of: [{ type: "block" }],
      description:
        "Weave natural 5W+1H storytelling flow seamlessly in prose: set the scene and context (who, when, where) → surface the tension and why it matters → walk through how it was solved. Never print literal 'What/When/Who/How' labels.",
    }),
    defineField({
      name: "featured",
      title: "Featured",
      type: "boolean",
      initialValue: false,
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "publishedAt", media: "coverImage" },
  },
});
