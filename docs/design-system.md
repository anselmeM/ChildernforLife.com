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
| `ocean-500` | `#008cb3` | lightest teal — large/decorative only; never text or solid buttons |
| `sun-500` | `#f37021` | **decorative accent only** — borders, tints, icon fills (2.94:1) |
| `ember-600` | `#b8490a` | orange for text and solid buttons on light surfaces (5.26:1 on white) |
| `ember-700` | `#9c3d08` | hover state for ember surfaces |
| `maize-400` | `#ffc72c` | sunny yellow — CTAs/highlights on dark ocean/photo surfaces; text on `ocean-700` bands (4.79:1) |
| `maize-500` | `#eebb22` | hover for maize |
| `leaf-500` | `#8bb43d` | volunteer identity only — background with `ocean-900` text; never text on light |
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

### Colour roles

| Role | Tokens | Where it may appear |
|---|---|---|
| Structure & trust | `ocean-700/800/900`, `ocean-600` bands | headings, links, dark bands, `Button variant="ocean"` |
| Primary action **on light** | `ember-600` (hover `ember-700`) | Donate/Donate Now CTAs in navbar, hero, Donate page and forms; progress bars; selected states |
| Primary action / highlight **on dark** | `maize-400` (hover `maize-500`) | buttons on `ocean-600/700/900` or photo bands, footer CTA, eyebrows on dark |
| Volunteer identity | `leaf-500` background + `ocean-900` text | Volunteer CTAs/nav entries only; never text on light, never generic decoration |
| Semantic status | `success` / `danger` / `warning` | form feedback and checkout notices |

Rules of thumb:
- **Donate has one colour per surface:** `ember-600` on light, `maize-400`
  on dark/photo bands. Never maize on white, never `ember-600` on `ocean-700`.
- **`leaf-500` is volunteer-only.** For a readable green elsewhere use
  `success-700`; never use leaf as small text on light surfaces.
- `Button variant="accent"` (maize) is reserved for dark surfaces.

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
usual pairing — serif body copy is hard to read at UI sizes).

**Families**
- **Lora** (`font-display` / `font-lora`, and the `h1/h2/h3` default):
  headings, pull quotes. Loaded 400–700; use `.display` (600) or `font-bold`
  (700). `font-black` is banned by the guardrail, so headings never faux-bold
  or shout.
- **Cause** (body/UI default): everything else.
- `.display` utility (`src/index.css`): Lora 600, 1.05 leading, −0.02em
  tracking. Use it for page/section headings instead of re-stating sizes.

**Scale** (`tailwind.config.js` `fontSize` tokens — no text below 12px)
- `text-eyebrow` — 12px / 1rem line-height / 0.14em tracking; uppercase labels.
- `text-meta` — 12px / 1.125rem; metadata, helper text, captions.
- `text-body-sm` — 13px / 1.5; dense card descriptions and fine print.
- `text-body` — 15px / 1.6; standard reading copy.
- `text-lede` — 17px / 1.65; intro paragraphs under headings.
- Larger headings keep responsive sizes (or `.display` + `clamp()` for heroes).

**Weights**
- Body / long-form copy: `font-medium` (500) — don't bold paragraphs by default.
- Labels, nav, buttons: `font-semibold` (600) or `font-bold` (700).
- Headings: Lora 600 (`.display`) or 700 (`font-bold`).
- 800–900 is reserved for hero display / giant stat numerals via `.display`
  or explicit display styles; `font-black` is forbidden everywhere in `src/`.
- **Uppercase** is for buttons, eyebrows, and short tags only — normal-case
  longer labels, sentences, and nav descriptions.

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

- **`Button`** — `primary` (ember), `accent` (maize, **dark surfaces only**),
  `secondary` (outline ocean), `ocean` (solid ocean-700, the teal action
  fill), `volunteer` (leaf-500 + ocean-900, **Volunteer CTAs only**),
  `quiet` (text), `onDark` (glass); sizes `sm/md/lg` (minimum 12px, weight
  700). Renders a `Link` with `to`, an `<a>` with `href`, else a `<button>`;
  other props forward.
- **`Section`** — vertical band: `tone` (`shell`/`sand`/`mist`/`ocean`),
  `width` (`content`/`wide`/`narrow`), `spacing` (`default`/`tight`).
- **`SectionTitle`** — eyebrow + heading + lede as one unit, `align` and
  `onDark` options.
- **`Eyebrow`** — the small uppercase label (12px / 700 / 0.14em). Ember on
  light, maize on dark.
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
5. **`font-black`** — weight 900 flattens hierarchy; use `font-bold` (700),
   `font-semibold` (600), or `.display` (Lora 600). See the weight rules above.
6. **Arbitrary text below 12px** (e.g. `text-[9px]`, `text-[11px]`) — use
   the semantic scale (`text-xs` / `text-meta` / `text-eyebrow`). 12px is the
   legibility floor for labels and meta.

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
