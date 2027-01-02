import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sanity from "@sanity/astro";
import tailwindcss from "@tailwindcss/vite";

const sanityProjectId = process.env.PUBLIC_SANITY_PROJECT_ID || "placeholder";
const sanityDataset = process.env.PUBLIC_SANITY_DATASET || "production";
const siteUrl = process.env.PUBLIC_SITE_URL || "https://nuhptr.vercel.app";

/**
 * Configures Astro with React islands, Tailwind CSS v4, and embedded Sanity Studio.
 */
export default defineConfig({
  site: siteUrl,
  output: "static",
  integrations: [
    react(),
    sanity({
      projectId: sanityProjectId,
      dataset: sanityDataset,
      useCdn: true,
      studioBasePath: "/studio",
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
