// PAGE INTRO — the page-load sequence of inner pages whose PageHeader has inkFill
// (Contact, Work, and later Studio, Services, Journal). One shared place for the title
// animation, so every page plays it the same way:
//   1. The title shows as a blue 1px outline for TITLE_OUTLINE_HOLD ms
//   2. The fill rises from the bottom (TITLE_FILL_DURATION ms, --ease-standard); the outline
//      fades out over the end of the fill
// A page can add its own steps after that (e.g. Contact's heading lines and detail rows):
//   runPageIntro((tl, at) => { tl.fromTo(..., at(350)); return [elements to reset at the end]; });
// A page whose title sits on a photo passes that photo as `waitFor`: the intro then starts once
// the photo is ready too (otherwise the light outline would play on the empty page).
// at(ms) = timeline position counted from the start of the fill.
// replayTitleFill(newTitle) plays the same outline → fill again without a page load, e.g. when
// a category page switches category in place.
// Runs only when InkTitle's inline script added html.is-page-intro (no reduced motion).
// Only transform and opacity are animated.
import { gsap, cssEase } from "./gsap";

// ---- Timing (ms) ----
const TITLE_OUTLINE_HOLD = 600; // blue outline alone, before the fill starts
const TITLE_FILL_DURATION = 1000; // --ease-standard (gentle ease-out: an even rise)
const TITLE_OUTLINE_FADE = 150; // outline fades out over the end of the fill
const MAX_WAIT = 3000; // font (or waitFor photo) taking longer than this: skip the intro, show everything

const s = (ms: number) => ms / 1000; // GSAP counts in seconds

declare global {
  interface Window {
    pageIntroFallback?: number;
  }
}

type AddSteps = (tl: gsap.core.Timeline, at: (ms: number) => number) => Element[] | void;

export async function runPageIntro(addSteps?: AddSteps, waitFor?: HTMLImageElement | null) {
  const root = document.documentElement;
  if (!root.classList.contains("is-page-intro")) return;

  const mask = document.querySelector<HTMLElement>(".ink-title_mask");
  const fill = document.querySelector<HTMLElement>(".ink-title_fill");
  const outline = document.querySelector<HTMLElement>(".ink-title_outline");
  let pageElements: Element[] = [];

  // Final state: clear everything the intro set, then drop the start-state class (same frame)
  const finish = () => {
    gsap.set([mask, fill, outline, ...pageElements].filter(Boolean), { clearProps: "all" });
    root.classList.remove("is-page-intro");
  };

  const inTime = await Promise.race([
    Promise.all([document.fonts.ready, waitFor?.decode().catch(() => {})]).then(() => true),
    new Promise<boolean>((r) => setTimeout(() => r(false), MAX_WAIT)),
  ]);
  clearTimeout(window.pageIntroFallback);
  if (!inTime || !mask || !fill || !outline) return finish();

  const tl = gsap.timeline({ onComplete: finish });
  const at = (ms: number) => s(TITLE_OUTLINE_HOLD + ms);
  // The mask slides up while its text slides down by the same amount: the fill rises in place.
  // y: 0 = ignore the CSS start transform (html.is-page-intro), use yPercent only. The
  // outline's thin rim around the fill fades out as the fill completes.
  addTitleFill(tl, mask, fill, outline);

  pageElements = addSteps?.(tl, at) || [];
}

// Adds the outline hold + fill to a timeline (shared by runPageIntro and replayTitleFill)
function addTitleFill(tl: gsap.core.Timeline, mask: HTMLElement, fill: HTMLElement, outline: HTMLElement) {
  const fillEase = cssEase("--ease-standard"); // CSS "ease-out" → GSAP power2.out
  const at = (ms: number) => s(TITLE_OUTLINE_HOLD + ms);
  tl.fromTo(mask, { y: 0, yPercent: 100 }, { yPercent: 0, duration: s(TITLE_FILL_DURATION), ease: fillEase }, at(0))
    .fromTo(fill, { y: 0, yPercent: -100 }, { yPercent: 0, duration: s(TITLE_FILL_DURATION), ease: fillEase }, at(0))
    .fromTo(outline, { opacity: 1 }, { opacity: 0, duration: s(TITLE_OUTLINE_FADE), ease: "none" }, at(TITLE_FILL_DURATION - TITLE_OUTLINE_FADE));
}

// ---- Replay without a page load ----
// Sets the title's text (outline + filled copy), shows the blue outline and plays the fill
// again. A new call while one is playing restarts it. Reduced motion: the text just changes.
let replay: gsap.core.Timeline | null = null;
export function replayTitleFill(text?: string) {
  const heading = document.querySelector<HTMLElement>(".ink-title_heading.is-ink-fill");
  if (!heading) return;
  const mask = heading.querySelector<HTMLElement>(".ink-title_mask")!;
  const fill = heading.querySelector<HTMLElement>(".ink-title_fill")!;
  const outline = heading.querySelector<HTMLElement>(".ink-title_outline")!;
  if (text !== undefined) {
    outline.textContent = text;
    fill.textContent = text;
  }
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  replay?.kill();
  const done = () => {
    gsap.set([mask, fill, outline], { clearProps: "all" });
    heading.classList.remove("is-filling");
  };
  heading.classList.add("is-filling");
  replay = gsap.timeline({ onComplete: done });
  addTitleFill(replay, mask, fill, outline);
}
