// WORK PAGE TEXT — reads cms/pages/work.json: the Work page's own text (header title, [01]
// intro) and the labels on every project page (project).
// The shape is checked when the site builds, so a typo in a field name stops the build with
// an error naming the field. The projects themselves come from the Projects collection.

import { z } from "astro/zod";
import workJson from "../../cms/pages/work.json";

const schema = z.object({
  header: z.object({ title: z.string() }),
  intro: z.object({
    label: z.string(),
    heading_lines: z.array(z.string()), // one entry per line (each line slides up on its own)
    text: z.string(),
  }),
  // labels on every project page (/projects/<slug>)
  project: z.object({
    number_prefix: z.string(), // "No." before the project's order number in the hero strip
    location_label: z.string(),
    year_label: z.string(),
    area_label: z.string(),
    status_label: z.string(),
    type_label: z.string(), // the project's category
    architecture_label: z.string(),
    interiors_label: z.string(),
    structural_engineer_label: z.string(),
    landscape_label: z.string(),
    photography_label: z.string(),
    floor_plan_label: z.string(),
    next_label: z.string(), // screen-reader label of the next-project banner link
  }),
});

export const workText = schema.parse(workJson);
