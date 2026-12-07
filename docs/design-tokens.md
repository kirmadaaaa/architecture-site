# Design Tokens

Source of truth for all styling on this site. Structured and named to Finsweet **Client-First** variable conventions.

## Rules for Claude

- Colors, typography, spacing, borders, radius and motion always use tokens from this file via their CSS custom property (`var(--...)`).
- **Text is styled with the text style classes (section 3 › Text styles), added in the markup.** Component classes don't set font size, weight, line height or letter spacing; they handle layout and colour. The HTML tag is picked for meaning, the class for the look. Exceptions: one-off display text (page title, home hero, footer wordmark, stat numbers, 404 code, the next-project name), the navbar / buttons / mobile menu, and rich text from the CMS (no classes possible inside it: its subheadings repeat the Heading L / M values in the component's CSS).
- Sizes that belong to one component only (e.g. a nav item's width) are set directly on that component's class, not as tokens.
- New tokens are for values shared by several components. When a value starts being reused, Claude suggests making it a token; the owner can also ask for one. If unsure whether a value is component-specific or reusable, ask.
- Components use **Theme** tokens for color (`--text-primary`, `--background-primary`, `--accent-primary`...). Never use palette primitives (`--color-blue-500`) directly in components; they exist only to feed the Theme layer.
- Dark sections are not a site-wide dark mode. Add the class `theme-inverse` to a section (e.g. the footer) and every Theme token inside it flips automatically. Do not create "-inverse" variables.
- The tokens' own breakpoint values live only in `tokens.css` (e.g. `--spacing-xxlarge` is 6rem / 5rem / 4rem / 3.5rem).
- A component class may use a **different token at a breakpoint**, like choosing another variable for a class in Webflow's Tablet or Mobile view (e.g. `padding-top: var(--spacing-large)` on desktop, `var(--spacing-xlarge)` at 767px). No new token is needed for that.
- Never redefine a token inside a component (e.g. `.home-studio_component { --spacing-large: 3rem; }`): CSS allows it, but it silently changes the token for everything inside that class.
- Media queries in components (layout and per-breakpoint spacing) only at 991px, 767px and 479px.
- `--max-width-text`, `--max-width-medium` and `--max-width-text-narrow` cap the width of text blocks (readable line length). They are not page containers. The page container is `--container-large`.
- Values come from the token scale; no raw numbers where a token exists (sums of tokens are fine, e.g. `calc(var(--spacing-xxlarge) + var(--spacing-xlarge))`). If a design needs a value that isn't on the scale, set it on that component's class as a component-specific value, and say so (Claude tells the owner, or the owner asks for it).
- Radius is 0 everywhere (sharp corners). Borders are a 1px hairline; `--border-width-thick` (2px) only where a design asks for it (mobile menu rows, link underlines: `.text-link` and the mobile menu's email/social links).

## Naming conventions

- Collections and groups: Sentence case (e.g. Theme › Text).
- Variables: lowercase-with-hyphens, never repeating the group name (Text › `primary`, not Text › `text-primary`).
- CSS custom property = `--{group}-{variable}` (Text › primary → `--text-primary`).
- Primitives are named by value (`blue-500`); Theme tokens are named by purpose (`accent-primary`).

## Breakpoints (Webflow modes)

| Mode | Applies at |
|---|---|
| Base (desktop) | 992px and up |
| Tablet | max-width: 991px |
| Mobile landscape | max-width: 767px |
| Mobile portrait | max-width: 479px |

Overrides cascade downward: a mode that doesn't change a value inherits it from the mode above. "—" in the tables below means "inherits".

## Collections overview

| Collection | Holds | Modes |
|---|---|---|
| Base | Primitives: palette, font family, weight, line height, letter spacing, border width, radius, shadow, motion | none |
| Theme | Semantic colors | Base, Inverse |
| Typography | Font sizes, optical adjustments | Base, Tablet, Mobile landscape, Mobile portrait |
| Layout | Spacing scale, page and section padding | Base, Tablet, Mobile landscape, Mobile portrait |
| Sizes | Containers, max widths, element sizes | Base, Tablet, Mobile landscape, Mobile portrait |

---

## 1. Base collection (primitives)

### Color
| Variable | CSS | Value |
|---|---|---|
| white | `--color-white` | #ffffff |
| stone-100 | `--color-stone-100` | #edebe6 |
| stone-300 | `--color-stone-300` | #d6d3cc |
| concrete-400 | `--color-concrete-400` | #9c988f |
| concrete-600 | `--color-concrete-600` | #67645e |
| blue-100 | `--color-blue-100` | #dfe4f6 |
| blue-300 | `--color-blue-300` | #8fa2e6 |
| blue-500 | `--color-blue-500` | #4863c3 |
| blue-700 | `--color-blue-700` | #273c8b |
| ink-700 | `--color-ink-700` | #33322f |
| ink-900 | `--color-ink-900` | #141414 |

### Font family
| Variable | CSS | Value |
|---|---|---|
| primary | `--font-family-primary` | "Bricolage Grotesque Variable" (installed via `@fontsource-variable/bricolage-grotesque`, weights 200–800) |
| outline | `--font-family-outline` | `var(--font-family-primary)`. No separate font file: the outline look comes from the `.text-style-outline` class (transparent fill + text stroke). Use that class wherever the template used the Outline font. |

### Font weight
Bricolage Grotesque only supports 200–800, so 100 and 900 are removed.

| Variable | CSS | Value |
|---|---|---|
| extra-light | `--font-weight-extra-light` | 200 |
| light | `--font-weight-light` | 300 |
| regular | `--font-weight-regular` | 400 |
| medium | `--font-weight-medium` | 500 |
| semibold | `--font-weight-semibold` | 600 |
| bold | `--font-weight-bold` | 700 |
| extra-bold | `--font-weight-extra-bold` | 800 |

### Line height
| Variable | CSS | Value |
|---|---|---|
| solid | `--line-height-solid` | 0.95 |
| tight | `--line-height-tight` | 1.1 |
| snug | `--line-height-snug` | 1.3 |
| normal | `--line-height-normal` | 1.5 |
| relaxed | `--line-height-relaxed` | 1.7 |

### Letter spacing
| Variable | CSS | Value |
|---|---|---|
| tightest | `--letter-spacing-tightest` | -0.06em |
| tighter | `--letter-spacing-tighter` | -0.04em |
| tight | `--letter-spacing-tight` | -0.02em |
| normal | `--letter-spacing-normal` | 0em |
| wide | `--letter-spacing-wide` | 0.08em |

### Border width / Radius
| Group › Variable | CSS | Value |
|---|---|---|
| Border width › hairline | `--border-width-hairline` | 1px |
| Border width › thick | `--border-width-thick` | 2px |
| Radius › none | `--radius-none` | 0px |

### Shadow
| Variable | CSS | Value |
|---|---|---|
| small | `--shadow-small` | 0 0.25rem 1.5rem rgba(20, 20, 20, 0.08) (ink-900 at 8%) |

Shadows are rare in this design: use `--shadow-small` only where a design asks for one (so far: the home hero image box on tablet and mobile).

### Motion
| Variable | CSS | Value |
|---|---|---|
| duration-fast | `--duration-fast` | 150ms |
| ease-standard | `--ease-standard` | ease-out |
| duration-medium | `--duration-medium` | 300ms |
| ease-out-strong | `--ease-out-strong` | cubic-bezier(0.22, 1, 0.36, 1) |
| ease-in-standard | `--ease-in-standard` | cubic-bezier(0.32, 0, 0.67, 0) |

Use `--duration-fast` + `--ease-standard` for simple hover/focus colour changes, e.g. `transition: background-color var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard)`.
Use `--duration-medium` + `--ease-out-strong` for movement (slides, reveals, the mobile menu). Use `--ease-in-standard` for something leaving (it speeds up as it goes), e.g. the MENU word in the mobile menu button; things arriving use `--ease-out-strong`. Stagger delays belong to one component and stay on that component. **Motion rule:** movement and reveals animate `transform` and `opacity` (the browser animates these without recalculating the page layout, so they stay smooth). When another property would give a clearly better effect (e.g. `clip-path` for a wipe, `stroke-dashoffset` for drawing an SVG line), Claude suggests it with the trade-off and uses it only after the owner's OK; approved uses are listed in CLAUDE.md. Hover/focus colour changes (above) may transition colour. Approved so far: the accordions (home Approach, Contact questions) animate their panels' height (opening `--ease-out-strong`, closing `--ease-in-standard`); the Studio Principles drawings use `stroke-dashoffset` via `--draw-progress` (section 6).
In GSAP, use the ease tokens through `cssEase("--ease-out-strong")` (`src/lib/gsap.ts`): GSAP can't read CSS `cubic-bezier()`, so the helper turns the token into a CustomEase.

---

## 2. Theme collection (semantic colors)

| Group › Variable | CSS | Base mode | Inverse mode |
|---|---|---|---|
| Text › primary | `--text-primary` | ink-900 | stone-100 |
| Text › muted | `--text-muted` | concrete-600 | concrete-400 |
| Text › on-accent | `--text-on-accent` | white | ink-900 |
| Background › primary | `--background-primary` | stone-100 | ink-900 |
| Background › hover | `--background-hover` | stone-300 | ink-700 |
| Border › primary | `--border-primary` | stone-300 | ink-700 |
| Accent › primary | `--accent-primary` | blue-500 | blue-300 |
| Accent › hover | `--accent-hover` | blue-700 | white |
| Accent › subtle | `--accent-subtle` | blue-100 | blue-700 |

Inverse mode = class `theme-inverse` on a section. Contrast note: `accent-primary` on `background-primary` is ~4.6:1 (passes AA). Don't use it for small text on stone-300.

---

## 3. Typography collection (responsive)

### Font size
| Variable | CSS | Base | Tablet | Mobile landscape | Mobile portrait |
|---|---|---|---|---|---|
| display | `--font-size-display` | 9rem | 7rem | 5rem | 3.75rem |
| hero | `--font-size-hero` | clamp(2.75rem, 11vw - 1.3rem, 10.5rem) | clamp(2.75rem, 11vw + 1.2rem, 10.5rem) | clamp(2.75rem, 11vw - 0.5rem, 10.5rem) | — |
| page-title | `--font-size-page-title` | clamp(3.5rem, 11.25vw + 1.125rem, 16rem) | — | — | — |
| footer-wordmark | `--font-size-footer-wordmark` | 0.1238 × the footer's content width (`100cqw`) | — | — | — |
| h1 | `--font-size-h1` | 5.5rem | 4.25rem | 3.25rem | 2.75rem |
| h2 | `--font-size-h2` | 4rem | 3.25rem | 2.75rem | 2.25rem |
| h3 | `--font-size-h3` | 3rem | 2.5rem | 2.125rem | 1.875rem |
| h4 | `--font-size-h4` | 2.25rem | 2rem | 1.75rem | 1.5rem |
| h5 | `--font-size-h5` | 1.75rem | 1.625rem | 1.5rem | 1.375rem |
| h6 | `--font-size-h6` | 1.375rem | — | 1.25rem | — |
| body-large | `--font-size-body-large` | 1.25rem | — | 1.125rem | — |
| body | `--font-size-body` | 1.125rem | — | 1rem | — |
| small | `--font-size-small` | 1rem | — | 0.875rem | — |
| caption | `--font-size-caption` | 0.875rem* | — | 0.8125rem | — |
| error-code | `--font-size-error-code` | clamp(6rem, 26vw, 26rem)* | — | — | — |

### Font size roles (aliases)
Named by what they're for. Each points at a size from the scale above, so it follows that size's breakpoint values; change the alias to restyle every use at once.

| Variable | CSS | Value |
|---|---|---|
| eyebrow | `--font-size-eyebrow` | `var(--font-size-small)` (small uppercase labels: section labels, stat labels, ticker) |
| section-heading | `--font-size-section-heading` | `var(--font-size-h2)` |
| statement | `--font-size-statement` | `var(--font-size-h3)` |
| stat | `--font-size-stat` | `var(--font-size-h1)` (big numbers) |
| project-title | `--font-size-project-title` | `var(--font-size-h3)` (project name in a project row) |

\* Base value was hidden in the Webflow screenshot; inferred. **Verify.**

Notes on the changes:
- **hero** and **page-title** were pure `vw` values per breakpoint. They are now fluid `clamp()` values, so they grow with user font settings. **page-title** is one value with no breakpoint overrides; **hero** has its own Tablet and Mobile landscape overrides (see below).
  - **page-title** is fitted to hit the original sizes at 375 / 480 / 768 / 992 / 1440px.
  - **hero** was changed by the owner for the home hero grid (Hartwell / & / Kessler): `clamp(2.75rem, 11vw - 1.3rem, 10.5rem)`, i.e. 44px (min) up to ~590px, ~5.5rem (88px) just above the tablet breakpoint (992px), ~138px at 1440px, 168px (max) from ~1720px up. Tablet (768–991px) is 2.5rem larger (`11vw + 1.2rem`: ~104px at 768px, ~128px at 991px); phones (≤ 767px) use `11vw - 0.5rem`: ~76px at 767px, 44px (min) below ~473px. The size steps at 991 → 992 and 768 → 767.
- **footer-wordmark** is sized so "Hartwell & Kessler" fills the footer's content width. It uses container units (`100cqw` = the width of the nearest element with `container-type: inline-size`, the footer's `.footer_padding`), so the scrollbar and the `--container-large` cap are already accounted for (`100vw` includes the scrollbar and overflowed by ~15px on Windows). The name is split into letter boxes for its reveal (no kerning) and is then 8.053em wide in Bricolage medium with `--letter-spacing-tighter` (measured), so the ratio is just under 1 ÷ 8.053 ≈ 0.1242: 0.1238 (fills ~99.7%, ~1px spare on phones), the same at every breakpoint. **If the studio name, the wordmark's weight or its letter spacing changes, re-measure and update the ratio.**

### Text styles (global classes, `src/styles/client-first.css`)
Every text element uses one of these (owner, 7 Dec). Sizes in px at 1440 / 991 / 767 / 375.

| Style | Class | Sizes | Weight | Line height | Used for |
|---|---|---|---|---|---|
| Section heading | `heading-style-section` | 64 / 52 / 44 / 36 | extra-bold | tight, tightest tracking | The big statement heading of a section, footer CTA |
| Statement | `heading-style-statement` | 48 / 40 / 34 / 30 | extra-bold | tight, tightest tracking | Home studio statement, project row titles |
| Heading L | `heading-style-h3` | 48 / 40 / 34 / 30 | medium | tight | Partner and service names, article subheadings, 404 heading |
| Intro heading | `heading-style-h4` + `text-weight-bold` | 36 / 32 / 28 / 24 | bold | tight | The [01] intro headings (Studio, Services, Work, Contact, Journal) |
| Heading M | `heading-style-h5` | 28 / 26 / 24 / 22 | medium | tight | Every card title (projects, journal, process, approach stages), project description subheadings |
| Heading S | `heading-style-h6` | 22 / 22 / 20 / 20 | medium | snug | Principles, FAQ questions, team names; testimonial quote (+ `text-weight-normal`) |
| Lead | `text-size-large` | 20 / 20 / 18 / 18 | regular | normal | One intro paragraph per section, page subheadings, footer CTA text + email |
| Normal | `text-size-regular` (also the body default) | 18 / 18 / 16 / 16 | regular | normal | All other text: descriptions, article body, bios, fact values, form fields, footer |
| Small | `text-size-small` | 16 / 16 / 14 / 14 | regular | normal | Captions, roles |
| Label | `text-style-eyebrow` | 16 / 16 / 14 / 14 | regular, uppercase | normal, wide tracking | Every small all-caps label |

`heading-style-*` are medium by default; a different weight is a `text-weight-*` combo. Unused for now but kept in the scale: `heading-style-display`, `-h1`, `-h2`, `text-size-caption`.

### Optical
| Variable | CSS | Value |
|---|---|---|
| glyph-overhang | `--glyph-overhang` | 0.06em (optical offset to align large type with the grid edge) |

---

## 4. Layout collection (responsive)

### Spacing
| Variable | CSS | Base | Tablet | Mobile landscape | Mobile portrait |
|---|---|---|---|---|---|
| tiny | `--spacing-tiny` | 0.25rem | — | — | — |
| xxsmall | `--spacing-xxsmall` | 0.5rem | — | — | — |
| xsmall | `--spacing-xsmall` | 0.75rem | — | — | — |
| small | `--spacing-small` | 1rem | — | — | — |
| medium | `--spacing-medium` | 1.5rem | — | — | — |
| large | `--spacing-large` | 2.5rem | — | — | — |
| xlarge | `--spacing-xlarge` | 4rem | — | — | — |
| xxlarge | `--spacing-xxlarge` | 6rem | 5rem | 4rem | 3.5rem |

### Padding
| Variable | CSS | Base | Tablet | Mobile landscape | Mobile portrait |
|---|---|---|---|---|---|
| global | `--padding-global` | 2.5rem | 2rem | 1.5rem | 1.25rem |
| section-large | `--padding-section-large` | 12rem | 9rem | 7rem | 6rem |
| hero-top | `--padding-hero-top` | 6rem | 5rem | 6rem | 5.5rem |

`global` = left/right page padding (Client-First `padding-global`). `section-large` = top/bottom section padding. `hero-top` = top padding of the home hero (space above "Hartwell"; phones get more than `--spacing-xxlarge`); it is also the navbar's hide/show scroll distance on every page.

---

## 5. Sizes collection (responsive)

| Group › Variable | CSS | Base | Tablet | Mobile landscape | Mobile portrait |
|---|---|---|---|---|---|
| Container › large | `--container-large` | 100rem | — | — | — |
| Max width › text | `--max-width-text` | 42rem | — | — | — |
| Max width › medium | `--max-width-medium` | 35rem | — | — | — |
| Max width › text-narrow | `--max-width-text-narrow` | 28rem | — | — | — |
| Size › illustration | `--size-illustration` | 13.75rem | 12rem | 11rem | 10rem |

- `container-large` = max width of the page content area.
- `max-width-text` / `text-narrow` = how wide a text block may get (keeps line length readable: ~42rem ≈ 70 characters at body size).
- `size-illustration` was "Principle Art" in the template (a section-specific name); renamed so it can be reused by any illustration block.

---

## 6. Interaction state (not design tokens)

Runtime values changed by scroll/JS animations. Don't use them for styling decisions.

| Variable | CSS | Default | Type |
|---|---|---|---|
| draw-progress | `--draw-progress` | 1 | number, 0–1 |
| ink-fill | `--ink-fill` | 0% | percentage |

---

## 7. Migration from the template's names

| Template name | New CSS variable |
|---|---|
| Stone 100 … Ink 900, White | `--color-stone-100` … `--color-ink-900`, `--color-white` |
| Font Family › Primary / Outline | `--font-family-primary` / `--font-family-outline` (Outline font dropped; use `.text-style-outline`) |
| Font Weight › Thin (100) / Black (900) | **removed** (not in the font) |
| Type Size › Display … Caption | `--font-size-display` … `--font-size-caption` |
| Type Size › Glyph Overhang | `--glyph-overhang` |
| Semantic › Text | `--text-primary` |
| Semantic › Text Muted | `--text-muted` |
| Semantic › Text On Accent | `--text-on-accent` |
| Semantic › Background | `--background-primary` |
| Semantic › Text Inverse / Background Inverse | **removed**; use class `theme-inverse` on the section |
| Semantic › Border | `--border-primary` |
| Semantic › Accent / Accent Hover / Accent Subtle | `--accent-primary` / `--accent-hover` / `--accent-subtle` |
| Spacing › Triple Extra Small … Double Extra Large | `--spacing-tiny` … `--spacing-xxlarge` |
| Spacing › Page Gutter | `--padding-global` |
| Spacing › Section | `--padding-section-large` |
| Container › Site Max | `--container-large` |
| Container › Text Max / Text Narrow | `--max-width-text` / `--max-width-text-narrow` |
| Container › Principle Art | `--size-illustration` |
| Border › Hairline | `--border-width-hairline` |
| Radius › None | `--radius-none` |
| Motion › Draw Progress / Ink Fill | `--draw-progress` / `--ink-fill` |

---

## 8. Implementation: `tokens.css`

```css
/* ========== Base (primitives) ========== */
:root {
  /* Color */
  --color-white: #ffffff;
  --color-stone-100: #edebe6;
  --color-stone-300: #d6d3cc;
  --color-concrete-400: #9c988f;
  --color-concrete-600: #67645e;
  --color-blue-100: #dfe4f6;
  --color-blue-300: #8fa2e6;
  --color-blue-500: #4863c3;
  --color-blue-700: #273c8b;
  --color-ink-700: #33322f;
  --color-ink-900: #141414;

  /* Font family */
  --font-family-primary: "Bricolage Grotesque Variable", "Bricolage Grotesque", system-ui, sans-serif;
  --font-family-outline: var(--font-family-primary);

  /* Font weight (font supports 200–800) */
  --font-weight-extra-light: 200;
  --font-weight-light: 300;
  --font-weight-regular: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
  --font-weight-extra-bold: 800;

  /* Line height */
  --line-height-solid: 0.95;
  --line-height-tight: 1.1;
  --line-height-snug: 1.3;
  --line-height-normal: 1.5;
  --line-height-relaxed: 1.7;

  /* Letter spacing */
  --letter-spacing-tightest: -0.06em;
  --letter-spacing-tighter: -0.04em;
  --letter-spacing-tight: -0.02em;
  --letter-spacing-normal: 0em;
  --letter-spacing-wide: 0.08em;

  /* Border width / Radius */
  --border-width-hairline: 1px;
  --border-width-thick: 2px;
  --radius-none: 0px;

  /* Shadow (ink-900 at 8%) */
  --shadow-small: 0 0.25rem 1.5rem rgba(20, 20, 20, 0.08);

  /* Motion */
  --duration-fast: 150ms;
  --ease-standard: ease-out;
  --duration-medium: 300ms;
  --ease-out-strong: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in-standard: cubic-bezier(0.32, 0, 0.67, 0);
}

/* ========== Theme (semantic colors) — Base mode ========== */
:root {
  --text-primary: var(--color-ink-900);
  --text-muted: var(--color-concrete-600);
  --text-on-accent: var(--color-white);
  --background-primary: var(--color-stone-100);
  --background-hover: var(--color-stone-300);
  --border-primary: var(--color-stone-300);
  --accent-primary: var(--color-blue-500);
  --accent-hover: var(--color-blue-700);
  --accent-subtle: var(--color-blue-100);
}

/* Theme — Inverse mode: <section class="theme-inverse"> */
.theme-inverse {
  --text-primary: var(--color-stone-100);
  --text-muted: var(--color-concrete-400);
  --text-on-accent: var(--color-ink-900);
  --background-primary: var(--color-ink-900);
  --background-hover: var(--color-ink-700);
  --border-primary: var(--color-ink-700);
  --accent-primary: var(--color-blue-300);
  --accent-hover: var(--color-white);
  --accent-subtle: var(--color-blue-700);
  background-color: var(--background-primary);
  color: var(--text-primary);
}

/* ========== Typography / Layout / Sizes — Base breakpoint ========== */
:root {
  /* Layout › Spacing */
  --spacing-tiny: 0.25rem;
  --spacing-xxsmall: 0.5rem;
  --spacing-xsmall: 0.75rem;
  --spacing-small: 1rem;
  --spacing-medium: 1.5rem;
  --spacing-large: 2.5rem;
  --spacing-xlarge: 4rem;
  --spacing-xxlarge: 6rem;

  /* Layout › Padding */
  --padding-global: 2.5rem;
  --padding-section-large: 12rem;
  --padding-hero-top: 6rem; /* home hero top padding + navbar scroll distance */

  /* Sizes */
  --container-large: 100rem;
  --max-width-text: 42rem;
  --max-width-medium: 35rem;
  --max-width-text-narrow: 28rem;
  --size-illustration: 13.75rem;

  /* Typography › Font size */
  --font-size-display: 9rem;
  --font-size-hero: clamp(2.75rem, 11vw - 1.3rem, 10.5rem);
  --font-size-page-title: clamp(3.5rem, 11.25vw + 1.125rem, 16rem);
  --footer-wordmark-ratio: 0.1238; /* just under 1 ÷ the name's width in em (8.053, measured, no kerning) */
  --font-size-footer-wordmark: calc(var(--footer-wordmark-ratio) * 100cqw);
  --font-size-h1: 5.5rem;
  --font-size-h2: 4rem;
  --font-size-h3: 3rem;
  --font-size-h4: 2.25rem;
  --font-size-h5: 1.75rem;
  --font-size-h6: 1.375rem;
  --font-size-body-large: 1.25rem;
  --font-size-body: 1.125rem;
  --font-size-small: 1rem;
  --font-size-caption: 0.875rem;              /* verify */
  --font-size-error-code: clamp(6rem, 26vw, 26rem); /* verify */

  /* Typography › Roles (aliases of the scale above; follow its breakpoint values) */
  --font-size-eyebrow: var(--font-size-small);
  --font-size-section-heading: var(--font-size-h2);
  --font-size-statement: var(--font-size-h3);
  --font-size-stat: var(--font-size-h1);
  --font-size-project-title: var(--font-size-h3);

  /* Typography › Optical */
  --glyph-overhang: 0.06em;

  /* Interaction state (runtime, set by JS/scroll) */
  --draw-progress: 1;
  --ink-fill: 0%;
}

/* ========== Tablet ========== */
@media (max-width: 991px) {
  :root {
    --font-size-hero: clamp(2.75rem, 11vw + 1.2rem, 10.5rem); /* 2.5rem larger than base */
    --font-size-display: 7rem;
    --font-size-h1: 4.25rem;
    --font-size-h2: 3.25rem;
    --font-size-h3: 2.5rem;
    --font-size-h4: 2rem;
    --font-size-h5: 1.625rem;
    --spacing-xxlarge: 5rem;
    --padding-global: 2rem;
    --padding-section-large: 9rem;
    --padding-hero-top: 5rem;
    --size-illustration: 12rem;
  }
}

/* ========== Mobile landscape ========== */
@media (max-width: 767px) {
  :root {
    --font-size-hero: clamp(2.75rem, 11vw - 0.5rem, 10.5rem); /* phones */
    --font-size-display: 5rem;
    --font-size-h1: 3.25rem;
    --font-size-h2: 2.75rem;
    --font-size-h3: 2.125rem;
    --font-size-h4: 1.75rem;
    --font-size-h5: 1.5rem;
    --font-size-h6: 1.25rem;
    --font-size-body-large: 1.125rem; /* body text one step down on phones */
    --font-size-body: 1rem;
    --font-size-small: 0.875rem;
    --font-size-caption: 0.8125rem;
    --spacing-xxlarge: 4rem;
    --padding-global: 1.5rem;
    --padding-section-large: 7rem;
    --padding-hero-top: 6rem;
    --size-illustration: 11rem;
  }
}

/* ========== Mobile portrait ========== */
@media (max-width: 479px) {
  :root {
    --font-size-display: 3.75rem;
    --font-size-h1: 2.75rem;
    --font-size-h2: 2.25rem;
    --font-size-h3: 1.875rem;
    --font-size-h4: 1.5rem;
    --font-size-h5: 1.375rem;
    --spacing-xxlarge: 3.5rem;
    --padding-global: 1.25rem;
    --padding-section-large: 6rem;
    --padding-hero-top: 5.5rem;
    --size-illustration: 10rem;
  }
}
```
