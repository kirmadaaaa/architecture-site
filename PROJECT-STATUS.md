# Project status

_Last updated: 1 Dec 2026 — home "Selected work": tablet (one column, image 5:4) and mobile (square image, facts 1 × 4, stacked caption) layouts._

## Stack & running locally
Astro 7 (static site) · Client-First v2 naming · design tokens in `docs/design-tokens.md` · file-based CMS in `cms/*.json` · GitHub: `kirmadaaaa/architecture-site` (`main`).
`npm install` once, then `npm run dev` → http://localhost:4321 (live reload). `npm run build` → `dist/`.
`npm run check:visual` (dev server running) → the approved width × scale matrix (CLAUDE.md › Testing; runs only when the owner asks); `-- --page projects` / `-- --component mobile-menu` / `-- --quick` for less. Results in `screenshots/visual-check/`.

## Folder structure
```
cms/          CMS data (*.json), pages/global.json (shared text), schema.json, CMS-RULES.md, HOW-TO-EDIT.md
docs/         design-tokens.md (styling source of truth)
public/       favicon, images/projects/<slug>/, images/journal/<slug>/ (CMS images only)
src/
  components/ global/ (Navbar, MobileMenu, IconArrow, Footer, PageHeader, SectionHeader) · cms/ (cards, ProjectRow, CollectionList, CmsImage, CategoryFilter)
  assets/     images/ (static images for pages, optimised by Astro; list: images.md)
  layouts/    BaseLayout.astro
  lib/        cms.ts (sorting, filters, date/area formats) · global.ts (reads global.json) · gsap.ts (GSAP + ScrollTrigger, registered once)
  pages/      all pages + CMS templates
  styles/     tokens.css, client-first.css
scripts/      visual-check/ (dev-only test tool)
assets-inbox/ drop folder for new images (git-ignored); "process the inbox" → src/assets/images/
CLAUDE.md · PROJECT-STATUS.md
```

## Pages
"Done" = structure + data wired. **No page matches the template's design yet.**

| Page | URL | State |
|---|---|---|
| Navbar (component, every page) | — | Done: desktop, real links, mobile menu + animation, sticky on the home page (slides up once "Hartwell" reaches it, back down above that point). Not yet: active page |
| Home | `/` | Hero built (desktop + tablet; phones to refine). Studio section built (desktop, tablet, mobile). Selected work built (desktop, tablet, mobile). Latest journal: structure only |
| Work | `/projects` | Done (intro text placeholder) |
| Projects template | `/projects/[slug]` | Done |
| Categories template | `/categories/[slug]` | Done |
| Journal | `/journal` | Done (intro text placeholder) |
| Journal template | `/journal/[slug]` | Done |
| Studio, Services, Contact | | Placeholder |
| Changelog, Licenses, Privacy Policy, Instructions | | Placeholder |
| Style Guide | `/style-guide` | Done |
| 404 | any missing URL | Done |

## Content
- **CMS:** `cms/projects.json` (6), `cms/journal.json` (3), `cms/categories.json` (3). Pages only read from here.
- **Shared text:** `cms/pages/global.json` (studio name, navigation, contact email + socials, footer headings and links). Social links are `#` placeholders.
- **Placeholder:** all images (SVGs), logo ("H&K" text placeholder), page intros, all static page text. Home hero text lives in `src/pages/index.astro`.

## Decisions
- Webflow-style structure: tokens as CSS variables; component styles in each file as global classes.
- Dark sections use the `theme-inverse` class. Layout media queries only at 991 / 767 / 479px.
- Font: Fontsource Bricolage Grotesque; the Outline font is replaced by `.text-style-outline`.
- CMS JSON is loaded with Astro's `file()` loader; slug = item ID. Projects sort by `order`, journal newest first, categories as listed.
- Work page lives at `/projects` (nav label "Work"); `/work` returns 404 (site not live, so no redirect).
- All CMS images follow one rule, no exceptions: `public/images/<collection>/<slug>/` (journal cover = `cover.svg`).
- Static page text stays in page code. Moving it out needs the owner's OK and goes to `cms/pages/<page>.json` (shared text: `cms/pages/global.json`). No `cms/site.json`.
- Studio name: Hartwell & Kessler. Navbar: no side padding (logo carries `--padding-global` left, `--spacing-medium` right), menu flush right; items 11rem wide × min 5rem tall, uppercase; Contact is marked `"accent": true` in global.json and has no border against the screen edge.
- Token rule: colors, type, spacing, borders, radius, motion always use tokens; sizes used by one component only (e.g. nav item width) are set on its class. Ask when unsure.
- Mobile menu = separate component (`MobileMenu.astro`) inside the navbar, same link list. Below 992px the desktop links are `display: none`; above it the mobile menu is. Close = the open timeline played in reverse. Strips overhang their left neighbour by 0.5rem (`clip-path`, component value) and park 0.5rem past the clip when hidden, so neither the ease-out tail nor sub-pixel rounding shows a line. MENU button: width set by its content (`navbar_item is-menu`), right padding `--padding-global`; MENU/CLOSE hand-off (`BUTTON_SWAP`): the leaving word slides up and fades out with `--ease-in-standard`, the button is empty 50ms, the arriving word slides in with `--ease-out-strong`; on close the curves follow the roles. Bottom block (`menu_bottom`: email + socials) is pushed down with `margin-top: auto` in the `menu_scroll` flex column, appears instantly with the numbers; short screens scroll. Stagger and overlap values (`STAGGER`, `OVERLAP`) sit at the top of its script; strips start 200ms before the button swap ends, content 150ms before the last strip lands (total 1210ms). The mobile menu stays on the Web Animations API; scroll-driven effects use GSAP + ScrollTrigger (`src/lib/gsap.ts`).
- Nav items are `width: 11rem`; between 992px and ~1007px (Windows scrollbar) they shrink by 1–2px instead of overflowing.
- Buttons: global `.button` (client-first.css) + combo classes (`is-secondary`, `is-small`, `is-text`, `is-icon`). `is-icon` = taller padding, uppercase, one line, trailing icon (`button-icon`). All buttons: hover/focus colour transition.
- Testing rules (width × scale matrix) and the `check:visual` tool are in CLAUDE.md › Testing.
- Claude commits locally; the owner runs `git push`.

## Open questions
- ProjectRow on small desktops (992–~1250px): the 7:5 media block is shorter than the text column, so "View project" ends below the caption bar (~70px at 1100, ~110px at 992). Options: let the block grow to the row height there, or tighten the text column.
- Home hero on phones (below ~420px): "Hartw" + "&" + "Kessler" don't fit, so column 1 shrinks (line no longer between w and e), "Kessler" touches the right edge, "Available worldwide" wraps beside the button. Needs a phone design.
- Home hero image width: ~360px at 1920, ~305 at 1440, ~215 at 1100, ~185 at 992 (hidden ≤ 991). Column 1 = width of "Hartw" (line between w and e), set by `data-column-sizer`.
- Home hero image sits 1rem from the word boxes = ~0.13em + 1rem from the letters (≈34px at 1440). Optical correction possible.
- Naming to fix when each page is built to the template (rule in CLAUDE.md):
  1. Most sections lack a `[name]_component` wrapper (home lists, Work, Journal, Category, all `section_project-*` / `section_journal-*`, Style Guide, placeholder pages).
  2. `home_section-header`: `home_` prefix, but the sections are `home-projects_` / `home-journal_`.
  3. Projects use several prefixes: `projects_card`, `work_list`, `project-*_` (project page), `project-row_` (home).
  4. `section_404` wraps `error-404_component` (prefixes don't match).
  5. `collection-list` / `collection-empty` look like global utilities but are component styles.
- Where the template uses the Outline style (`.text-style-outline`) — paused.
- Template layout for each page (home sections, Studio, Services, Contact form?).
- Verify `--font-size-caption` and `--font-size-error-code`.
- Build sometimes fails with "out of memory": the PC has ~6 GB RAM and runs near full. Close apps or restart if it happens.
- Footer wordmark is sized for a short word; "Hartwell & Kessler" is too long and gets cut off. What does the template's footer wordmark show?
- Real copy. Hosting (Netlify / Vercel) not set up. Interactions: navbar hover and the mobile menu are done; none elsewhere yet.
