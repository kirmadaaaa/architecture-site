// CMS HELPERS — the sort orders and display formats from cms/CMS-RULES.md.
// Pages call these instead of reading collections directly, so every page
// lists items in the same order. Think of these as the Sort and Filter
// settings on a Webflow Collection List.

import { getCollection, getEntry, type CollectionEntry } from "astro:content";
// Only used to read the order items are listed in (Astro's store sorts by slug)
import categoriesJson from "../../cms/categories.json";

export type Project = CollectionEntry<"projects">;
export type JournalEntry = CollectionEntry<"journal">;
export type Category = CollectionEntry<"categories">;

/** Categories, in the order they are listed in categories.json */
export async function getCategories(): Promise<Category[]> {
  const listed = categoriesJson.map((c) => c.slug);
  const items = await getCollection("categories");
  return items.sort((a, b) => listed.indexOf(a.id) - listed.indexOf(b.id));
}

/** Category slug → name, for showing a project's category on cards */
export async function getCategoryNames(): Promise<Map<string, string>> {
  const categories = await getCategories();
  return new Map(categories.map((c) => [c.id, c.data.name]));
}

/** Projects sorted by `order` ascending (1 first). Optional filter. */
export async function getProjects(filter?: (p: Project) => boolean): Promise<Project[]> {
  const items = await getCollection("projects", filter);
  return items.sort((a, b) => (a.data.order ?? Infinity) - (b.data.order ?? Infinity));
}

/** Projects with featured: true (shown on the home page) */
export async function getFeaturedProjects(): Promise<Project[]> {
  return getProjects((p) => p.data.featured);
}

/** Projects in one category (Reference field filter) */
export async function getProjectsInCategory(categoryId: string): Promise<Project[]> {
  return getProjects((p) => p.data.category?.id === categoryId);
}

/** Journal entries sorted by `date` descending (newest first). Optional limit. */
export async function getJournal(limit?: number): Promise<JournalEntry[]> {
  const items = await getCollection("journal");
  items.sort((a, b) => (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0));
  return limit ? items.slice(0, limit) : items;
}

/** Follow a project's Category reference → the category entry (or undefined) */
export async function getProjectCategory(project: Project): Promise<Category | undefined> {
  return project.data.category ? getEntry(project.data.category) : undefined;
}

/** 420 → "420 m²" */
export function formatArea(area?: number): string {
  return area === undefined ? "" : `${area} m²`;
}

/** Date → "14 October 2026" */
export function formatDate(date?: Date): string {
  return date
    ? date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    : "";
}
