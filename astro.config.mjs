// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  // The live address (Netlify). Used for the sitemap, canonical links and sharing previews.
  // When a custom domain is added, change it here (and in public/robots.txt).
  site: "https://hartwell-kessler.netlify.app",
  // Sitemap for search engines (/sitemap-index.xml); the style guide is an internal reference page
  integrations: [sitemap({ filter: (page) => !page.includes("/style-guide") })],
});
