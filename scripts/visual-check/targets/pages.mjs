// PAGES: every static page, one item of each CMS template, and a missing URL (404).
// Per width × scale: no horizontal overflow, no JavaScript errors, a screenshot of the
// first screen.
import { readFileSync } from "node:fs";

const firstSlug = (collection) =>
  JSON.parse(readFileSync(new URL(`../../../cms/${collection}.json`, import.meta.url), "utf8"))[0].slug;

export function pageList() {
  return [
    "/",
    "/projects",
    `/projects/${firstSlug("projects")}`,
    `/categories/${firstSlug("categories")}`,
    "/journal",
    `/journal/${firstSlug("journal")}`,
    "/studio",
    "/services",
    "/contact",
    "/changelog",
    "/licenses",
    "/privacy-policy",
    "/instructions",
    "/style-guide",
    "/this-page-does-not-exist", // 404 page
  ];
}

export const pageName = (path) => (path === "/" ? "home" : path.replace(/^\//, "").replaceAll("/", "__"));

// Runs every width × scale for one page. The page is loaded once; only the viewport changes.
export async function checkPage(ctx, path, combos) {
  const { browser: b } = ctx;
  const errors = [];
  b.on("Runtime.exceptionThrown", (p) => errors.push(p.exceptionDetails.exception?.description || p.exceptionDetails.text));

  let loaded = false;
  for (const { width, scale } of combos) {
    ctx.at(`page ${path}`, width, scale);
    await b.setViewport(width, scale);
    if (!loaded) {
      await b.navigate(ctx.base + path);
      loaded = true;
    } else {
      await new Promise((r) => setTimeout(r, 250)); // let layout settle after the resize
    }
    const where = { target: `page ${path}`, width, scale };
    const m = await b.evaluate(`({
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      height: document.documentElement.scrollHeight
    })`);
    ctx.check(where, "no horizontal scroll", m.overflow <= 0, `page is ${m.overflow}px wider than the screen`);
    ctx.check(where, "no JavaScript errors", errors.length === 0, errors.join(" | "));
    await ctx.save(`pages/${pageName(path)}/${width}@${scale}x.jpg`, () => b.screenshot({ format: "jpeg", quality: 80 }));
  }
}
