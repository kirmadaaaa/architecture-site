@AGENTS.md
@docs/design-tokens.md
@cms/CMS-RULES.md

# Project conventions

Architecture studio website built in Astro. The owner is a Webflow developer:
explain things in Webflow terms (Components, CMS Collections, Collection
Template pages, Variables, combo classes).

## Rules
- **Client-First (v2) naming and structure is mandatory.** If something has to
  deviate from Client-First or Webflow principles, say so before doing it.
- **Design tokens (`docs/design-tokens.md`) are the source of truth for styling.**
  Follow its "Rules for Claude" section. `src/styles/tokens.css` mirrors section 8
  of that doc — change the doc first, then the CSS. Never invent a token: ask.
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
- Components must not change token values (sizes, spacing) in their own media queries;
  those change only via the breakpoint overrides in tokens.css.
- Layout media queries (grid columns, stacking, navbar → menu, show/hide) are allowed,
  but only at 991px, 767px and 479px.
- The template's Outline font is replaced by the `.text-style-outline` class.
- Breakpoints (Webflow modes), desktop-first: 991px / 767px / 479px.
- Component CSS lives in the component file as `<style is:global>` so classes stay
  global like in Webflow (no Astro scoped styles).
- Interactions/animations only when the owner asks for them (so far: navbar hover, mobile menu,
  sticky navbar pushed up by the home hero). Use the motion tokens; animate only `transform` and
  `opacity`; respect `prefers-reduced-motion`. Exception (owner informed): the sticky navbar moves
  with `top`, because a transform would break the mobile menu's fixed panel inside it.
- Keep `PROJECT-STATUS.md` (project root) updated after every step: pages and their state,
  where content lives, decisions, open questions. Keep it to about one screen.
- The design replicates a Webflow template the owner has. Ask the owner for
  layout details; don't guess silently.

## Utility class → token map
| Utility | Token |
|---|---|
| `padding-global` | `--padding-global` |
| `container-large` | `--container-large` |
| `padding-section-large` / `-medium` / `-small` | `--padding-section-large` / `--spacing-xxlarge` / `--spacing-xlarge` |
| `margin-` / `padding-` + `tiny … xxlarge` | `--spacing-tiny … --spacing-xxlarge` |
| `margin-section` / `padding-section` | `--padding-section-large` |
| `max-width-text` / `max-width-text-narrow` | `--max-width-text` / `--max-width-text-narrow` |
| `heading-style-display`, `heading-style-h1…h6` | `--font-size-display`, `--font-size-h1…h6` |
| `text-size-large` / `regular` / `small` / `caption` | `--font-size-body-large` / `-body` / `-small` / `-caption` |
| `text-weight-xlight … xbold` | `--font-weight-extra-light … --font-weight-extra-bold` |
| `text-color-primary` / `muted` / `accent` | `--text-primary` / `--text-muted` / `--accent-primary` |
| `theme-inverse` (class on a section) | flips all Theme tokens |

## Map
| Webflow | Here |
|---|---|
| Variables panel | `src/styles/tokens.css` (source: `docs/design-tokens.md`) |
| Fonts | `@fontsource-variable/bricolage-grotesque` (imported in `BaseLayout.astro`) |
| Global classes / utilities | `src/styles/client-first.css` |
| Components | `src/components/global/`, `src/components/cms/` |
| Interactions (IX2 timelines) | `<script>` in the component, e.g. `MobileMenu.astro` |
| Shared text (studio name, nav, footer) | `cms/pages/global.json`, read by `src/lib/global.ts` |
| CMS fields (source of truth) | `cms/schema.json` |
| CMS items | `cms/<collection>.json` + images in `public/images/<collection>/<slug>/` |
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
  (mobile menu `--quick` ≈ 2 min, full run ≈ 15 min). By default, verify a change with a fast
  spot check instead (a screenshot or measurement at one or two settings, seconds), and say
  in the report that the matrix wasn't run. Suggest a run when a change is risky: animations
  and anything involving thin lines, borders, strips or clipping (full matrix), or a layout
  change across breakpoints (`--quick`).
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
  Output: `screenshots/visual-check/` (git-ignored) + `report.json`; exit code 1 on failure.
  Code: `scripts/visual-check/` (dev-only, no npm packages, never part of the site).
  Add a check there when building a component with layout or animation risks.

## Commands
- `npm run dev` — local preview at http://localhost:4321
- `npm run build` — production build (fails if a CMS item has a wrong field type)
