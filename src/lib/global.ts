// GLOBAL TEXT — reads cms/pages/global.json (studio name, navigation, contact, footer).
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
  contact: z.object({
    email_label: z.string(), // label above the address (shown in capitals by CSS)
    email: z.string(), // shown as written, linked with mailto:
    phone: z.string(), // shown as written, linked with tel: (spaces removed)
    address: z.array(z.string()), // one entry per line
    hours: z.string(), // opening hours, one line (Contact page)
    socials: z.array(link), // open in a new tab
  }),
  footer: z.object({
    cta: z.object({
      label: z.string(), // small label above / beside the heading ("Contact")
      heading: z.string(),
      text: z.string(),
      button: link,
    }),
    studio_heading: z.string(),
    studio_text: z.string(),
    pages_heading: z.string(),
    home_link: link, // first link of the Pages column, before the navigation links
    office_heading: z.string(),
    follow_heading: z.string(),
    back_to_top: z.string(),
    legal_links: z.array(link), // bottom bar, right (desktop)
  }),
});

export const globalText = schema.parse(globalJson);
