/**
 * Represents validated Sanity runtime configuration values.
 */
export interface SanityConfiguration {
  projectId: string;
  dataset: string;
  apiVersion: string;
  readToken?: string;
}

const DEFAULT_DATASET = "production";
const DEFAULT_API_VERSION = "2025-01-01";
const PLACEHOLDER_PROJECT_ID = "placeholder";

/**
 * Reads Sanity connection settings from Astro environment variables.
 */
export function getSanityConfiguration(): SanityConfiguration {
  const projectId =
    import.meta.env.PUBLIC_SANITY_PROJECT_ID?.trim() || PLACEHOLDER_PROJECT_ID;
  const dataset =
    import.meta.env.PUBLIC_SANITY_DATASET?.trim() || DEFAULT_DATASET;
  const apiVersion =
    import.meta.env.PUBLIC_SANITY_API_VERSION?.trim() || DEFAULT_API_VERSION;
  const readToken = import.meta.env.SANITY_API_READ_TOKEN?.trim() || undefined;

  return {
    projectId,
    dataset,
    apiVersion,
    readToken,
  };
}

/**
 * Returns true when a real Sanity project ID has been configured by the developer.
 */
export function isSanityConfigured(): boolean {
  const configuration = getSanityConfiguration();
  return (
    configuration.projectId.length > 0 &&
    configuration.projectId !== PLACEHOLDER_PROJECT_ID
  );
}
