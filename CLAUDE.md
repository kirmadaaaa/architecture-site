@AGENTS.md

# Project conventions

Architecture studio website built in Astro. The owner is a Webflow developer:
explain things in Webflow terms (Components, CMS Collections, Collection
Template pages, Variables, combo classes).

## Rules
- **Client-First (v2) naming and structure is mandatory.** If something has to
  deviate from Client-First or Webflow principles, say so before doing it.
- Page structure: `page-wrapper > main-wrapper > section_[name] > padding-global >
  container-[size] > padding-section-[size] > [name]_component`.
- Custom classes use `folder_element` (underscore). Utility classes have no underscore.
  Variants are combo classes with an `is-` prefix. Current link = `w--current`.
- Use `rem`. Breakpoints are desktop-first: 991px / 767px / 479px.
- Never hard-code colors, font sizes or spacing in classes — use the variables
  in `src/styles/variables.css`. Font sizes are fluid (`clamp`) unless told otherwise.
- Component CSS lives in the component file as `<style is:global>` so classes stay
  global like in Webflow (no Astro scoped styles).
- No interactions/animations until the structure is done.
- The design replicates a Webflow template the owner has. Ask the owner for
  fonts, colors, sizes and layout details; don't guess silently.

## Map
| Webflow | Here |
|---|---|
| Variables panel | `src/styles/variables.css` |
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
