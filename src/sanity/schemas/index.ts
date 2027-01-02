import { aboutProfileSchema } from "./about-profile.schema";
import { blogPostSchema } from "./blog-post.schema";
import { collectionSchema } from "./collection.schema";
import { contactChannelSchema } from "./contact-channel.schema";
import { experienceSchema } from "./experience.schema";
import { freelancePricingSchema } from "./freelance-pricing.schema";
import { projectSchema } from "./project.schema";
import { siteSettingsSchema } from "./site-settings.schema";
import { studyCaseSchema } from "./study-case.schema";

/**
 * Aggregates all Sanity document schemas registered in the embedded Studio.
 */
export const schemaTypes = [
  siteSettingsSchema,
  projectSchema,
  collectionSchema,
  studyCaseSchema,
  blogPostSchema,
  aboutProfileSchema,
  experienceSchema,
  contactChannelSchema,
  freelancePricingSchema,
];
