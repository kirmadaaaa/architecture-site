# Design Tokens

Source of truth for all styling on this site. Built on Webflow variable conventions.

## Rules for Claude

- Never hard-code a color, font size, spacing, radius or border value. Always use a token from this file via its CSS custom property (`var(--...)`).
- Components use **semantic** color tokens (`--color-text`, `--color-accent`, ...), never the raw palette (`--blue-500`). The palette exists only to feed the semantic layer.
- Responsive values change through the breakpoint overrides below, not through one-off media queries in components.
- If a design needs a value that isn't here, stop and ask before inventing a new token.
- Radius is 0 everywhere (sharp corners). Borders are a 1px hairline.

## Breakpoints (Webflow modes)

| Mode | Applies at |
|---|---|
| Base (desktop) | 992px and up |
| Tablet | max-width: 991px |
| Mobile landscape | max-width: 767px |
| Mobile portrait | max-width: 479px |

Overrides cascade downward: a mode that doesn't change a value inherits it from the mode above.

---

## 1. Typography

### Font family
| Token | Value |
|---|---|
| Primary | `"Bricolage Grotesque"` |
| Outline | `"Bricolage Grotesque Outline"` |

### Font weight
| Token | Value |
|---|---|
| Thin | 100 |
| Extra Light | 200 |
| Light | 300 |
| Regular | 400 |
| Medium | 500 |
| Semibold | 600 |
| Bold | 700 |
| Extra Bold | 800 |
| Black | 900 |

### Type size (responsive)
| Token | Base | Tablet | Mobile landscape | Mobile portrait |
|---|---|---|---|---|
| Display | 9rem | 7rem | 5rem | 3.75rem |
| Hero | 10vw | 17vw | 13vw | 12.5vw |
| Page Title | 12.5vw | 14vw | 15vw | 16vw |
| Footer Wordmark | calc(14.2vw - 0.72rem) | calc(14.2vw - 0.58rem) | calc(14.2vw - 0.44rem) | calc(13vw - 0.36rem) |
| H1 | 5.5rem | 4.25rem | 3.25rem | 2.75rem |
| H2 | 4rem | 3.25rem | 2.75rem | 2.25rem |
| H3 | 3rem | 2.5rem | 2.125rem | 1.875rem |
| H4 | 2.25rem | 2rem | 1.75rem | 1.5rem |
| H5 | 1.75rem | 1.625rem | 1.5rem | 1.375rem |
| H6 | 1.375rem | 1.375rem | 1.25rem | 1.25rem |
| Body Large | 1.25rem | — | — | — |
| Body | 1.125rem | — | — | — |
| Small | 1rem | — | — | — |
| Caption | 0.875rem* | — | — | — |
| Error Code | 26vw* | — | — | — |
| Glyph Overhang | 0.06em | — | — | — |

"—" = inherits Base.
\* Base value was hidden behind a tooltip in the screenshot; inferred from the inherited values. **Verify in Webflow.**

### Line height
| Token | Value |
|---|---|
| Solid | 0.95 |
| Tight | 1.1 |
| Snug | 1.3 |
| Normal | 1.5 |
| Relaxed | 1.7 |

### Letter spacing
| Token | Value |
|---|---|
| Tighter | -0.04em |
| Tight | -0.02em |
| Normal | 0em |
| Wide | 0.08em |

---

## 2. Color

### Palette (primitives — do not use directly in components)
| Token | Hex |
|---|---|
| White | #ffffff |
| Stone 100 | #edebe6 |
| Stone 300 | #d6d3cc |
| Concrete 400 | #9c988f |
| Concrete 600 | #67645e |
| Blue 100 | #dfe4f6 |
| Blue 300 | #8fa2e6 |
| Blue 500 | #4863c3 |
| Blue 700 | #273c8b |
| Ink 700 | #33322f |
| Ink 900 | #141414 |

