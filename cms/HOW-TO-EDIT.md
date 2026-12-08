# How to edit the CMS

All projects, journal entries and categories live in three files in this `cms/` folder, and text shared by every page (studio name, navigation, contact email and socials, footer) lives in `cms/pages/global.json`. You never need to touch the page code to add, change or remove them. Think of each file as a Webflow CMS Collection, and each `{ ... }` block in it as one Collection Item.

| Collection | File | Images go in |
|---|---|---|
| Projects | `cms/projects.json` | `src/assets/cms/projects/<slug>/` |
| Journal | `cms/journal.json` | `src/assets/cms/journal/<slug>/` |
| Categories | `cms/categories.json` | (no images) |

**Image size:** keep photos at most 2400px on their longest side (JPG), portraits too. The site makes the smaller sizes and the fast WebP versions by itself, like Webflow does. If you drop images in `assets-inbox/`, Claude resizes them for you.

`cms/schema.json` lists every field, its type and any help text. Check it when you're unsure what a field expects.

---

## Before you start

- Open the project folder in VS Code and run `npm run dev` in the terminal. Keep http://localhost:4321 open: the site updates every time you save.
- **If something is wrong, the terminal shows a red error** naming the collection, the item and the field, e.g. `projects → brick-house data does not match collection schema. year: Expected type "number", received "string"`. Fix it, save, and the page comes back.
- JSON is strict about punctuation:
  - Text goes in "double quotes". Numbers (`year`, `area`, `order`) and `true`/`false` do not.
  - Every item and every field is separated by a comma, **except the last one** in a list.
  - VS Code underlines mistakes in red. Right-click → **Format Document** tidies the indentation.

---

## Add a project

1. **Pick a slug.** Lowercase, words joined with hyphens, unique: `lake-house`. It becomes the page URL: `/projects/lake-house`.
2. **Add the images** in a new folder `src/assets/cms/projects/lake-house/`. Suggested names:
   `hero.jpg`, `cover.jpg`, `floor-plan.jpg`, `gallery-1.jpg`, `gallery-2.jpg` …
3. **Copy an existing project** in `cms/projects.json` (from its `{` to its matching `}`), paste it where you want it, and put a comma between it and its neighbour.
4. **Change every field** in the copy:

| Field | What to enter |
|---|---|
| `name` | Project name |
| `slug` | The slug from step 1 |
| `featured` | `true` to show it on the home page, otherwise `false` |
| `order` | Position on the Work page: `1` shows first. Renumber the others if needed. |
| `hero_image`, `cover_image`, `floor_plan` | `{ "src": "@cms/projects/lake-house/hero.jpg", "alt": "Describe the image" }`. `src` starts with `@cms/`, which is short for `src/assets/cms/`. A wrong path stops the site with an error naming the image. |
| `summary` | One or two sentences (used for search engines and listings) |
| `one_liner` | One short sentence shown in the dark caption bar over the project image. **Max 55 characters** (so it fits on two lines on phones); a longer one stops the site with an error naming the project. |
| `location` | e.g. `"Lake Como, Italy"` |
| `year` | A number, e.g. `2025` |
| `area` | Square metres as a number, e.g. `420`. The site shows it as "420 m²". |
| `category` | The **slug** of a category from `categories.json`: `"renovation"`, `"interiors"` or `"residential"` |
| `description` | Rich text written as HTML (see "Writing rich text" below) |
| `gallery` | A list of images in square brackets. Any number works: `[ { "src": "…", "alt": "…" }, { … } ]` |
| `architecture`, `interiors`, `structural_engineer`, `landscape`, `photography` | Credit names. Leave as `""` to hide that row and its label. |
| `status` | Exactly `"Completed"` or `"In progress"` |

5. Save. The project now appears on the Work page (`/projects`), on its category page, on the home page (if `featured`), and gets its own page.

## Edit a project

Change the field in `cms/projects.json` and save. To **reorder** projects, change the `order` numbers. To **replace an image**, put the new file in the project's image folder and update its `src`. If you keep the same file name and path, you don't need to edit the JSON at all.

## Remove a project

Delete its whole `{ … }` block from `cms/projects.json` (and the comma before or after it), then delete its folder in `src/assets/cms/projects/`.

---

