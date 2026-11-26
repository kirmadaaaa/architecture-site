@AGENTS.md
@docs/design-tokens.md

# Project conventions

Architecture studio website built in Astro. The owner is a Webflow developer:
explain things in Webflow terms (Components, CMS Collections, Collection
Template pages, Variables, combo classes).

## Rules
- **Client-First (v2) naming and structure is mandatory.** If something has to
  deviate from Client-First or Webflow principles, say so before doing it.
- **Design tokens (`docs/design-tokens.md`) are the source of truth for styling.**
  Follow its "Rules for Claude" section. `src/styles/tokens.css` mirrors section 6
  of that doc — change the doc first, then the CSS. Never invent a token: ask.
- Page structure: `page-wrapper > main-wrapper > section_[name] > padding-global >
  container-[size] > padding-section-[size] > [name]_component`.
- Custom classes use `folder_element` (underscore). Utility classes have no underscore.
  Variants are combo classes with an `is-` prefix. Current link = `w--current`.
- Dark sections use `data-mode="inverse"` (swaps the semantic color tokens).
- Media queries in components are for LAYOUT only (columns, show/hide, direction).
  Responsive VALUES (sizes, spacing) change only via the breakpoint overrides in tokens.css.
- Breakpoints (Webflow modes), desktop-first: 991px / 767px / 479px.
- Component CSS lives in the component file as `<style is:global>` so classes stay
  global like in Webflow (no Astro scoped styles).
- No interactions/animations until the structure is done.
- The design replicates a Webflow template the owner has. Ask the owner for
  layout details; don't guess silently.

## Utility class → token map
| Utility | Token |
|---|---|
| `padding-global` | `--page-gutter` |
| `container-large` / `container-small` | `--container-site-max` / `--container-text-max` |
| `padding-section-large` / `-medium` / `-small` | `--space-section` / `--space-2xl` / `--space-xl` |
| `margin-` / `padding-` / `spacer-` + `xxxsmall … xxlarge`, `section` | `--space-3xs … --space-2xl`, `--space-section` |
| `max-width-text` / `max-width-text-narrow` | `--container-text-max` / `--container-text-narrow` |
| `heading-style-display`, `heading-style-h1…h6` | `--fs-display`, `--fs-h1…h6` |
| `text-size-large` / `regular` / `small` / `caption` | `--fs-body-large` / `--fs-body` / `--fs-small` / `--fs-caption` |
| `text-color-default` / `muted` / `inverse` / `accent` | `--color-text` / `-muted` / `-inverse` / `--color-accent` |

## Map
| Webflow | Here |
|---|---|
| Variables panel | `src/styles/tokens.css` (source: `docs/design-tokens.md`) |
| Uploaded fonts | `src/styles/fonts.css` + `public/fonts/` |
| Global classes / utilities | `src/styles/client-first.css` |
| Components | `src/components/global/`, `src/components/cms/` |
| Site settings / nav links | `src/data/site.ts` |
| CMS collection fields | `src/content.config.ts` |
| CMS items | `src/content/<collection>/<slug>.md` |
| Collection Template pages | `src/pages/<collection>/[slug].astro` |
| Static pages | `src/pages/*.astro` |

## Commands
- `npm run dev` — local preview at http://localhost:4321
- `npm run build` — production build (fails if a CMS item breaks its schema)
