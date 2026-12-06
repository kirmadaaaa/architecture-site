// REVEAL ON SCROLL — items rise a little and fade in, one after another, as they come into view
// (once each). Items that arrive together (e.g. a row of two form fields) come in 80ms apart.
// Used by: Contact form fields and questions, Studio Recognition rows, Journal article rows.
// Transform + opacity only. Call it inside gsap.matchMedia("(prefers-reduced-motion:
// no-preference)") and return the cleanup it gives back, so reduced motion shows everything.
import { gsap, ScrollTrigger, cssEase } from "./gsap";

const DURATION = 400; // ms
const STAGGER = 80; // ms between items that arrive together
const START_AT = "90%"; // an item's top reaches 90% of the screen height

export function revealOnScroll(items: HTMLElement[]) {
  const root = document.documentElement;
  const remPx = parseFloat(getComputedStyle(root).fontSize) || 16;
  const rise = (parseFloat(getComputedStyle(root).getPropertyValue("--spacing-medium")) || 1.5) * remPx; // --spacing-medium
  gsap.set(items, { y: rise, opacity: 0 });
  ScrollTrigger.batch(items, {
    start: `top-=${rise} ${START_AT}`, // measured with the item already moved down by `rise`
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, { y: 0, opacity: 1, duration: DURATION / 1000, ease: cssEase("--ease-out-strong"), stagger: STAGGER / 1000 }),
  });
  return () => gsap.set(items, { clearProps: "all" });
}
