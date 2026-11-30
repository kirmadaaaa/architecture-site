# Static images

Images used directly in pages (hero, studio, services, about). Not CMS images: those live in
`public/images/<collection>/<slug>/` and are listed in the CMS JSON files.

- New images: drop them in `assets-inbox/` (project root) and ask Claude to "process the inbox".
- In pages, import the file and render it with Astro's `<Image>` / `<Picture>` (optimised sizes,
  WebP/AVIF, lazy loading below the fold), always with the alt text from this table.

| File | Alt text | Description | Size | Used on |
|---|---|---|---|---|
| `home-hero-placeholder.svg` | Placeholder: hero image | Grey placeholder until the real hero photo arrives | 1600 × 1200 (SVG) | Home hero, beside the name (`src/pages/index.astro`) |
