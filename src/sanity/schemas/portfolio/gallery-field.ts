import { defineField } from "sanity";

/**
 * Allowed editorial section placements for project gallery images.
 */
const GALLERY_SECTION_OPTIONS = [
  { title: "Overview Section", value: "overview" },
  { title: "Process Section", value: "process" },
  { title: "Bottom Visual Showcase", value: "showcase" },
];

/**
 * Builds a reusable Sanity gallery array field with alt text, caption, and editorial section slot.
 */
export function createGalleryField(title: string, description?: string) {
  return defineField({
    name: "gallery",
    title,
    description,
    type: "array",
    of: [
      {
        type: "image",
        options: { hotspot: true },
        fields: [
          defineField({ name: "alt", title: "Alt Text", type: "string" }),
          defineField({ name: "caption", title: "Caption", type: "string" }),
          defineField({
            name: "section",
            title: "Editorial Section Placement",
            type: "string",
            options: { list: GALLERY_SECTION_OPTIONS },
          }),
        ],
      },
    ],
  });
}
