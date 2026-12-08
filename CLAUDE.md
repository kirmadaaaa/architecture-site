@AGENTS.md
@docs/design-tokens.md
@cms/CMS-RULES.md

# Project conventions

Architecture studio website built in Astro. The owner is a Webflow developer:
explain things in Webflow terms (Components, CMS Collections, Collection
Template pages, Variables, combo classes).

## Working with the owner
- **Propose first, then wait for the go.** Before changing files, say what will change, in which
  files, and any risks or open choices (a short table or list); then wait for the owner's OK.
  A clear, specific instruction ("make it 400ms", "go", "build it and commit") is the go.
  Anything you add or decide beyond that instruction is proposed first.
- **Checks: only the necessary ones, from the last checkpoint.** A thorough check covers what
  changed since the latest git tag `checked-<date>` (`git diff checked-<date>..HEAD`): build,
  `check:visual -- --quick`, a review of the changed code against these rules, CMS image paths
  and alt text. Report real problems only, worst first; fix only what the owner picks. Afterwards
  tag the checked commit `checked-<date>`. Full matrix and Lighthouse only before launch or when
  asked.

## Rules
- **Client-First (v2) naming and structure is mandatory.** If something has to
  deviate from Client-First or Webflow principles, say so before doing it.
- **Typography = text style classes in the markup** (`heading-style-*`, `text-size-*`, `text-style-eyebrow`;
  table in `docs/design-tokens.md` › Text styles). Component classes don't set font size, weight, line
  height or letter spacing (exceptions listed there). New text: pick the matching style.
- **Design tokens (`docs/design-tokens.md`) are the source of truth for styling.**
  Follow its "Rules for Claude" section. `src/styles/tokens.css` mirrors section 8
  of that doc — change the doc first, then the CSS. New tokens only for values shared by
  several components (Claude suggests them); otherwise a component's own values go on its class.
- Page structure: `page-wrapper > main-wrapper > section_[name] > padding-global >
  container-large > padding-section-[size] > [name]_component`.
  `container-large` is the only page container; cap text blocks with `max-width-text`.
- Custom classes use `folder_element` (underscore). Utility classes have no underscore.
  Variants are combo classes with an `is-` prefix. Current link = `w--current`.
- When a page or section is built or rebuilt to the template, fix its naming at the same time:
  every section gets a `[name]_component` wrapper, one consistent prefix per component
  (projects: one name, not `work_`/`projects_`/`project-`), prefixes match between `section_`
  and `_component`, combo classes use `is-`. Known issues are listed in
  `PROJECT-STATUS.md` › Open questions.
