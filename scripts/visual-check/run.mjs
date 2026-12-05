// VISUAL CHECK — runs pages and components across the width × scale matrix
// (see CLAUDE.md › Testing) in a headless Edge/Chrome.
//
//   npm run check:visual                          everything, full matrix
//   npm run check:visual -- --page projects       one page (repeat or comma-separate for more)
//   npm run check:visual -- --component mobile-menu
//   npm run check:visual -- --quick               only scales 1, 1.5, 2 (where the matrix has them)
//   npm run check:visual -- --widths 375,991      only these widths (their matrix scales)
//   npm run check:visual -- --scales 1,2          only these scales (where the matrix has them)
//   npm run check:visual -- --no-screenshots      checks only
//   npm run check:visual -- --list                show page and component names
//
// Needs the dev server running (npm run dev). Screenshots and report.json go to
// screenshots/visual-check/ (ignored by git; emptied at the start of every run, so it holds
// only the latest run). Exit code 1 if any check fails.
// Dev-only: nothing here is imported by the site, and it uses no npm packages.
import { parseArgs } from "node:util";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { launchBrowser } from "./lib/browser.mjs";
import { pageList, checkPage } from "./targets/pages.mjs";
import { checkNavbar } from "./targets/navbar.mjs";
import { checkMobileMenu } from "./targets/mobile-menu.mjs";

// The test matrix: width → device scale factors (owner-approved; see CLAUDE.md › Testing).
// Don't add widths or scales without asking the owner. No real device is 1920 @ 3.
const MATRIX = {
  375: [1, 2, 3], // iPhone / Android phones (portrait)
  479: [1, 2, 3], // larger phones (portrait)
  767: [1, 2], // phones in landscape, small tablets
  991: [1, 1.25, 1.5, 2], // tablets (iPad), small laptops
  1280: [1, 1.25, 1.5, 2], // laptops (Windows with display scaling, MacBook)
  1440: [1, 1.25, 1.5, 2], // larger laptops, desktop monitors
  1920: [1, 1.25, 1.5, 2], // Full HD and 4K desktop monitors (4K = 1920 @ 2)
};
const QUICK_SCALES = [1, 1.5, 2];
const COMPONENTS = { navbar: checkNavbar, "mobile-menu": checkMobileMenu };

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const outRoot = join(root, "screenshots", "visual-check");

const { values: args } = parseArgs({
  options: {
    page: { type: "string", multiple: true },
    component: { type: "string", multiple: true },
    widths: { type: "string" },
    scales: { type: "string" },
    quick: { type: "boolean" },
    "no-screenshots": { type: "boolean" },
    list: { type: "boolean" },
    base: { type: "string", default: "http://localhost:4321" },
  },
});

const split = (list) => (list || []).flatMap((v) => v.split(",")).map((v) => v.trim()).filter(Boolean);
// Accepts "projects", "/projects" or "home". Git Bash rewrites "/projects" into
// "C:/Program Files/Git/projects"; that is undone here.
const toPath = (name) => {
  const unmangled = name.replace(/^[A-Za-z]:\/.*?\/Git(?=\/)/, "");
  if (unmangled === "home" || unmangled === "/") return "/";
  return "/" + unmangled.replace(/^\/+/, "");
};

const allPages = pageList();
if (args.list) {
  console.log("Pages:      " + allPages.map((p) => (p === "/" ? "home" : p.slice(1))).join(", "));
  console.log("Components: " + Object.keys(COMPONENTS).join(", "));
  process.exit(0);
}

