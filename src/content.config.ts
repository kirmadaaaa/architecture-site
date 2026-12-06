// CMS COLLECTIONS — loads the JSON files in /cms (the source of truth).
//
// This file only describes HOW to read cms/*.json. It contains no content.
// Field names and types mirror cms/schema.json exactly. If schema.json
// changes, update the matching schema below.
//
// If a JSON item has a wrong type (e.g. text where a number is expected),
// the build stops with an error naming the item and field — like Webflow
// refusing to publish. A reference to a category that doesn't exist logs a
// red ERROR naming the project, but the build continues.

import { defineCollection, reference } from "astro:content";
import { file } from "astro/loaders";
import { z } from "astro/zod";

// Each CMS item's slug becomes its ID (used in URLs and references).
const bySlug = (text: string) =>
  (JSON.parse(text) as Array<{ slug: string }>).map((item) => ({ id: item.slug, ...item }));

// Field types from schema.json
// "image": { src, alt }. src is a path into src/assets/cms/ written with the @cms/ alias
// (e.g. "@cms/projects/stone-house/hero.jpg"). Astro's image() checks the file exists (a
// wrong path stops the build) and turns it into an optimisable image (sizes + WebP).
type ImageHelper = () => z.ZodTypeAny;
const cmsImage = (image: ImageHelper) => z.object({ src: image(), alt: z.string() });
const plainText = z.string(); // "plain_text"
const richText = z.string(); // "rich_text" (HTML)
const optionalText = z.string().optional().default(""); // hideIfEmpty fields

const categories = defineCollection({
  loader: file("cms/categories.json", { parser: bySlug }),
  schema: z.object({
    name: plainText,
    slug: z.string(),
  }),
});

const projects = defineCollection({
  loader: file("cms/projects.json", { parser: bySlug }),
  schema: ({ image }) => z.object({
    name: plainText,
    slug: z.string(),
    featured: z.boolean().default(false),
    order: z.number().optional(),
    hero_image: cmsImage(image).optional(),
    cover_image: cmsImage(image).optional(),
    floor_plan: cmsImage(image).optional(),
    summary: plainText.optional(),
    one_liner: plainText.max(55, "one_liner: max 55 characters (caption bar over the project image)").optional(), // schema.json max_length
    location: plainText.optional(),
    year: z.number().optional(),
    area: z.number().optional(),
    category: reference("categories").optional(),
    description: richText.optional(),
    gallery: z.array(cmsImage(image)).default([]),
    architecture: optionalText,
    interiors: optionalText,
    structural_engineer: optionalText,
    landscape: optionalText,
    photography: optionalText,
    status: z.enum(["Completed", "In progress"]).optional(),
  }),
});

// Journal › category options (schema.json), in this order; also the order of the Journal
// page's "Topics" (src/lib/cms.ts › getJournalTopics)
export const journalCategories = ["Process", "Materials", "Light", "Essay"] as const;

const journal = defineCollection({
  loader: file("cms/journal.json", { parser: bySlug }),
  schema: ({ image }) => z.object({
    name: plainText,
    slug: z.string(),
    cover_image: cmsImage(image).optional(),
    category: z.enum(journalCategories).optional(),
    date: z.coerce.date().optional(),
    summary: plainText.optional(),
    body: richText.optional(),
  }),
});

export const collections = { categories, projects, journal };
