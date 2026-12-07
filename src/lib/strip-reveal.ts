// STRIP REVEAL — an image appears in 10 vertical strips that slide in from the right, the
// rightmost first. Used by: the home hero image (desktop intro, tablet/phone on scroll) and the
// project page's next-project banner.
// How: a layer of 10 columns is laid over the image box; each column holds a strip with the
// whole image, shifted so its slice lines up. Strips park just past their column's right edge and
// slide to 0. When all have landed, the caller shows the real image and the layer is removed.
// Overhang (same approach as the mobile menu): each column reaches OVERHANG left over its
// neighbour and paints above it, so sub-pixel seams between strips never show the page as a thin
// line; hidden strips park one overhang past the edge, not exactly on it, so no sliver bleeds
// through on scaled screens (125%, 150%…). The layer clips to the image box.
// The image box must be positioned (position: relative) and clip (overflow: hidden).
// Transform only.
import { gsap, cssEase } from "./gsap";

const COUNT = 10;
const DURATION = 400; // ms, one strip
const GAPS = [50, 50, 50, 50, 70, 70, 70, 90, 90]; // ms before each next strip → starts 0, 50 … 500, 590
const OVERHANG_REM = 0.5; // component-specific value
const STARTS = GAPS.reduce((starts, gap) => [...starts, starts[starts.length - 1] + gap], [0]);
export const STRIPS_DURATION = STARTS[STARTS.length - 1] + DURATION; // ms, all strips: 990

export type StripLayer = { layer: HTMLElement; strips: HTMLElement[]; overhang: number };

// Builds the layer over `box` at the image's current size (wait for it with await)
export async function buildStrips(box: HTMLElement, image: HTMLImageElement): Promise<StripLayer> {
  const W = image.offsetWidth;
  const H = image.offsetHeight;
  const overhang = OVERHANG_REM * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16); // px
  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  Object.assign(layer.style, { position: "absolute", inset: "0", overflow: "hidden", pointerEvents: "none" });
  const strips: HTMLElement[] = [];
  const slices: HTMLImageElement[] = [];
  for (let i = 0; i < COUNT; i++) {
    const column = document.createElement("div");
    // Its tenth of the image plus the overhang to the left
    Object.assign(column.style, {
      position: "absolute",
      top: "0",
      bottom: "0",
      overflow: "hidden",
      left: `calc(${(i * 100) / COUNT}% - ${overhang}px)`,
      width: `calc(${100 / COUNT}% + ${overhang}px)`,
    });
    const strip = document.createElement("div");
    Object.assign(strip.style, { position: "absolute", inset: "0", overflow: "hidden", transform: `translateX(calc(100% + ${overhang}px))` });
    const slice = document.createElement("img");
    slice.alt = "";
    slice.src = image.currentSrc || image.src;
    Object.assign(slice.style, {
      position: "absolute",
      top: "0",
      maxWidth: "none",
      objectFit: "cover",
      width: `${W}px`,
      height: `${H}px`,
      left: `${overhang - (i * W) / COUNT}px`,
    });
    strip.append(slice);
    column.append(strip);
    layer.append(column);
    strips.push(strip);
    slices.push(slice);
  }
  box.append(layer);
  await Promise.all(slices.map((slice) => slice.decode().catch(() => {}))); // same file: cached
  return { layer, strips, overhang };
}

// Adds the strip slides to a timeline at `at` (seconds); `onLanded` runs when all have landed
// (show the real image there), then the layer is removed.
export function addStripReveal(tl: gsap.core.Timeline, { layer, strips, overhang }: StripLayer, at: number, onLanded: () => void) {
  const easeOut = cssEase("--ease-out-strong");
  [...strips].reverse().forEach((strip, k) =>
    tl.fromTo(
      strip,
      { xPercent: 100, x: overhang }, // parked one overhang past the edge (matches the start style)
      { xPercent: 0, x: 0, duration: DURATION / 1000, ease: easeOut },
      at + STARTS[k] / 1000,
    ),
  );
  tl.call(
    () => {
      onLanded();
      layer.remove();
    },
    [],
    at + STRIPS_DURATION / 1000,
  );
}
