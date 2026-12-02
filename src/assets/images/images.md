# Static images

Images used directly in pages (hero, studio, services, about). Not CMS images: those live in
`src/assets/cms/<collection>/<slug>/` and are listed in the CMS JSON files.

- File names: the first 6–8 meaningful words of the alt text in kebab-case (no "a", "the", "with", "and"…), e.g. `two-storey-house-timber-roof-glass-doors.jpg`; `-01`, `-02` added if two names would be the same. The full sentence is the alt text, in the table below.
- New images: drop them in `assets-inbox/` (project root) and ask Claude to "process the inbox".
- In pages, import the file and render it with Astro's `<Image>` / `<Picture>` (optimised sizes,
  WebP/AVIF, lazy loading below the fold), always with the alt text from this table.

| File | Alt text | Description | Size | Used on |
|---|---|---|---|---|
| `two-storey-house-timber-roof-glass-doors.jpg` | A two-storey house with deep timber roof overhangs, floor-to-ceiling glass doors opening onto a lawn, and a stone-clad wall beside a path of stepping stones. | Garden side of a family house; warm wood, glass and stone. Landscape. Source: Pexels (Alef Morais). | 2400 × 1350 | Home hero, beside the name (`src/pages/index.astro`) |
| `open-plan-living-room-grey-sofa-walnut-wall.jpg` | An open-plan living room with a grey corner sofa facing a walnut wall unit, a kitchen counter with bar stools on the left and a striped feature wall at the back. | Apartment interior, living room and kitchen in one space; a stuffed toy frog lies on the sofa in the foreground. Landscape. Source: Pexels (Artbovich). | 2400 × 1602 | not used yet |
| `white-modern-villa-dark-stone-clad-volume.jpg` | A white modern villa with a dark stone-clad volume and a thin flat canopy over its roof terrace, seen across a hedge under a grey sky. | Street view of a contemporary house; strong geometry, moody sky; two people walk along the fence. Portrait. Source: Pexels (Dextar Studio). | 1600 × 2400 | not used yet |
