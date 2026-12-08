// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  // The live address (Netlify). Used for the sitemap, canonical links and sharing previews.
  // When a custom domain is added, change it here (and in public/robots.txt).
  site: "https://hartwell-kessler.netlify.app",
  // Addresses without a slash at the end (/projects, not /projects/), matching every link on
  // the site: pages are built as projects.html etc., which Netlify serves at /projects with no
  // redirect in between.
  trailingSlash: "never",
  build: {
    format: "file",
    // Each page's CSS goes inside the page itself (61 KB for the whole site, ~8–10 KB per page
    // after compression), so the page can paint without waiting for separate CSS files.
    inlineStylesheets: "always",
  },
  // Sitemap for search engines (/sitemap-index.xml); the style guide is an internal reference page
  integrations: [sitemap({ filter: (page) => !page.includes("/style-guide") })],
});