const pages = args.page ? split(args.page).map(toPath) : args.component ? [] : allPages;
const components = args.component ? split(args.component) : args.page ? [] : Object.keys(COMPONENTS);
const unknown = components.filter((c) => !COMPONENTS[c]);
if (unknown.length) {
  console.error(`Unknown component: ${unknown.join(", ")}. Known: ${Object.keys(COMPONENTS).join(", ")}`);
  process.exit(2);
}
// Options only narrow the matrix down; they never add combinations outside it.
const widths = args.widths ? split([args.widths]).map(Number) : Object.keys(MATRIX).map(Number);
const outside = widths.filter((w) => !MATRIX[w]);
if (outside.length) {
  console.error(`Width ${outside.join(", ")} is not in the test matrix (${Object.keys(MATRIX).join(", ")}). Ask the owner before adding it.`);
  process.exit(2);
}
const scaleFilter = args.scales ? split([args.scales]).map(Number) : args.quick ? QUICK_SCALES : null;
const combos = widths.flatMap((width) =>
  MATRIX[width].filter((scale) => !scaleFilter || scaleFilter.includes(scale)).map((scale) => ({ width, scale })),
);
if (!combos.length) {
  console.error("No width × scale combination in the matrix matches those options.");
  process.exit(2);
}

try {
  await fetch(args.base);
} catch {
  console.error(`Can't reach ${args.base}. Start the dev server first: npm run dev`);
  process.exit(2);
}

const results = [];
const ctx = {
  base: args.base,
  current: null,
  // Targets call this at the start of each width × scale, so a crash can name the setting
  at(target, width, scale) {
    this.current = { target, width, scale };
  },
  check(where, name, ok, detail) {
    results.push({ ...where, check: name, ok: !!ok, ...(ok ? {} : { detail }) });
  },
  async save(relPath, capture) {
    if (args["no-screenshots"]) return;
    const file = join(outRoot, relPath);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, await capture());
  },
};
// Each run starts with an empty output folder, so it only ever holds the latest run's
// screenshots and report (it used to keep older runs and grew to over 1 GB).
rmSync(outRoot, { recursive: true, force: true });

console.log(`Visual check: ${pages.length} page(s), ${components.length} component(s), ${combos.length} width × scale combinations: ${combos.map((c) => `${c.width}@${c.scale}x`).join(" ")}`);
const started = Date.now();
ctx.browser = await launchBrowser();

// Ctrl+C: shut the browser down before exiting
process.on("SIGINT", async () => {
  console.log("\nStopped. Closing the browser…");
  await ctx.browser?.close();
  process.exit(130);
});

// One target at a time. If the browser crashes or hangs (usually out of memory at large
// width × scale), record a failure naming the setting, restart the browser, carry on.
async function runTarget(target, run) {
  process.stdout.write(`  ${target} … `);
  ctx.current = null;
  try {
    await run();
    console.log("done");
  } catch (error) {
    const where = ctx.current ?? { target, width: "-", scale: "-" };
    ctx.check(where, "check could run", false, `${error.message} — the rest of this target was skipped`);
    console.log(`STOPPED at ${where.width}@${where.scale}x: ${error.message}`);
    await ctx.browser.close();
    ctx.browser = await launchBrowser();
  }
}

try {
  for (const path of pages) {
    await runTarget(`page ${path}`, () => checkPage(ctx, path, combos));
  }
  for (const name of components) {
    await runTarget(name, () => COMPONENTS[name](ctx, combos));
  }
} finally {
  await ctx.browser.close();
}

mkdirSync(outRoot, { recursive: true });
writeFileSync(join(outRoot, "report.json"), JSON.stringify(results, null, 2));

const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed in ${Math.round((Date.now() - started) / 1000)}s.`);
if (failed.length) {
  // Group failures by target + check, listing the width@scale combos where each happens
  const groups = new Map();
  for (const f of failed) {
    const key = `${f.target} — ${f.check}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(f);
  }
  console.log("\nFAILED:");
  for (const [key, list] of groups) {
    console.log(`  ✗ ${key}`);
    console.log(`      at: ${list.map((f) => `${f.width}@${f.scale}x`).join(", ")}`);
    console.log(`      e.g. ${list[0].detail}`);
  }
}
console.log(`\nScreenshots + report: ${outRoot}`);
process.exit(failed.length ? 1 : 0);
