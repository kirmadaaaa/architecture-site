// CMS COLLECTIONS — the equivalent of Webflow's CMS Collection settings.
//
// Each collection = a folder in src/content/<collection>/
// Each CMS item   = one .md file in that folder
//   - the FILENAME is the item's Slug      (villa-norte.md → /projects/villa-norte)
//   - the frontmatter (between the ---) holds the fields
//   - the text below the frontmatter is the Rich Text body
//
// The `schema` below is the field list. If an item is missing a required
// field or has the wrong type, the build stops with a clear error —
// like Webflow refusing to publish an item with an empty required field.
//
// TODO: replace the placeholder fields with the real field lists.

import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const categories = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/categories" }),
  schema: z.object({
    name: z.string(), // Webflow "Name" (required)
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    name: z.string(),
    category: reference("categories"), // Reference field → Categories
  }),
});

const journal = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/journal" }),
  schema: z.object({
    name: z.string(),
  }),
});

export const collections = { categories, projects, journal };