### Semantic (use these in components)
| Token | Base mode | Inverse mode |
|---|---|---|
| Text | Ink 900 | Stone 100 |
| Text Muted | Concrete 600 | Concrete 400 |
| Text Inverse | Stone 100 | Ink 900 |
| Text On Accent | White | Ink 900 |
| Background | Stone 100 | Ink 900 |
| Background Inverse | Ink 900 | Stone 100 |
| Border | Stone 300 | Ink 700 |
| Accent | Blue 500 | Blue 300 |
| Accent Hover | Blue 700 | White |
| Accent Subtle | Blue 100 | Blue 700 |

Inverse mode is applied per section (dark sections), not as a site-wide dark mode.

---

## 3. Spacing (responsive)
| Token | Base | Tablet | Mobile landscape | Mobile portrait |
|---|---|---|---|---|
| Triple Extra Small | 0.25rem | — | — | — |
| Double Extra Small | 0.5rem | — | — | — |
| Extra Small | 0.75rem | — | — | — |
| Small | 1rem | — | — | — |
| Medium | 1.5rem | — | — | — |
| Large | 2.5rem | — | — | — |
| Extra Large | 4rem | — | — | — |
| Double Extra Large | 6rem | 5rem | 4rem | 3.5rem |
| Section | 12rem | 9rem | 7rem | 6rem |
| Page Gutter | 2.5rem | 2rem | 1.5rem | 1.25rem |

## 4. Container (responsive)
| Token | Base | Tablet | Mobile landscape | Mobile portrait |
|---|---|---|---|---|
| Site Max | 100rem | — | — | — |
| Text Max | 42rem | — | — | — |
| Text Narrow | 28rem | — | — | — |
| Principle Art | 13.75rem | 12rem | 11rem | 10rem |

## 5. Border, Radius, Motion
| Group | Token | Value |
|---|---|---|
| Border | Hairline | 1px |
| Radius | None | 0px |
| Motion | Draw Progress | 1 (number, 0–1; animated via JS/scroll) |
| Motion | Ink Fill | 0% (percentage; animated via JS/scroll) |

---

## 6. Implementation — `tokens.css`

