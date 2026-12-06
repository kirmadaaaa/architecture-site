// JOURNAL PAGE TEXT — reads cms/pages/journal.json (the page's own text: header, [01], list
// labels). Not the articles: those are the Journal collection, cms/journal.json.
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
});

export const journalPageText = schema.parse(journalPageJson);
