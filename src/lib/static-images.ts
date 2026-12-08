// STATIC IMAGES BY NAME — pages whose photos are named in a cms/pages/*.json file (Studio,
// Services) look them up here. The files live in src/assets/images/ (listed in images.md).
// "" = no photo yet (the page shows a grey placeholder). A name that doesn't exist stops the
// build with an error naming the file.
import type { ImageMetadata } from "astro";

const files = import.meta.glob<{ default: ImageMetadata }>("../assets/images/*.{jpg,jpeg,png,webp}", { eager: true });

export function staticImage(name: string, usedIn: string): ImageMetadata | undefined {
  if (!name) return undefined;
  const found = files[`../assets/images/${name}`]?.default;
  if (!found) throw new Error(`${usedIn}: image "${name}" is not in src/assets/images/`);
  return found;
}

// Image sizes Astro makes for every photo (static and CMS): small steps, so the browser can
// pick a file close to the size it shows (a phone 375px wide at 2× needs ~750px).
export const IMAGE_WIDTHS = [480, 640, 800, 1080, 1280, 1600, 1920, 2400];
// WebP quality for every photo (Astro's default is 80): 75 is ~20% smaller files with no
// visible difference at these sizes.
export const IMAGE_QUALITY = 75;

// Widths for <Image widths>: the steps above, never wider than the file (max 2400)
export const imageWidths = (img: ImageMetadata, max = 2400) => [
  ...IMAGE_WIDTHS.filter((w) => w < img.width && w < max),
  Math.min(img.width, max),
];
