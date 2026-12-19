# Design system — "Indian Ocean Editorial"

One palette, two type voices, six primitives. This page is the reference for
anyone adding or changing UI. The short version: **colours come from tokens,
headings are serif, body text is sans, and orange text is ember — never sun.**

## Where things live

| What | Where |
|---|---|
| Colour values (RGB channels) | `:root` in `src/index.css` |
| Colour/radius/shadow scales | `tailwind.config.js` |
| Primitives | `src/components/ui/` (`Button`, `Section`, `SectionTitle`, `Eyebrow`, `Card`, `PageHero`) |
| Guardrail | `scripts/check-design-tokens.mjs` — `npm run check:design`, enforced in CI |

Colours are stored as space-separated RGB channels (`--ocean-700: 0 92 122`)
so Tailwind opacity modifiers work: `bg-ocean-700/70` compiles to
`rgb(var(--ocean-700) / 0.7)`. A hex-valued variable would silently break
every `/70` overlay.

## Colour tokens

### Brand

| Token | Hex | Role |
|---|---|---|
| `ocean-900` | `#04252d` | darkest teal — body text on light |
| `ocean-800` | `#004a63` | |
| `ocean-700` | `#005c7a` | primary teal — bands, headings, links |
| `ocean-600` | `#0e7090` | footer background |
| `ocean-500` | `#008cb3` | lightest teal — large/decorative only |
| `sun-500` | `#f37021` | **decorative accent only** — borders, tints, icon fills (2.94:1) |
| `ember-600` | `#b8490a` | orange for text and solid buttons (5.26:1 on white) |
| `ember-700` | `#9c3d08` | hover state for ember surfaces |
| `maize-400` | `#ffc72c` | sunny yellow — text on `ocean-700` bands only (4.79:1) |
| `maize-500` | `#eebb22` | hover for maize |
| `leaf-500` | `#8bb43d` | green accent, decorative |
| `sand-50` | `#faf6ef` | page background |
| `sand-100` | `#f3ece0` | subtle surface / text on dark bands |
| `sand-200` | `#e6dccb` | borders |
| `shell` | `#ffffff` | cards |
| `stone-400` | `#8a847c` | meta text, large text only (3.44:1) |
| `stone-600` | `#5f5a54` | secondary body text (6.34:1 on sand-50) |

### The sun/ember rule

The brand orange `#f37021` is only 2.94:1 against white, so it cannot carry
text. The accent is therefore split:

- **`sun-500`** — decoration: borders, background tints (`bg-sun-500/15`),
  icon fills, selected-state rings. Never `text-sun-500`, never a button
  background behind a label.
- **`ember-600`** — anything a person has to read or click: button
  backgrounds (`bg-ember-600` + white text = 5.26:1), eyebrows, prices,
  numbers. Hover: `ember-700`.

### Semantic state colours