## Add a journal entry

1. Pick a slug, e.g. `building-with-clay`.
2. Put the cover image in a new folder `src/assets/cms/journal/building-with-clay/`, named `cover.jpg`.
3. Copy an existing entry in `cms/journal.json` and change:

| Field | What to enter |
|---|---|
| `name` | Title |
| `slug` | The slug |
| `cover_image` | `{ "src": "@cms/journal/building-with-clay/cover.jpg", "alt": "Describe the image" }` |
| `category` | Exactly one of `"Process"`, `"Materials"`, `"Light"`, `"Essay"`. This is a fixed option list, not linked to the project categories. |
| `date` | `"2026-11-30T09:00:00Z"` (year-month-day, then the time). Shown as "30 November 2026". |
| `summary` | One or two sentences, shown on cards and under the title |
| `body` | Rich text written as HTML (see below) |

Entries are sorted **newest first** automatically, so their position in the file doesn't matter. The home page shows the 3 newest.

## Edit or remove a journal entry

Same as projects: edit the field, or delete the whole `{ … }` block and its image folder.

---

## Categories

`cms/categories.json` holds the project categories. They appear in the Work page filter **in the order listed in the file**, and each gets its own page at `/categories/<slug>`.

- **Add:** copy an entry and change `name` and `slug`.
- **Rename:** change `name` only. Changing the `slug` breaks every project that points to it.
- **Remove:** first change the `category` of every project using it, then delete the entry. If a project still points to a missing category, the terminal shows a red ERROR naming that project. The site still builds, but that project shows no category, so fix it.

---

## Studio name, navigation, contact and footer

Text that appears on every page lives in `cms/pages/global.json`:

| Section | Field | What it changes |
|---|---|---|
| `site` | `name` | Studio name: footer wordmark, copyright line, browser tab titles, and the logo link's screen-reader label |
| `site` | `logo_text` | The text shown as the logo in the navbar (placeholder until the real logo exists) |
| `site` | `description` | Default description for search engines (pages without their own) |
| `navigation` | `links` | Navbar links, in order. The same list feeds the mobile menu (numbered 01, 02… automatically) and the footer's Pages column. Each link is `{ "label": "Work", "href": "/projects" }`. Add `"accent": true` to the link that gets the highlighted call-to-action style (blue text + arrow; currently Contact). |
| `contact` | `email_label` | The small label above the email address ("Email"; shown in capitals automatically) |
| `contact` | `email` | The studio's email address, shown in the mobile menu and the footer (next to "Start a project" and under Studio office). Clicking it opens the visitor's mail app. |
| `contact` | `phone` | Phone number in the footer's Studio office column, shown as written. Clicking it calls the number on phones. |
| `contact` | `address` | The office address, one `"…"` per line: `["12 Lavelle Road, Ashok Nagar", "Bangalore 560001, India"]` |
| `contact` | `hours` | Opening hours, one line, shown on the Contact page |
| `contact` | `socials` | Social media links, in order, same format as navigation links: `{ "label": "Instagram", "href": "https://instagram.com/…" }`. Shown in the mobile menu and the footer's Follow column. They open in a new tab. Currently `#` (placeholders). |
| `footer` | `cta` | The Contact block at the top of the footer: `label` ("Contact"), `heading`, `text` (the grey line under it) and `button` (`label` + `href`) |
| `footer` | `studio_heading`, `studio_text` | Footer column 1: its label and the short description of the studio |
| `footer` | `pages_heading`, `home_link` | Footer column 2: its label and the first link ("Home"); the other links are the navigation links |
| `footer` | `office_heading` | Footer column 3's label (the address, phone and email come from `contact`) |
| `footer` | `follow_heading` | Footer column 4's label (the links come from `contact` › `socials`) |
| `footer` | `back_to_top` | Text of the "Back to top" link |
| `footer` | `legal_links` | The small links at the bottom right (Privacy Policy, Licenses…), same format as navigation links |

The footer's wordmark is the studio name (`site` › `name`), sized to fill the page width. If you change the name, ask Claude to re-measure the wordmark size (design-tokens.md › footer-wordmark).

- To **rename a link**, change its `label`. Only change `href` if the page's URL changes too.
- To **reorder** links, move the whole `{ … }` line up or down (and keep the commas right).
- If you misspell a field name, the terminal shows an error naming the missing field.

