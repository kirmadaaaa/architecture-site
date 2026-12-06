# Project status

_Last updated: 5 Dec 2026 — Work page + category pages built (in-place category switching); Contact page built; footer built (every page); audit checked up to commit de1d2ca._

## Stack & running locally
Astro 7 (static site) · Client-First v2 naming · design tokens in `docs/design-tokens.md` · file-based CMS in `cms/*.json` · GSAP + ScrollTrigger for scroll effects · GitHub: `kirmadaaaa/architecture-site` (`main`).
`npm install` once, then `npm run dev` → http://localhost:4321. `npm run build` → `dist/`.
`npm run check:visual` (dev server running): width × scale checks, run only when the owner asks (CLAUDE.md › Testing).

## Folder structure
```
cms/          CMS data (*.json), pages/global.json (shared text), schema.json, CMS-RULES.md, HOW-TO-EDIT.md
docs/         design-tokens.md (styling source of truth) · reference/ (template screenshots)
public/       favicon only
src/
  assets/     images/ (static page images, list: images.md) · cms/<collection>/<slug>/ (CMS images, `@cms/…` in the JSON)
  components/ global/ (Navbar, MobileMenu, SectionHeader, IconArrow, Footer, PageHeader) · cms/ (ProjectRow, cards, CollectionList, CmsImage, CategoryFilter)
  layouts/    BaseLayout.astro
  lib/        cms.ts (sort/filter/formats) · global.ts (reads global.json) · gsap.ts (GSAP, registered once)
  pages/      all pages + CMS templates
  styles/     tokens.css, client-first.css
scripts/      visual-check/ (dev-only test tool)
assets-inbox/ drop folder for new images (git-ignored)
```

## Pages
"Done" = structure + data wired. Only the home page is being built to the template so far.

