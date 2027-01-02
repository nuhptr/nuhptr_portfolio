import { createClient, type SanityClient } from "@sanity/client";
import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import { getSanityConfiguration } from "./sanity-config";

/**
 * Creates a Sanity REST client using validated environment settings.
 */
export function createSanityClient(): SanityClient {
  const configuration = getSanityConfiguration();
  return createClient({
    projectId: configuration.projectId,
    dataset: configuration.dataset,
    apiVersion: configuration.apiVersion,
    perspective: "published",
    useCdn: !import.meta.env.DEV && !configuration.readToken,
    token: configuration.readToken,
  });
}

/**
 * Builds an optimized Sanity CDN image URL for a project cover asset.
 */
export function buildSanityImageUrl(
  imageSource: SanityImageSource,
  targetWidth = 960,
): string {
  const imageBuilder = createImageUrlBuilder(createSanityClient());
  return imageBuilder.image(imageSource).width(targetWidth).auto("format").url();
}
