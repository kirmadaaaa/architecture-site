// JOURNAL PAGE TEXT — reads cms/pages/journal.json: the Journal page's own text (header, [01],
// list labels) and the labels of the article pages (article). Not the articles themselves:
// those are the Journal collection, cms/journal.json.
// The shape is checked when the site builds, so a typo in a field name stops the build with an
// error naming the field. "Topics" isn't stored here: the page lists the categories the
// articles actually use (src/lib/cms.ts › getJournalTopics).

import { z } from "astro/zod";
import journalPageJson from "../../cms/pages/journal.json";

const schema = z.object({
  header: z.object({ title: z.string() }),
  intro: z.object({
    label: z.string(),
    heading_lines: z.array(z.string()), // one entry per line (each line slides up on its own)
    text: z.string(),
    topics_label: z.string(),
    author_label: z.string(),
    author: z.string(),
  }),
  list: z.object({ label: z.string(), read_label: z.string(), empty_text: z.string() }),
  // labels on every article page (/journal/<slug>)
  article: z.object({
    label: z.string(), // [01] label
    category_label: z.string(),
    published_label: z.string(),
    back_label: z.string(), // row label of the link back to the Journal page…
    back_link: z.string(), // …and its text
    body_label: z.string(), // [02] label
    more_label: z.string(), // [03] label
  }),
});

export const journalPageText = schema.parse(journalPageJson);
