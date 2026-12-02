// GSAP + plugins, registered once for the whole site.
// Interactions import from here (never from "gsap" directly), so each plugin is registered
// a single time however many sections use it:
//   import { gsap, ScrollTrigger, cssEase } from "../lib/gsap";
// Respect reduced motion with gsap.matchMedia() and "(prefers-reduced-motion: no-preference)".
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(ScrollTrigger, CustomEase);

// A motion token (e.g. "--ease-out-strong") as a GSAP ease. GSAP doesn't read CSS
// cubic-bezier() strings, so the token's four numbers become a CustomEase.
// Non-bezier values (e.g. "ease-out") fall back to the given GSAP ease.
export const cssEase = (token: string, fallback = "power2.out") => {
  const value = getComputedStyle(document.documentElement).getPropertyValue(token);
  const numbers = value.match(/cubic-bezier\(([^)]+)\)/)?.[1];
  return numbers ? CustomEase.create(token.replace(/^--/, ""), numbers.replace(/\s+/g, "")) : fallback;
};

export { gsap, ScrollTrigger };