```css
:root {
  /* Font family */
  --font-primary: "Bricolage Grotesque", system-ui, sans-serif;
  --font-outline: "Bricolage Grotesque Outline", "Bricolage Grotesque", sans-serif;

  /* Font weight */
  --fw-thin: 100;
  --fw-extra-light: 200;
  --fw-light: 300;
  --fw-regular: 400;
  --fw-medium: 500;
  --fw-semibold: 600;
  --fw-bold: 700;
  --fw-extra-bold: 800;
  --fw-black: 900;

  /* Type size — Base */
  --fs-display: 9rem;
  --fs-hero: 10vw;
  --fs-page-title: 12.5vw;
  --fs-footer-wordmark: calc(14.2vw - 0.72rem);
  --fs-h1: 5.5rem;
  --fs-h2: 4rem;
  --fs-h3: 3rem;
  --fs-h4: 2.25rem;
  --fs-h5: 1.75rem;
  --fs-h6: 1.375rem;
  --fs-body-large: 1.25rem;
  --fs-body: 1.125rem;
  --fs-small: 1rem;
  --fs-caption: 0.875rem; /* verify */
  --fs-error-code: 26vw;  /* verify */
  --glyph-overhang: 0.06em;

  /* Line height */
  --lh-solid: 0.95;
  --lh-tight: 1.1;
  --lh-snug: 1.3;
  --lh-normal: 1.5;
  --lh-relaxed: 1.7;

  /* Letter spacing */
  --ls-tighter: -0.04em;
  --ls-tight: -0.02em;
  --ls-normal: 0em;
  --ls-wide: 0.08em;

  /* Palette */
  --white: #ffffff;
  --stone-100: #edebe6;
  --stone-300: #d6d3cc;
  --concrete-400: #9c988f;
  --concrete-600: #67645e;
  --blue-100: #dfe4f6;
  --blue-300: #8fa2e6;
  --blue-500: #4863c3;
  --blue-700: #273c8b;
  --ink-700: #33322f;
  --ink-900: #141414;

  /* Semantic — Base mode */
  --color-text: var(--ink-900);
  --color-text-muted: var(--concrete-600);
  --color-text-inverse: var(--stone-100);
  --color-text-on-accent: var(--white);
  --color-background: var(--stone-100);
  --color-background-inverse: var(--ink-900);
  --color-border: var(--stone-300);
  --color-accent: var(--blue-500);
  --color-accent-hover: var(--blue-700);
  --color-accent-subtle: var(--blue-100);

  /* Spacing — Base */
  --space-3xs: 0.25rem;
  --space-2xs: 0.5rem;
  --space-xs: 0.75rem;
  --space-s: 1rem;
  --space-m: 1.5rem;
  --space-l: 2.5rem;
  --space-xl: 4rem;
  --space-2xl: 6rem;
  --space-section: 12rem;
  --page-gutter: 2.5rem;

  /* Container — Base */
  --container-site-max: 100rem;
  --container-text-max: 42rem;
  --container-text-narrow: 28rem;
  --principle-art: 13.75rem;

  /* Border / Radius */
  --border-hairline: 1px;
  --radius-none: 0px;

  /* Motion (driven by JS / scroll) */
  --draw-progress: 1;
  --ink-fill: 0%;
}

/* Inverse mode — apply to a section: <section data-mode="inverse"> */
[data-mode="inverse"] {
  --color-text: var(--stone-100);
  --color-text-muted: var(--concrete-400);
  --color-text-inverse: var(--ink-900);
  --color-text-on-accent: var(--ink-900);
  --color-background: var(--ink-900);
  --color-background-inverse: var(--stone-100);
  --color-border: var(--ink-700);
  --color-accent: var(--blue-300);
  --color-accent-hover: var(--white);
  --color-accent-subtle: var(--blue-700);
  background-color: var(--color-background);
  color: var(--color-text);
}

/* Tablet */
@media (max-width: 991px) {
  :root {
    --fs-display: 7rem;
    --fs-hero: 17vw;
    --fs-page-title: 14vw;
    --fs-footer-wordmark: calc(14.2vw - 0.58rem);
    --fs-h1: 4.25rem;
    --fs-h2: 3.25rem;
    --fs-h3: 2.5rem;
    --fs-h4: 2rem;
    --fs-h5: 1.625rem;
    --space-2xl: 5rem;
    --space-section: 9rem;
    --page-gutter: 2rem;
    --principle-art: 12rem;
  }
}

/* Mobile landscape */
@media (max-width: 767px) {
  :root {
    --fs-display: 5rem;
    --fs-hero: 13vw;
    --fs-page-title: 15vw;
    --fs-footer-wordmark: calc(14.2vw - 0.44rem);
    --fs-h1: 3.25rem;
    --fs-h2: 2.75rem;
    --fs-h3: 2.125rem;
    --fs-h4: 1.75rem;
    --fs-h5: 1.5rem;
    --fs-h6: 1.25rem;
    --space-2xl: 4rem;
    --space-section: 7rem;
    --page-gutter: 1.5rem;
    --principle-art: 11rem;
  }
}

/* Mobile portrait */
@media (max-width: 479px) {
  :root {
    --fs-display: 3.75rem;
    --fs-hero: 12.5vw;
    --fs-page-title: 16vw;
    --fs-footer-wordmark: calc(13vw - 0.36rem);
    --fs-h1: 2.75rem;
    --fs-h2: 2.25rem;
    --fs-h3: 1.875rem;
    --fs-h4: 1.5rem;
    --fs-h5: 1.375rem;
    --space-2xl: 3.5rem;
    --space-section: 6rem;
    --page-gutter: 1.25rem;
    --principle-art: 10rem;
  }
}
```
