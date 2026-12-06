// ZOOM OUT ON SCROLL — a large image starts at 120% inside its box and zooms out to 100% as
// you scroll (follows it both ways). Smoothed: the zoom trails the scroll slightly and glides to
// a stop SMOOTHING seconds after you stop scrolling, instead of stopping dead.
// Transform (scale) only; the box must clip its image (overflow: hidden).
// From the moment the box enters the screen until its centre reaches the centre of the screen.
// clamp(): if the box is already on screen when the page loads (e.g. near the top), the zoom
// still starts at 120% at the top of the page instead of halfway through.
// Used by: home Selected work rows, Studio [01] photo, the featured (full-width) card on Work
// and the category pages.
// Call it inside gsap.matchMedia("(prefers-reduced-motion: no-preference)") or a gsap.context,
// so it's undone with reduced motion / when rebuilt.
import { gsap } from "./gsap";

const START_SCALE = 1.2; // every screen size
const SMOOTHING = 0.8; // seconds the zoom takes to catch up with the scroll (scrub)

export function zoomOutOnScroll(image: Element, box: Element) {
  return gsap.fromTo(
    image,
    { scale: START_SCALE },
    { scale: 1, ease: "none", scrollTrigger: { trigger: box, start: "clamp(top bottom)", end: "clamp(center center)", scrub: SMOOTHING } },
  );
}