- Dark sections get the class `theme-inverse` (flips every Theme color token inside).
- A component class may use a different token at a breakpoint (like picking another variable
  for a class in Webflow's Tablet/Mobile view); no new token needed. Values come from the
  token scale (sums of tokens are fine); an off-scale value goes on the class, and Claude says
  so. Never redefine a token inside a component.
- Media queries in components (layout and per-breakpoint spacing) only at 991px, 767px and 479px.
- The template's Outline font is replaced by the `.text-style-outline` class.
- Breakpoints (Webflow modes), desktop-first: 991px / 767px / 479px.
- Component CSS lives in the component file as `<style is:global>` so classes stay
  global like in Webflow (no Astro scoped styles).
- Interactions/animations only when the owner asks for them (so far: navbar and button/link
  hovers incl. the 10px arrow slide, mobile menu, sticky navbar that hides on scroll down and shows on
  scroll up, Studio statement scroll reveal, Studio ticker, home hero page-load intro, home hero image
  strip reveal on scroll on tablet/mobile, "Start a project" letter text swap on hover (`TextSwap`), footer
  wordmark reveal + "&" hand-off to "Back to top", Contact page load sequence (title ink fill, heading
  lines, paragraph, detail rows), Contact scroll reveals (form fields, questions), Contact questions
  accordion, Work page load sequence, Work project cards tilt-in on scroll, category pages switching
  category in place with the title fill replay, Studio: [01] load reveal, partner portrait wipe,
  Principles drawings drawn on with the scroll (once), team slat flip on hover / + button, Recognition rows;
  zoom-out on scroll (120% → 100%, `src/lib/zoom-out.ts`) for the Studio [01] photo and the Work /
  category featured card), Services: [01] load reveal, sticky service text, sticky stacking process cards with the
  number fill, pinned label), Journal: [01] load sequence, article rows rising in on scroll; journal article pages: [01] load
  sequence, cover zoom-out, article text and rows rising in on scroll; project pages: title ink fill on the
  photo (waits for the photo), facts / description rising in on scroll, floor plan shade sliding off
  with the scroll, gallery photos fading in + zooming out from 120% once, next-project banner strip reveal
  (shared with the home hero: `src/lib/strip-reveal.ts`)). Use the motion tokens
  (in GSAP: `cssEase("--ease-out-strong")` from `src/lib/gsap.ts`). **Motion rule:** movement and
  reveals animate `transform` and `opacity`: the browser animates these two without
  recalculating the page layout, so they stay smooth on any device. When another property would
  give a clearly better effect (e.g. `clip-path` for a wipe, `stroke-dashoffset` for drawing an
  SVG line, height for an accordion), Claude suggests it, explains the trade-off, and uses it only
  after the owner's OK; each approved use is listed here. Hover/focus colour changes may
  transition colour (`--duration-fast` + `--ease-standard`). **Hover styles go inside `@media (hover: hover)`** (devices with a
  mouse), with the same look on `:active` outside it, so on touch screens a tap shows it only while
  pressed and it never stays on afterwards (owner, 8 Dec). Approved by the owner: the home
  Approach accordion and the Contact questions accordion animate their panels' height; the Studio
  Principles drawings draw their lines with `stroke-dashoffset` (driven by `--draw-progress`; with
  reduced motion they show finished). Respect `prefers-reduced-motion`. Never leave a
  transform on the navbar at rest: it would break the mobile menu's fixed panel inside it.
- Keep `PROJECT-STATUS.md` (project root) updated after every step: pages and their state,
  where content lives, decisions, open questions. Keep it to about one screen.
- **Small changes** (a value, a property, one rule): do the simplest fix directly. No spot-checks,
  no doc updates (PROJECT-STATUS included), no report beyond one line saying what changed.
  Don't commit them one by one; commit small changes together later.