| Page | URL | State |
|---|---|---|
| Footer (every page) | — | Done (all sizes): Contact CTA (label + number from BaseLayout's `footerNumber`, only home passes "06"; heading, line, "Start a project" + email), grid Studio / Pages / Studio office / Follow (desktop 4 columns, tablet 2 × 2, phones 1), "Back to top" (smooth scroll), wordmark sized to the content width (`100cqw`, ratio measured without kerning), © + legal links. Animation (once, when an invisible end marker 2px above the footer's bottom edge comes into view, via IntersectionObserver; timing constants at the top of the script): line draws left → right (500ms, --ease-out-strong), letters slide up from behind it from 80% of the line (600ms, 50ms apart), 300ms pause, "&" hand-off like the hero (new "&" rises from below with a bounce, old one shrinks and fades on its way up to "Back to top", which then fades in). "Start a project" (hero + footer): hover swaps the text letter by letter, left to right (`TextSwap` component, CSS only, 20ms per letter). Text in `global.json` (Bangalore placeholders). |
| Navbar (every page) | — | Done: desktop links, mobile menu + animation, sticky on every page (hides after scrolling down `--padding-hero-top`, shows after scrolling up the same). Not yet: active page |
| Home | `/` | Hero (all sizes; tablet/mobile: line through the "r") with a page-load intro: desktop A1–A6; tablet/mobile A1 (600ms letters, 50ms apart) + "&" hand-off + button only, subtext and caption visible from the start, the image's strip reveal plays on scroll (70% of the image in view; waits for the intro if already in view; strips overlap by a 0.5rem overhang like the mobile menu), Studio and Selected work (all sizes) built to the template (Studio tablet 768–991px: paragraph | "About the studio" side by side with a line between; stat boxes 3rem taller, number bottom-left; phones: 4rem heading → paragraph gap, stat number bottom-left, same box height; all set on the Studio classes; scroll reveals: heading lines and stat-number characters slide up once at 70% in view, 400ms, 50ms stagger; Selected work, all sizes: caption bar overlays the image, image zooms 120% → 100% with the scroll, smoothed (centred; shared `src/lib/zoom-out.ts`), then the caption slides up (300ms, once); title slides up and each fact rises + fades in at 80vh (300ms, once)). Approach [03] (after Selected work): header + five-stage accordion (desktop: No. | Stage | Deliverables | Duration | Team; tablet/phones: No. | Stage | Duration), several open at once, all closed at start, height animation (approved exception), hover darkens the stage name; stage text in `approachStages` in index.astro. Testimonials [04] (after Approach): header + five quote cards (text in `testimonials`); desktop: cards 30% wide, the component pins and cards slide left, each stopping over the previous one leaving a 96px edge (`--spacing-xxlarge`), transform only, 1:1 with the scroll; on short screens it pins by the cards' bottom so they stay fully visible; tablet/phones: CSS sticky stack, equal card heights, each card fully covers the previous. Journal [05] (after Testimonials): label | heading, intro, "All articles", latest 3 entries as cards (CMS, newest first); each card sticks at --padding-global and the next fully covers it (equal heights); desktop label pinned while the cards scroll; cards never taller than the screen (image crops shorter); whole card clickable through an overlay link; only hovering "Read →" changes it (same for Selected work's "View project"). Covers: real photos for two entries; Room After Sunset uses an AI-generated stand-in (see Open questions). |
| Work | `/projects` | Done (all sizes), from the owner's recordings: header (ink fill), [01] All projects (heading lines, paragraph, filter buttons on load; CategoryFilter = joined boxes, current filled dark, links to the category pages), ProjectsList grid (first project full width with the hero image 21:9, phones 4:3, zooming 120% → 100% with the scroll; then two columns, 4:3 covers), cards tilt in on scroll (±14°, scrubbed, first card excluded), footer [02]. Text in `cms/pages/work.json`. |
| Categories template | `/categories/[slug]` | Done: one page per category URL, but each holds ALL projects and shows only its category's (ProjectsList `current`, like Conditional Visibility). Clicking another category switches in place, no reload: cards change instantly, the title replays outline → fill (`replayTitleFill`, src/lib/page-intro.ts), label / dark button / tab title / address bar update; Back/Forward work. Header: PageHeader `inkFill small` (90%). Shared [01] (`ProjectsIntro`). Work ↔ category is a normal page load (may jump; owner OK). [01] animation only when arriving from outside Work + categories (referrer → html.is-intro-skip). Footer [02]. |
| Projects template | `/projects/[slug]` | Structure done, not styled to the template |
| Journal, Journal template | `/journal`, `/journal/[slug]` | Structure done, not styled to the template |
| Contact | `/contact` | Done (all sizes), from the owner's recording of the template: header (PageHeader `inkFill`: outline title, blue fill rises on load), [01] Get in touch (heading, paragraph, detail rows from global.json), [02] form (boxed fields, light blue on hover / in use; project types from contact.json, not the CMS categories; **not connected**: shows a message with the email on send, until hosting), [03] questions accordion (height animation, approved exception), footer [04]. Load sequence C1–C4 + scroll reveals (form fields, questions), timing constants at the top of the script. Text in `cms/pages/contact.json`. Footer number: each page passes its own (home 06, contact 04). |
| Studio | `/studio` | Done (all sizes), from the owner's recordings: header (ink fill) + [01] heading lines slide up (`src/lib/split-lines.ts`) and paragraph fades in on load; [01] photo = static `bright-bedroom…` (caption says "The studio": replace when a real studio photo exists), zooms 120% → 100% with the scroll (`src/lib/zoom-out.ts`); [02] Partners: portrait box with a hairline border; portrait opens from the centre (two page-coloured curtains slide out to the sides, transform only) + text fade, each card once 80% of its portrait is in view; [03] Principles: the template's 4 line drawings (`src/assets/art/`) draw in with the scroll from 85% of the screen height until the drawing's top reaches the top of the screen, forward only: once drawn they stay (`--draw-progress`, stroke-dashoffset); [04] Team: 8 portraits, hover on desktop / + button (→ ×) at ≤ 991px and on touch screens flips 8 slats away to a light-blue panel with the person's line (each slat 300ms, 45ms apart = 615ms per flip; at ≤ 991px each card plays it once by itself, there and back with no hold, when its portrait is first fully on screen) (one-piece photo at rest, slats only while flipping); [05] Recognition rows rise in; footer [06]. Text + photo names in `cms/pages/studio.json`; portraits (Unsplash, 4:5) in images.md. |
| Services, Changelog, Licenses, Privacy Policy, Instructions | | Placeholder |
| Style Guide · 404 | `/style-guide` · any missing URL | Done |

## Content
- **CMS:** `cms/projects.json` (6), `cms/journal.json` (3), `cms/categories.json` (3). Pages only read from here.
- **Shared text:** `cms/pages/global.json` (studio name, navigation, contact details incl. hours, footer). Social links are `#` placeholders. **Contact page text:** `cms/pages/contact.json` (owner OK'd, 4 Dec).
- **Images:** all six projects have real photos (stock / AI; check licences and remove the Gemini ✦ watermarks before launch). Still placeholders: the 3 journal covers and the floor plans of Terrace, Brick, Stone and Pavilion House.
- **Placeholder text:** logo ("H&K"), page intros, all static page text, the home hero image caption.

## Decisions
- Webflow-style structure: tokens as CSS variables; component styles in each file as global classes.
- Dark sections use `theme-inverse`. Layout media queries only at 991 / 767 / 479px.
- CMS: `file()` loader, slug = item ID; projects sort by `order`, journal newest first, categories as listed. Work page is `/projects` (nav label "Work").
- CMS images: `src/assets/cms/<collection>/<slug>/`, `src` = `@cms/…`, max 2400px long edge; `CmsImage` renders them with astro:assets (WebP, widths 480–2400, `sizes` per usage, page's main image high priority).
- **Inner page headers (owner, 4 Dec):** Work, Studio, Services and Journal get the same header and page load as Contact: `PageHeader` with `inkFill` (blue 1px outline, 600ms hold, fill rises 1000ms ease-out), followed by the page's own load sequence (like contact.astro C1–C4). Shared code and timing: `src/lib/page-intro.ts` (`runPageIntro()`; a page adds its own steps). Done: Contact, Work.
- Static page text stays in page code; moving it out needs the owner's OK (`cms/pages/<page>.json`; done for Contact).
- Shared global classes: `.button` (+ `is-secondary`, `is-small`, `is-text`, `is-icon`), `.text-link` (+ `text-link-icon`), `heading-style-section`, `text-style-eyebrow`.
- Animation: the mobile menu and navbar hide/show use the Web Animations API; scroll effects and the home hero intro use GSAP (`src/lib/gsap.ts`: ScrollTrigger, CustomEase, `cssEase()` for the ease tokens); the Studio ticker is a CSS animation. All respect reduced motion.
- Home hero intro: one GSAP timeline, labels A1–A6, timing constants at the top of the script in `index.astro`. The hero's letters are split into boxes (no kerning; the "Hartw" ruler uses `font-kerning: none` to match). Start state = `html.is-hero-intro` (inline script, 4s fallback).
- Claude commits locally; it pushes only when the owner asks (otherwise the owner runs `git push`).

## Open questions
- **Journal cover "Room After Sunset":** AI-generated / upscaled (Gemini; watermark cropped off), based on an image of unknown source. Fine as a placeholder; replace with a real or licensed photo before launch.
- **Typography pass (when the site and content are complete):** define text roles (Large / Normal / Small / Label) and map every text element to one, across all pages and breakpoints. Audit (3 Dec): headings scale well; there is no single "normal" (paragraphs split between body-large 20px and body 18px); uppercase labels use three sizes (18 navbar/button, 16 eyebrow, 14 caption: e.g. "Location" 16px on home, 14px on the project page); the testimonial quote is h6 on desktop but h5 (larger) on tablet. Done already: body-large / body / small / caption step down on phones (18 / 16 / 14 / 13px).
- Home hero image sits 1rem from the word boxes, ≈34px from the letters at 1440. Optical correction possible.
- Naming to fix when each page is built to the template (rule in CLAUDE.md): most sections lack a `[name]_component`; `home_section-header` prefix; projects use `projects_card` / `work_list` / `project-*_` / `project-row_`; `section_404` vs `error-404_component`; `collection-list` / `collection-empty` look like utilities.
- `npx astro check` isn't set up (`@astrojs/check` not installed; running it via npx runs out of memory). `.astro` files aren't type-checked.
- Outline style placement (`.text-style-outline`) — paused. Verify `--font-size-caption` and `--font-size-error-code`.
- Template layouts still needed: home Journal section, Studio, Services, Contact.
- Builds can fail with "out of memory" (PC has ~6 GB RAM): close apps or restart. Hosting not set up.
