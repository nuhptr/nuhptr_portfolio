import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./src/sanity/schemas";

const sanityProjectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID || "placeholder";
const sanityDataset = import.meta.env.PUBLIC_SANITY_DATASET || "production";

/**
 * Configures the embedded Sanity Studio workspace mounted at /studio.
 */
export default defineConfig({
  name: "nuhptr-portfolio",
  title: "Nuhptr Portfolio Studio",
  projectId: sanityProjectId,
  dataset: sanityDataset,
  plugins: [structureTool()],
  schema: {
    types: schemaTypes,
  },
});
