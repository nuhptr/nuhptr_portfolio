import { aboutProfileSchema } from "./profile/about-profile";
import { blogPostSchema } from "./blog/blog-post";
import { collectionSchema } from "./portfolio/collection";
import { contactChannelSchema } from "./profile/contact-channel";
import { experienceSchema } from "./profile/experience";
import { freelancePricingSchema } from "./pricing/pricing";
import { projectSchema } from "./portfolio/project";
import { siteSettingsSchema } from "./profile/site-settings";
import { studyCaseSchema } from "./study-case/study-case";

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
