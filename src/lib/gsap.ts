// GSAP + ScrollTrigger, registered once for the whole site.
// Scroll-driven interactions import from here (never from "gsap" directly), so the plugin
// is registered a single time however many sections use it:
//   import { gsap, ScrollTrigger } from "../lib/gsap";
// Respect reduced motion with gsap.matchMedia() and "(prefers-reduced-motion: no-preference)".
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };
