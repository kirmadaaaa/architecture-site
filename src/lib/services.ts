// SERVICES PAGE TEXT — reads cms/pages/services.json (intro, services, how we work).
// The shape is checked when the site builds, so a typo in a field name stops the build with an
// error naming the field. Photos: file names of static images in src/assets/images/ ("" = grey
// placeholder). A service with before_after: true shows two photos side by side, labelled
// Before (image) and After (after_image).

import { z } from "astro/zod";
import servicesJson from "../../cms/pages/services.json";

const schema = z.object({
  header: z.object({ title: z.string() }),
  intro: z.object({ label: z.string(), heading: z.string(), text: z.string(), image: z.string(), image_alt: z.string() }),
  services: z.object({
    label: z.string(),
    heading: z.string(),
    includes_label: z.string(),
    before_label: z.string(),
    after_label: z.string(),
    items: z.array(
      z.object({
        title: z.string(),
        before_after: z.boolean(),
        text: z.string(),
        includes: z.array(z.string()),
        image: z.string(),
        image_alt: z.string(),
        after_image: z.string(), // only used when before_after is true
        after_image_alt: z.string(),
      }),
    ),
  }),
  process: z.object({
    label: z.string(),
    heading: z.string(),
    text: z.string(),
    time_label: z.string(),
    outcome_label: z.string(),
    fee_label: z.string(),
    steps: z.array(z.object({ title: z.string(), text: z.string(), time: z.string(), outcome: z.string(), fee: z.string() })),
  }),
});

export const servicesText = schema.parse(servicesJson);
