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

// Widths for <Image widths>: the usual steps, never wider than the file (max 2400)
export const imageWidths = (img: ImageMetadata, max = 2400) => [
  ...[480, 800, 1200, 1600].filter((w) => w < img.width && w < max),
  Math.min(img.width, max),
];