Other page text (headings, intros) still lives in the page code for now, except the Contact page (below).

---

## Work page text

The Work page's own text lives in `cms/pages/work.json`: `header` › `title` ("Work") and `intro` (section [01]: `label`, the heading in `heading_lines`, one `"…"` per line, and the paragraph `text`). The projects come from the Projects collection, in `order`; the **first** one is shown full width with its **hero** image, the rest in two columns with their cover images. The category pages (`/categories/<slug>`) show the same list filtered to one category; the first project of that category gets the full-width hero spot.

The **project pages** (`/projects/<slug>`) take everything from the project itself; only their labels live in `work.json` › `project`: `number_prefix` ("No."), the fact labels (`location_label`, `year_label`, `area_label`, `status_label`, `type_label`, and one per credit: `architecture_label`, `interiors_label`, `structural_engineer_label`, `landscape_label`, `photography_label`), `floor_plan_label` and `next_label` (the small label above the Next project banner, also read by screen readers with the project's name). The banner shows the next project in `order`; the last project points back to the first.

---

## Journal page text

The Journal page's own text lives in `cms/pages/journal.json`: `header` › `title`, `intro` (section [01]: `label`, the heading in `heading_lines`, one `"…"` per line, the paragraph `text`, the row labels `topics_label` and `author_label`, and `author`) and `list` (section [02]: `label`, the link text `read_label`, and `empty_text` shown when there are no articles). `article` holds the labels shown on every article page (`/journal/<slug>`): `label`, `category_label`, `published_label`, the link back to the Journal (`back_label`, `back_link`), `body_label` and `more_label`. The articles themselves are the Journal collection (`cms/journal.json`, above): each article page shows its title, summary, category, date, cover and body, and under it the 2 newest other articles.

**Topics** isn't typed anywhere: the page lists the categories your articles use, in the order of the category list. Add an article with a new category and it appears; when no article uses a category any more, it disappears.

---

## Services page text

The Services page's text lives in `cms/pages/services.json`:

| Section | What it changes |
|---|---|
| `intro` | Section [01]: `label`, `heading`, `text`, and the photo (`image` = a file name from `src/assets/images/`, `image_alt` = its alt text) |
| `services` | Section [02]: `label`, `heading`, the small labels (`includes_label`, `before_label`, `after_label`) and the services in order: `title`, `text`, `includes` (the tags, one `"…"` each), the photo (`image`, `image_alt`). Set `before_after` to `true` to show two photos side by side labelled Before (`image`) and After (`after_image`, `after_image_alt`). |
| `process` | Section [03]: `label`, `heading`, `text`, the table labels (`time_label`, `outcome_label`, `fee_label`) and the steps in order (`title`, `text`, `time`, `outcome`, `fee`). Numbers 01, 02, 03 are added automatically. |

A photo name that doesn't exist stops the build with an error naming it. `""` shows a grey placeholder.

---

## Studio page text

The Studio page's text lives in `cms/pages/studio.json`:

| Section | What it changes |
|---|---|
| `about` | Section [01]: `label`, `heading`, `text` and the photo's `image_caption` |
| `partners` | Section [02]: `label`, `heading` and the two partners (`discipline`, `name`, `bio`) |
| `principles` | Section [03]: `label`, `heading` and the four principles (`title`, `text`, and `art` = which drawing: `ruler`, `compass`, `plumb-bob` or `house-model`) |
| `team` | Section [04]: `label`, `heading` and the team, in order (`name`, `role`, and `bio` = the line shown when you hover a portrait). Add or remove people freely. |
| `recognition` | Section [05]: `label`, `heading`, and the two lists `awards` and `publications` (`year`, `title`, `project`), newest first |

The photos are placeholders for now; they'll be added through the assets inbox.

---

## Contact page text

The Contact page's own text lives in `cms/pages/contact.json` (the address, email, phone and hours come from `global.json` above, so they stay the same as in the footer):

| Section | What it changes |
|---|---|
| `header` › `title` | The big title ("Contact") |
| `get_in_touch` | Section [01]: its `label`, the heading (`heading_lines`, one `"…"` per line: each line slides up on its own when the page loads), the paragraph (`text`) and the labels of the detail rows (`studio_label`, `email_label`, `phone_label`, `hours_label`) |
| `form` | Section [02]: its `label`, each field's `label` and `placeholder` (the grey example text), the project types (`project_type` › `options`) and start options (`start` › `options`), the privacy line, the button text (`submit`), the text on the button while sending (`sending`), the thank-you message (`sent`) and the message if sending fails (`error`, followed by the studio email). The project types are an enquiry list, separate from the project Categories collection. |
| `questions` › `items` | Section [03]: the questions, in order. Each is `{ "question": "…", "answer": "…" }`; add, remove or reorder them freely. |

**How enquiries arrive:** the form is sent with **Netlify Forms**. When someone presses "Send enquiry", the browser checks the required fields (name, email, privacy box), sends the enquiry and shows the `sent` message. Netlify emails it to the address set in Netlify › your site › Forms › Form notifications, and keeps a list of all enquiries there (Forms › contact). A hidden spam trap drops most automated spam. On your own computer (`npm run dev`) there's no Netlify, so sending shows the `error` message: that's expected.

---

## Static images (not CMS)

Images used directly on pages (home hero, studio, services, about) are not CMS items. They live in `src/assets/images/`, the site's Assets folder, and `src/assets/images/images.md` lists each one with its alt text and where it's used.

**To add new images:**

1. Drop the files into the `assets-inbox/` folder in the project root. Any names are fine (`IMG_4821.jpg` is OK). This folder is never uploaded to GitHub.
2. Ask Claude to **"process the inbox"**. For each image, Claude:
   - writes the alt text (a one-sentence description for people who can't see it),
   - names the file after the first 6–8 key words of that description (e.g. `two-storey-house-timber-roof-glass-doors.jpg`),
   - shrinks it to 2400px on its longest side if it's bigger (the site makes the smaller sizes itself).
3. Claude shows you a table of the new names and alt texts. Correct anything that's wrong.
4. Claude then moves the images into `src/assets/images/`, empties the inbox and updates `images.md`.
5. To use one, ask for it by name or description, e.g. "use the living room photo in the studio hero".

Don't put these images in `src/assets/cms/`. That folder is only for CMS items (projects and journal).

---

## CMS images through the inbox

You can also drop a project's or journal entry's photos in `assets-inbox/` and tell Claude which item they're for (e.g. "Stone House images are in the inbox, process them"). Claude:

1. looks at them and proposes which photo goes where (hero, cover, floor plan, gallery) with alt texts, and notes crops or mismatches;
2. waits for your "go" or corrections;
3. resizes them (max 2400px), saves them in `src/assets/cms/<collection>/<slug>/` under the slot names (`hero.jpg`, `cover.jpg`, `floor-plan.jpg`, `gallery-1.jpg` …), deletes the old placeholders and empties the inbox;
4. updates that item's image paths and alt texts in the JSON (and the gallery length if you agreed), checks the pages and commits.

---

## Writing rich text

`description` (projects) and `body` (journal) are HTML inside one pair of quotes:

```json
"body": "<p>First paragraph.</p><h2>A subheading</h2><p>Another paragraph with a <a href=\"/projects\">link</a>.</p>"
```

- `<p>…</p>` paragraph · `<h2>` / `<h3>` subheadings · `<a href="…">` link · `<ul><li>…</li></ul>` list · `<blockquote>` quote
- Inside the text, write a double quote as `\"` (as in the link above). Apostrophes (') are fine as they are.

---

## Publishing your changes

Saving updates your local preview only. To put the changes online, commit and push in the VS Code terminal:

```
git add cms src/assets
git commit -m "Add Lake House project"
git push
```

The site is hosted on **Netlify** (https://hartwell-kessler.netlify.app). Every push to `main` builds and publishes the site by itself in about a minute; if the build fails (e.g. a wrong field in the JSON), the previous version stays online and Netlify shows the error under Deploys. Work pushed to another branch gets its own preview link instead of going live.

**Adding your own domain later:** buy it (or buy it in Netlify), then Netlify › Domain management › Add a domain, and follow its DNS instructions; HTTPS turns on by itself. Then ask Claude to change the site address in `astro.config.mjs` and `public/robots.txt`.