- **Big changes** (new sections, layouts, animations): update the docs and report in detail;
  suggest a spot check (and a `check:visual` run if it's risky) and run it when the owner asks or
  the request includes one.
- The design replicates a Webflow template the owner has. Ask the owner for
  layout details; don't guess silently.

## Static images
- **Static images** (used directly in pages: hero, studio, services, about) live in
  `src/assets/images/`, the one static image folder for the whole site. Render them with Astro's
  `<Image>` / `<Picture>` (`astro:assets`): import the file, set `widths` + `sizes` for photos,
  `loading="eager"` only above the fold (lazy is the default). Never a plain `<img>` for them.
  Widths and quality come from `src/lib/static-images.ts` (`imageWidths()`, `IMAGE_QUALITY`), the
  same for CMS images (`CmsImage`).
- **CMS images** live in `src/assets/cms/<collection>/<slug>/` (hero, cover, floor-plan,
  gallery-N; journal: cover). In the JSON, `src` uses the `@cms/` alias, e.g.
  `"@cms/projects/stone-house/hero.jpg"`. `content.config.ts` reads them with `image()` (a wrong
  path stops the build) and `CmsImage` renders them with `astro:assets`: widths 480–2400, WebP,
  a `sizes` hint per usage; the page's main image gets `priority` (eager + fetchpriority high).
  Nothing goes in `public/images/` any more.
- **Image size rule (all images, static and CMS):** at most **2400px on the long edge**
  (portraits too). Larger files are scaled down with sharp (installed with Astro); Astro makes
  the smaller sizes.
- **`src/assets/images/images.md`** lists every static image: file name, alt text, short
  description, size, where it's used. Keep it updated. When the owner asks for an image by name or
  description, take it and its alt text from this list. Alt text is never empty, unless the owner
  says the image is purely decorative (then `alt=""`).
- **`assets-inbox/`** (project root, git-ignored) is where the owner drops new images.
  "Process the inbox" means, for each image:
  1. Look at it.
  2. Write alt text: one sentence describing what's actually in it for someone who can't see
     it, without "image of" / "photo of".
  3. Name the file from the alt text: its first 6–8 meaningful words, lowercase-kebab-case,
     without filler words ("a", "the", "with", "and"…), e.g.
     `two-storey-house-timber-roof-glass-doors.jpg`. Add `-01`, `-02` if two names would be the
     same. No spaces, no camera or stock-site names (IMG_1234, DSC…, pexels-…). Keep names short:
     Windows paths are limited to 260 characters and the build adds folders and a hash.
  4. If its long edge is over 2400px, scale it down to 2400px on the long edge (image size rule).
  5. **Show the owner the table rows (name, alt, description, size) and wait for corrections**
     before finalising.
  6. Move it to `src/assets/images/`, remove it from the inbox, add it to `images.md`.
  Images dropped straight into `src/assets/images/` with raw names get the same treatment.
- **CMS images via the inbox** (the owner says which project or journal entry they're for):
  1. Look at each image and assign it to a slot by how it's displayed: `hero` (16:9 project-page
     banner; also the home "Selected work" row if the project is featured), `cover` (4:3 card),
     `floor-plan` (shown whole), `gallery-1…N` (gallery). Journal: `cover`.
  2. Write alt text (same rule as above). File names are the slot names, not the alt text.
  3. **Show the owner the table (slot, image, alt, size, notes on crops or mismatches) and wait
     for "go" or corrections.** If there are more or fewer gallery images than slots, propose
     extending or shortening the gallery (the CMS allows any number); missing slots keep their
     placeholder.
  4. Save as JPG (quality ~80) in `src/assets/cms/<collection>/<slug>/`, applying the image size
     rule; delete the replaced placeholders and the processed inbox files (exact paths).
  5. Update that item's `src` (`@cms/…`) and `alt` in the JSON, and the gallery length if agreed.
     Nothing else in the JSON changes.
  6. Build, check the images load on the item's page (and cards / home row), commit.

## Utility class → token map
| Utility | Token |
|---|---|
| `padding-global` | `--padding-global` |
| `container-large` | `--container-large` |
| `padding-section-large` / `-medium` / `-small` | `--padding-section-large` / `--spacing-xxlarge` / `--spacing-xlarge` |
| `margin-` / `padding-` + `tiny … xxlarge` | `--spacing-tiny … --spacing-xxlarge` |
| `margin-section` / `padding-section` | `--padding-section-large` |
| `max-width-text` / `max-width-medium` / `max-width-text-narrow` | `--max-width-text` / `--max-width-medium` / `--max-width-text-narrow` |
| `heading-style-display`, `heading-style-h1…h6` | `--font-size-display`, `--font-size-h1…h6` |
| `heading-style-statement` | `--font-size-statement`, extra-bold, `--letter-spacing-tightest` |
| `text-size-large` / `regular` / `small` / `caption` | `--font-size-body-large` / `-body` / `-small` / `-caption` |
| `text-weight-xlight … xbold` | `--font-weight-extra-light … --font-weight-extra-bold` |
| `text-color-primary` / `muted` / `accent` | `--text-primary` / `--text-muted` / `--accent-primary` |
| `text-style-eyebrow` | `--font-size-eyebrow` + uppercase + `--letter-spacing-wide` |
| `heading-style-section` | `--font-size-section-heading`, extra-bold, `--letter-spacing-tightest` |
| `text-link` (+ `text-link-icon`) | underlined link: `--border-width-thick`, hover `--accent-primary` |
| `theme-inverse` (class on a section) | flips all Theme tokens |

## Map
| Webflow | Here |
|---|---|
| Variables panel | `src/styles/tokens.css` (source: `docs/design-tokens.md`) |
| Fonts | `@fontsource-variable/bricolage-grotesque` (imported in `BaseLayout.astro`) |
| Global classes / utilities | `src/styles/client-first.css` |
| Components | `src/components/global/`, `src/components/cms/` |
| Interactions (IX2 timelines) | `<script>` in the component, e.g. `MobileMenu.astro`. GSAP ones (scroll effects, the home hero intro) import from `src/lib/gsap.ts` (plugins registered once) |
| Shared text (studio name, nav, footer) | `cms/pages/global.json`, read by `src/lib/global.ts` |
| CMS fields (source of truth) | `cms/schema.json` |
| CMS items | `cms/<collection>.json` + images in `src/assets/cms/<collection>/<slug>/` (`@cms/…` in the JSON) |
| Static images (Assets panel) | `src/assets/images/` + list in `images.md`; new ones via `assets-inbox/` |
| How the JSON is loaded | `src/content.config.ts` (mirrors schema.json) |
| Collection List sort / filter, display formats | `src/lib/cms.ts` |
| Editing guide for the owner | `cms/HOW-TO-EDIT.md` (keep it updated when the CMS changes) |
| Collection Template pages | `src/pages/<collection>/[slug].astro` |
| Static pages | `src/pages/*.astro` (Work page = `src/pages/projects/index.astro`, URL `/projects`) |

## Testing
- The test matrix. **Only these
  combinations**; don't add widths or scales without asking the owner. No real device is 1920 @ 3.

  | Width | Scales | Real devices it represents |
  |---|---|---|
  | 375 | 1, 2, 3 | iPhone / Android phones (portrait) |
  | 479 | 1, 2, 3 | larger phones (portrait) |
  | 767 | 1, 2 | phones in landscape, small tablets |
  | 991 | 1, 1.25, 1.5, 2 | tablets (iPad), small laptops |
  | 1280 | 1, 1.25, 1.5, 2 | laptops (Windows with display scaling, MacBook) |
  | 1440 | 1, 1.25, 1.5, 2 | larger laptops, desktop monitors |
  | 1920 | 1, 1.25, 1.5, 2 | Full HD and 4K desktop monitors (4K = 1920 @ 2) |

  **Run `check:visual` only when the owner asks** (`--quick` or full matrix); it takes minutes
  (mobile menu `--quick` ≈ 2 min, full run ≈ 15 min). Spot checks (a screenshot or
  measurement at one or two settings, seconds) follow the Rules: none for small changes; for big
  changes, suggest one and run it when the owner asks or the request includes one. Say in the
  report that the matrix wasn't run. Suggest a matrix run when a change is risky: animations and
  anything involving thin lines, borders, strips or clipping (full matrix), or a layout change
  across breakpoints (`--quick`).
- Build so results don't depend on exact pixels: overlap shapes that must read as one surface,
  don't park hidden elements exactly on a clip edge, prefer rem and tokens over fixed pixel layouts.
- When a bug only appears at certain widths or scales, tell the owner which ones, so they
  learn which setups are risky.
- **Tool:** `npm run check:visual` (dev server must be running) runs the full matrix in a
  headless Edge/Chrome: pages (overflow, JS errors, screenshot), `navbar` (layout per
  breakpoint), `mobile-menu` (behaviour + frame-by-frame scan of the strip animation for
  thin lines). Full run takes ~15 min; 1920 @ high scales needs free memory. Options:
  `-- --page projects` (or `home`, `journal/<slug>`…; repeat or comma-separate),
  `-- --component mobile-menu`, `-- --quick` (scales 1, 1.5, 2 only), `-- --widths 375,991`,
  `-- --scales 1,2`, `-- --no-screenshots`, `-- --list`. Options only narrow the matrix
  (it's the tool's default, in `run.mjs`); a width outside it is refused.
  Output: `screenshots/visual-check/` (git-ignored, emptied at the start of every run: only the
  latest run) + `report.json`; exit code 1 on failure.
  Code: `scripts/visual-check/` (dev-only, no npm packages, never part of the site).
  Add a check there when building a component with layout or animation risks.

## Commands
- `npm run dev` — local preview at http://localhost:4321
- `npm run build` — production build (fails if a CMS item has a wrong field type)
