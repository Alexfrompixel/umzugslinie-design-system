# Umzugslinie design system

The brand and the web kit in one Astro project. The page it builds is the style guide: part one is the brand, part two is the website.

```bash
bun install
bun run dev      # http://localhost:4330
bun run build    # static pages in dist/; fails when a colour pair drops below 4.5 : 1
bun test         # checks src/data/brand.ts
bun run sync     # copies the kit to ../website
```

## What is where

| Path | Content |
| --- | --- |
| `BRAND.md` | The rules as plain text. |
| `src/styles/` | `tokens.css`, `base.css`, `components.css`. `ul.css` imports all three. |
| `src/components/` | Astro components: Button, Field, Choice, Segmented, Route, Tape, Signpost, Price, Steps, Faq, Note, Estimate, Photo, Logo, Header, Footer. |
| `src/photos/` | Photographs, ready for `astro:assets`. `brand-*` are mock-ups, `life-*` are lifestyle pictures. |
| `src/data/prices.ts` | The prices. The only place where a price is changed; everything else reads it. |
| `src/data/estimate.ts` | Hours per flat size and per floor without a lift, for the calculator. |
| `src/data/brand.ts` | Services, districts, steps and FAQ texts. |
| `src/templates/` | Flyer A6, Kleinanzeigen picture, link preview. |
| `src/guide/`, `src/pages/` | The style guide itself. Not copied to the website. |
| `public/brand/` | Logo, symbol, avatar and arrow as SVG, plus PNG exports. |
| `public/fonts/` | Work Sans variable (latin, latin-ext) and its licence. |

Class names start with `ul-`, tokens with `--ul-`. Classes that start with `g-` or `t-` belong to the guide and the templates.

## Use in the website

`bun run sync` copies `src/styles`, `src/components`, `src/photos` and `src/data` to `../website/src/ds/` and `public/brand`, `public/fonts` to `../website/public/`. The website keeps a copy because a private package breaks builds on the host. Change things here, then sync.

## Export the templates

| Piece | Page | How |
| --- | --- | --- |
| Flyer A6 | `/templates/flyer-a6/` | Print to PDF in Chrome. The page size is 111 x 154 mm (A6 plus 3 mm bleed), margins "none", background graphics on. |
| Kleinanzeigen picture | `/templates/kleinanzeigen/` | Chrome DevTools: right-click the board's node, "Capture node screenshot". 1200 x 900 px. |
| Link preview | `/templates/og/` | Same way. 1200 x 630 px. Save as `og.png` in the website's `public/`. |

Chrome's PDF is RGB. Ask the printer whether they convert it or need CMYK; the start values are in `BRAND.md`.

## Add a photograph

1. Put the original in `../assets/generated/` or `../assets/` (not served).
2. Save a JPG of at most 2400 px in `src/photos/`, named `life-<what>.jpg`.
3. Show it with `<Photo src={...} alt="..." ratio="3/2" />`.

Generated pictures start from the prompt base in the style guide (section "Photographs") with `../assets/logo/logo-yellow.png` or `symbol-yellow.png` attached as reference, so every sticker shows the real logo.

## Before the first print run and launch

- Set up the redirect `umzugslinie.de/wa` to WhatsApp. The flyer's QR code points there.
- Get a printer's proof for the yellow.
