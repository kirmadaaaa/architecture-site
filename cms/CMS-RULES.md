# CMS rules

Content for this site lives in `cms/*.json`, a simple file-based CMS modelled on Webflow CMS collections. `cms/schema.json` defines every field and its type. These files are the source of truth.

## Collections

| Collection | File | Sort |
|---|---|---|
| Categories | `cms/categories.json` | as listed |
| Projects | `cms/projects.json` | `order` ascending (1 first) |
| Journal | `cms/journal.json` | `date` descending (newest first) |

## Field handling

- **Projects › category** is a REFERENCE: it stores a category `slug` (`renovation`, `interiors`, `residential`). Look up the name in `categories.json`.
- **Journal › category** is an OPTION (`Process`, `Materials`, `Light`, `Essay`). It is NOT linked to the Categories collection.
- **area** is a number of square metres. Always display it as `420 m²`.
- **year** is a number. **date** is an ISO date-time; display as e.g. `14 October 2026`.
- **featured: true** projects appear on the home page.
- **status** (`Completed` / `In progress`) is shown on the project page.
- **description** (projects) and **body** (journal) are rich text stored as HTML. Render as HTML and style with the type tokens.
- **Images** are objects `{ "src": "@cms/...", "alt": "..." }`. Always render the `alt` text. Images live in `src/assets/cms/<collection>/<slug>/`; `@cms/` is short for `src/assets/cms/`. Astro optimises them (responsive sizes, WebP).
- **gallery** is an array of images. Counts vary (2–5), so the layout must work with any number.
- **Credit fields** (`architecture`, `interiors`, `structural_engineer`, `landscape`, `photography`) are plain text. If empty, hide the row AND its label. Several projects are empty on purpose to test this.

## Pages that use the CMS

- `/projects`: list of projects, filter by category
- `/projects/[slug]`: hero, one-liner, facts (location, year, area, category, status), description, gallery, floor plan, credits
- `/journal`: list of entries
- `/journal/[slug]`: cover, category, date, body
- `/` home: featured projects, latest journal entries

## Rules

- Never edit `cms/*.json` unless asked.
- Some images are still SVG placeholders (journal covers, most floor plans). Real photos replace them in the same folder; update the `src` if the extension changes (`.svg` → `.jpg`). Keep photos at most 2400px on the long edge.
- All styling uses `design-tokens.md`; the CMS doesn't change that.
- If the stack you've already set up handles content differently, keep the stack and adapt how the JSON is loaded. Ask before restructuring.

## Keep content separate from code
- CMS collections (projects, journal, categories) live ONLY in cms/*.json. Never hard-code collection content in pages or components.
- Code only reads collection content from cms/. Adding, changing, reordering or removing a project or journal entry must never require editing pages or components.
- Adding a project or journal entry = add one entry to the JSON + its images in src/assets/cms/<collection>/<slug>/. Nothing else.
- Keep one JSON file per collection, field names exactly as in cms/schema.json. If a field must be added or renamed, update schema.json first and tell me.
- Keep the JSON readable: 2-space indentation, one item per entry, same field order as the schema.
- Static page text (headings, intros, about, contact, footer) stays in the page code. Claude may suggest moving a page's text into its own file when it's worth it, but must ask before doing it.
  - Use one file per page in cms/pages/ (e.g. cms/pages/home.json, cms/pages/about.json), grouped by section inside (e.g. "hero", "intro").
  - Text shared across pages (footer, navigation) goes in cms/pages/global.json.
  - Do not use a single cms/site.json.
- Write cms/HOW-TO-EDIT.md: a short plain-language guide for me on how to add, edit and remove CMS items and images without touching code. Keep it updated whenever the CMS changes.
