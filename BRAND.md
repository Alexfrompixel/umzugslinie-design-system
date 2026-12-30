# Umzugslinie brand rules

Short form of the style guide. The page (`bun run dev`) shows every rule with examples.

## Idea

One line carries a home from the old address to the new one. Umzug plus Linie. The logo is a sign: a yellow plate, black capitals, an arrow. It reads like a street sign.

Character: clear, reliable, local, direct. Not cute, not corporate.

Three objects make every layout:

- **The sign**: a yellow plate with black capitals. Name, price, main action.
- **The line**: the arrow from the logo. It joins two places, two prices or two steps.
- **The box**: kraft cardboard. Notes and tips.

## Logo

- Files: `public/brand/logo.svg` (yellow sign, first choice), `logo-black.svg` (on yellow or cardboard, one-colour print), `logo-white.svg` (on black). Symbol: `symbol*.svg`. Round crops: `avatar.svg`.
- Clear space: one eighth of the logo's width on every side.
- Smallest size: sign 96 px or 24 mm wide. Below that the symbol, down to 16 px.
- Do not stretch, recolour or tilt it in a layout. On a photograph use the yellow sign, never the bare black or white logo. Never rebuild it from type.

## Colour

| Name | Token | HEX | CMYK (start value) | Use |
| --- | --- | --- | --- | --- |
| Signalgelb | `--ul-yellow` | #FFD60A | 0 / 15 / 95 / 0 | Signs, fields, the main action |
| Schwarz | `--ul-ink` | #111111 | text 0 / 0 / 0 / 100, areas 60 / 40 / 40 / 100 | Text, the line, dark fields |
| Weiß | `--ul-white` | #FFFFFF | paper | The ground of every page |
| Putz | `--ul-plaster` | #E9E7E2 | 0 / 1 / 3 / 9 | The tone step between surfaces |
| Karton | `--ul-kraft` | #C39B6C | 0 / 21 / 45 / 24 | Notes; in print real kraft paper |
| Asphalt | `--ul-asphalt` | #55524C | 0 / 4 / 11 / 67 | Secondary text |

Function colours: red #C8171D (errors), green #1B7F3B (confirmations), WhatsApp green #25D366 (only that button).

- A typical page: white 55%, yellow 25%, black 12%, the rest Putz and Karton.
- Yellow is a field or a sign. Never yellow text on white, never white text on yellow.
- No gradients, no shadows, no thin rules. Surfaces are separated by a step in tone.
- CMYK values are converted from sRGB. Get a printer's proof before the first run; match van foil and stickers against a printed sample.

## Type

- One family: Work Sans (SIL Open Font License), self-hosted. It is the typeface of the logo.
- Black 900 in capitals: titles, signs. ExtraBold 800: small headings, buttons. Bold 700: labels, links. Medium 500: lead. Regular 400: text.
- Five sizes: page title 40 to 120 px, section title 32 to 56 px, lead and small heading 20 to 24 px, text 18 px, small 15 px.
- A title is at most two lines: about 32 characters. No italics. Left aligned. Text lines are at most 68 characters.
- Prices use tabular figures. Write `129 €` with a space.

## The line

- Shape: the arrow of the logo. Shaft 44% of the head's height, head 53% as long as high. Solid black or solid yellow.
- It points right or down and always joins two things: "Kreuzberg → Pankow", "129 € → 55 €", step to step.
- Tape: the name and the line repeated. At most twice on a page.

## Photographs

- Real places in Berlin and Brandenburg: Altbau stairwells, parquet, cobblestones, a white van.
- Daylight. Muted neutral tones. The only saturated colour is our yellow, on a sticker, the tape or the sign.
- People are customers arriving and unpacking. The crew is photographed on real jobs and never generated.
- Crops 16:9, 3:2, 4:5, 1:1. Square corners.

## Words

- German, formal address (Sie). Short sentences. Say the price early: the first price and the hourly price. The current numbers are in `src/data/prices.ts`; import them, never type a price into a page.
- Buttons: a verb and its object, at most about 22 characters ("Preis berechnen", "Anfrage senden").
- Promise nothing that is not decided. What the price includes is still open.

## Print

- Flyer A6: 105 x 148 mm, 3 mm bleed. Front: the sign and the price. Back: three services and the QR code.
- The QR code points to `https://umzugslinie.de/wa`, which forwards to WhatsApp. Print stays valid when the number changes.
- Van: the yellow sign on the box body, as large as the panel allows. Nothing else.
- Boxes and tape: logo on the long side, symbol on the short side. A sticker on a real box may sit at an angle.
