// WORK PAGE TEXT — reads cms/pages/work.json (header title, [01] intro).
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
});

export const workText = schema.parse(workJson);