Form success/error and checkout notices use three more scales, defined the
same way (values match Tailwind's green/red/yellow exactly):

| Scale | Steps | Used for |
|---|---|---|
| `success` | 50, 100, 200, 300, 600, 700 | submission confirmations |
| `danger` | 50, 100, 200, 300, 500, 600, 800 | validation errors, checkout failure |
| `warning` | 50, 100, 200, 600, 800 | checkout cancelled notice |

### Contrast reference (measured)

- `ember-600` on white **5.26:1** ✅ · on sand-50 4.88:1 ✅ — also the keyboard focus ring (`:focus-visible`, 3px + pale halo so it stays visible on dark bands and photos; `sun-500` at 2.94:1 was below the 3:1 non-text minimum)
- `ocean-700` on white 7.47:1 ✅ · `stone-600` on sand-50 6.34:1 ✅
- Never put white text on `ocean-500` (~3.9:1): use `ocean-700` for solid teal
  buttons/links with text (`Button` variant `ocean`). Use `stone-600`, not
  `stone-400`, for labels and small meta copy.
- `maize-400` on `ocean-700` 4.79:1 ✅ (on light backgrounds it's ~1.5:1 — never)
- `sand-50` on `ocean-600` 5.21:1 ✅ · `sand-100` on `ocean-600` 4.78:1 ✅
- `stone-400` on white 3.70:1 — large text/meta only

## Type

Serif is the voice; sans is the interface (deliberately inverted from the
usual pairing — at the 11–14px sizes this layout uses, serif body copy is
hard to read).

- **Lora** (`font-display` / `font-lora`, and the `h1/h2/h3` default):
  headings, pull quotes. Loaded 400–700, so `font-black` on a heading
  clamps to 700 — it doesn't faux-bold.
- **Cause** (body/UI default): everything else.
- `.display` utility (`src/index.css`): Lora 600, 1.05 leading, −0.02em
  tracking. Use it for page/section headings instead of re-stating sizes.

## Shape & elevation

| Token | Value |
|---|---|
| `rounded-card` | 16px — cards |
| `rounded-feature` | 24px — feature panels |
| `rounded-full` | pills, avatars |
| `shadow-lift` | the one elevation step (`shadow-sm` for resting cards) |
| `max-w-content` | 1200px — standard content measure |

## Primitives (`src/components/ui/`)

Prefer these over re-stating utility strings. If a page needs a variant that
doesn't exist, extend the primitive — don't fork the markup.

- **`Button`** — `primary` (ember), `accent` (maize), `secondary` (outline
  ocean), `ocean` (solid ocean-700, the teal action fill), `quiet` (text),
  `onDark` (glass); sizes `sm/md/lg`. Renders a
  `Link` with `to`, an `<a>` with `href`, else a `<button>`; other props
  forward.
- **`Section`** — vertical band: `tone` (`shell`/`sand`/`mist`/`ocean`),
  `width` (`content`/`wide`/`narrow`), `spacing` (`default`/`tight`).
- **`SectionTitle`** — eyebrow + heading + lede as one unit, `align` and
  `onDark` options.
- **`Eyebrow`** — the small uppercase label. Ember on light, maize on dark.
- **`Card`** — 16px radius, sand border, `shadow-sm`; tones `shell`/`sand`/
  `ocean`/`none`.
- **`PageHero`** — the inner-page photo header.
  - `image` (omit for solid `ocean-700`), `eyebrow`, `title`, `lede`, `back`
  - `height`: `compact` / `default` / `tall`
  - `align="bottom"` for detail/country pages; `width="narrow"` for the
    `max-w-4xl` measure; `meta` for a tag/date row above the title;
    `titleClassName` replaces title sizing (country pages use `text-7xl`)
  - `overlayClassName` defaults to `bg-ocean-900/65`
  - Heights are `min-h`, so long translations grow the hero instead of
    clipping. The photo is a real `<img loading="eager" fetchPriority="high">`,
    not a CSS background.

Home's hero is intentionally **not** `PageHero` — it's a full-bleed showcase
with CTAs, not a page header.

## Rules the guardrail enforces

`npm run check:design` (also a CI step) fails when `src/` contains:

1. **Raw hex colours** (e.g. `#005c7a`) — use a token.
2. **Colour arbitrary values** (e.g. `bg-[#005c7a]`) — use a token utility.
3. **Legacy Tailwind palettes** (`gray-*`, `blue-*`, `red-*`, `green-*`,
   `brandBlue-*`, …) — every hue has a token now; see the tables above.
4. **`bg-fixed`** — the parallax attachment was removed site-wide (it
   repainted the photo every scroll frame and iOS ignores it). `PageHero`
   is the way to get a photo header.

### Allowlisted exceptions

Two hex values are permitted, with reasons recorded in the script:

- `#f7931a` — Bitcoin brand colour in `CryptoGiving`.
- `#ffffff` / `#fff` — SVG country borders in `AfricaMap`.

Need a third? Add it to `ALLOWED_HEX` in `scripts/check-design-tokens.mjs`
with the reason. Don't work around the check with string concatenation.

## Adding or changing a token

1. Add the RGB channels to `:root` in `src/index.css`.
2. Wire the scale step into `tailwind.config.js` the same way as its
   neighbours (`rgb(var(--name) / <alpha-value>)`).
3. Check contrast against its intended background (table above) — text
   needs ≥4.5:1, large text/graphics ≥3:1.
4. Run `npm run check:design && npm run lint && npm test && npm run build`.

## Known remnants

- `CountryPage`'s mid-page "Force For Good" banner still uses a CSS
  background image (it's a banner, not a page hero — convert if touched).
- Arbitrary font sizes (`text-[11px]`, `text-[14.5px]`) are widespread and
  allowed; only arbitrary *colours* are guarded.
