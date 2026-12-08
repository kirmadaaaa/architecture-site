// CONTACT PAGE TEXT — reads cms/pages/contact.json (headings, form labels, questions).
// The shape is checked when the site builds, so a typo in a field name stops the build with
// an error naming the field. Address, email, phone and hours come from global.json (shared
// with the footer).

import { z } from "astro/zod";
import contactJson from "../../cms/pages/contact.json";

const field = z.object({ label: z.string(), placeholder: z.string() });

const schema = z.object({
  header: z.object({ title: z.string() }),
  get_in_touch: z.object({
    label: z.string(),
    heading_lines: z.array(z.string()), // one entry per line (each line slides up on its own)
    text: z.string(),
    studio_label: z.string(),
    email_label: z.string(),
    phone_label: z.string(),
    hours_label: z.string(),
  }),
  form: z.object({
    label: z.string(),
    name: field,
    email: field,
    phone: field,
    site: field,
    project_type: field.extend({ options: z.array(z.string()) }), // enquiry types (not the CMS categories)
    start: field.extend({ options: z.array(z.string()) }),
    message: field,
    privacy: z.object({ text: z.string(), link_label: z.string(), link_href: z.string() }),
    submit: z.string(),
    sending: z.string(), // on the button while the enquiry is being sent
    sent: z.string(), // shown after a successful send
    error: z.string(), // shown if sending fails, followed by the studio email
  }),
  questions: z.object({
    label: z.string(),
    items: z.array(z.object({ question: z.string(), answer: z.string() })),
  }),
});

export const contactText = schema.parse(contactJson);
