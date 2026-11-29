// GLOBAL TEXT — reads cms/pages/global.json (studio name, navigation, footer).
// Components import from here instead of hard-coding shared text.
// The shape is checked when the site builds, so a typo in a field name
// stops the build with an error naming the field.

import { z } from "astro/zod";
import globalJson from "../../cms/pages/global.json";

const link = z.object({
  label: z.string(),
  href: z.string(),
  accent: z.boolean().optional(), // true = highlighted call-to-action style (navbar Contact)
});

const schema = z.object({
  site: z.object({
    name: z.string(),
    logo_text: z.string(), // text placeholder until the real logo exists
    description: z.string(),
  }),
  navigation: z.object({
    links: z.array(link),
  }),
  footer: z.object({
    pages_heading: z.string(),
    utility_heading: z.string(),
    utility_links: z.array(link),
  }),
});

export const globalText = schema.parse(globalJson);
