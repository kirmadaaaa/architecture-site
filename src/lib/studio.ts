// STUDIO PAGE TEXT — reads cms/pages/studio.json (about, partners, principles, team,
// awards and publications). The shape is checked when the site builds, so a typo in a field
// name stops the build with an error naming the field.
// Team members and partners are page content, not a CMS collection: they have no pages of
// their own and aren't clickable.

import { z } from "astro/zod";
import studioJson from "../../cms/pages/studio.json";

const heading = { label: z.string(), heading: z.string() };
const entry = z.object({ year: z.number(), title: z.string(), project: z.string() });
// A photo: the file name of a static image in src/assets/images/ (see images.md); "" = placeholder
const image = z.string();

const schema = z.object({
  header: z.object({ title: z.string() }),
  about: z.object({ label: z.string(), heading: z.string(), text: z.string(), image, image_alt: z.string(), image_caption: z.string() }),
  partners: z.object({
    ...heading,
    items: z.array(z.object({ discipline: z.string(), name: z.string(), bio: z.string(), image })),
  }),
  principles: z.object({
    ...heading,
    // art = which drawing: one of the files src/assets/art/principle-<art>.svg
    items: z.array(z.object({ art: z.enum(["ruler", "compass", "plumb-bob", "house-model"]), title: z.string(), text: z.string() })),
  }),
  team: z.object({
    ...heading,
    items: z.array(z.object({ name: z.string(), role: z.string(), bio: z.string(), image })), // bio = the line shown on hover
  }),
  recognition: z.object({
    ...heading,
    awards_label: z.string(),
    awards: z.array(entry),
    publications_label: z.string(),
    publications: z.array(entry),
  }),
});

export const studioText = schema.parse(studioJson);
