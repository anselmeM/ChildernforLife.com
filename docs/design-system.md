# Design system — "Indian Ocean Editorial / Paper & Ink"

Warm paper, ocean-900 ink, one terracotta accent, two type voices, flat
hairline surfaces. This page is the reference for anyone adding or changing
UI. The short version: **tokens only; paper and ink first; ember is the single
accent; buttons and labels are sentence case; no gradients, shadows, pills or
decorative icon badges in new work.**

## Where things live

| What | Where |
|---|---|
| Colour values (RGB channels) | `:root` in `src/index.css` |
| Colour/radius/type scales | `tailwind.config.js` |
| Primitives | `src/components/ui/` (`Button`, `Section`, `SectionTitle`, `Eyebrow`, `Card`, `PageHero`, `Figure`) |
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
| `sun-500` | `#f37021` | legacy accent (2.94:1) — retired from UI; remains only as the SVG map highlight in `AfricaMap` |
| `ember-600` | `#b8490a` | orange for text and solid buttons on light surfaces (5.26:1 on white) |
| `ember-700` | `#9c3d08` | hover state for ember surfaces |
| `maize-400` | `#ffc72c` | retired from UI — do not use in components |
| `maize-500` | `#eebb22` | retired from UI — do not use in components |
| `leaf-500` | `#8bb43d` | retired from UI — do not use in components |
| `sand-50` | `#faf6ef` | page background |
| `sand-100` | `#f3ece0` | subtle surface / text on dark bands |
| `sand-200` | `#e6dccb` | borders |
| `shell` | `#ffffff` | cards |
| `stone-400` | `#8a847c` | meta text, large text only (3.44:1) |
| `stone-600` | `#5f5a54` | secondary body text (6.34:1 on sand-50) |

### The ember accent rule

The old brand orange `#f37021` (`sun-500`) is only 2.94:1 against white, so it
cannot carry text and has been retired from UI components (it remains only as
the SVG highlight in `AfricaMap`). All UI accents use **`ember-600`**:
button backgrounds (`bg-ember-600` + white text = 5.26:1), eyebrows, prices,
links and small labels. Hover: `ember-700`.

### Colour roles

| Role | Tokens | Where it may appear |
|---|---|---|
| Paper & ink structure | `sand-50`/white paper, `ocean-900/800` ink, `ocean-700` links | page backgrounds, headings, body copy, flat ink bands, footer |
| Single accent **on light** | `ember-600` (hover `ember-700`) | Donate/form actions, text links, small labels, focus ring |
| Paper action **on dark** | `sand-50` background + `ocean-900` text (`Button variant="accent"`) | CTA buttons on `ocean-900` or photo bands |
| Retired from UI | `maize-400`, `leaf-500`, `sun-500` | do not use in components; `sun-500` remains only as the SVG map highlight in `AfricaMap` |
| Semantic status | `success` / `danger` / `warning` | form feedback and checkout notices |

Rules of thumb:
- **One accent:** `ember-600` on light surfaces; on dark ink bands the CTA is
  paper (`sand-50`) with ink text. No maize or leaf in new UI.
- **Flat surfaces:** paper/white with 1px hairlines. No gradients in JSX, no
  shadows, no backdrop blur, no 24px padded panels.
- Never use `sun-500` as text; never put white text on `ocean-500`.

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
- `text-eyebrow` — 12px / 1.25rem; sentence-case kicker/label, no tracking.
- `text-meta` — 12px / 1.125rem; metadata, dates, captions.
- `text-body-sm` — 14px / 1.55; captions, fine print.
- `text-body` — 16px / 1.65; standard reading copy.
- `text-lede` — 18px / 1.65; intro paragraphs under headings.
- Larger headings keep responsive sizes (or `.display` + `clamp()` for heroes).

**Weights**
- Body / long-form copy: `font-medium` (500) — don't bold paragraphs by default.
- Labels, nav, buttons: `font-semibold` (600).
- Headings: Lora 600 (`.display`); avoid heavier than 700.
- `font-black` (900) is forbidden everywhere in `src/`.
- **Sentence case everywhere:** no uppercase/wide-tracked labels, buttons or
  eyebrows in UI.

## Shape & elevation

| Token | Value |
|---|---|
| `rounded-control` | 4px — buttons, inputs, small controls |
| `rounded-panel` / `rounded-card` | 10px — flat bordered panels |
| `rounded-full` | status dots, spinners and avatar crops (`overflow-hidden`) only |
| shadows / blur / gradients | banned in `src/` — depth is a 1px border, surfaces are flat |
| `max-w-content` | 1200px — standard content measure |

**Photography:** sharp edges (no rounded photo cards), natural color, visible
captions/credits via `Figure`. No teal-duotone overlays; flat photo scrims
only where text sits on an image.

## Motion

Motion is restrained and supports hierarchy, never attention:

- `motion-page` — hero/title text settles 6px upward with a short fade (420ms);
  never applied to photos or LCP images.
- `motion-menu` — desktop navigation/language menus and the news filter panel
  fade/drop 4px in 140ms.
- `motion-status` and direct status/alert children — confirmations, validation
  errors and selection ticks settle with a 180ms fade.
- `motion-press` — `Button` uses a 160ms colour transition plus a subtle
  active opacity press; inputs transition border/background/colour on focus.
- Links and controls use named colour transitions (`transition-colors`), never
  hover scale/translate. All durations collapse to `0.01ms` under
  `prefers-reduced-motion: reduce` (including delays).

## Primitives (`src/components/ui/`)

Prefer these over re-stating utility strings. If a page needs a variant that
doesn't exist, extend the primitive — don't fork the markup.

- **`Button`** — flat, sentence-case, `rounded-control`, weight 600, with
  `motion-press` feedback: `primary` (ember), `accent` (paper on dark
  ink/photo bands), `secondary` (1px ink outline), `ocean` (solid teal),
  `quiet` (underlined text link), `onDark` (light outline). Sizes `sm/md/lg`
  (minimum 12px). Renders a `Link` with `to`, an `<a>` with `href`, else a
  `<button>`; other props forward.
- **`Section`** — vertical band: `tone` (`shell`/`sand`/`mist`/`ocean`),
  `width` (`content`/`wide`/`narrow`), `spacing` (`default`/`tight`).
- **`SectionTitle`** — eyebrow + heading + lede as one unit, `align` and
  `onDark` options.
- **`Eyebrow`** — sentence-case small label (12px / 600). Ember-700 on light,
  sand-100 on dark — never uppercase.
- **`Card`** — 10px flat border (`border-sand-200`), no shadow; tones
  `shell`/`sand`/`ocean`/`none`.
- **`Figure`** — sharp-edged natural-ratio photo with optional caption/credit
  (`src/components/ui/Figure.jsx`).
- **`PageHero`** — the inner-page photo header.
  - `image` (omit for solid `ocean-900`), `eyebrow`, `title`, `lede`, `back`
  - `height`: `compact` / `default` / `tall`
  - `align="bottom"` for detail/country pages; `width="narrow"` for the
    `max-w-4xl` measure; `meta` for a tag/date row above the title;
    `titleClassName` replaces title sizing (country pages use `text-7xl`)
  - `overlayClassName` defaults to flat `bg-ocean-900/70`
  - Heights are `min-h`, so long translations grow the hero instead of
    clipping. The photo is a real `<img loading="eager" fetchPriority="high">`,
    not a CSS background.

Home's hero is a **split editorial layout** (paper text column + natural
photo with caption) — intentionally not `PageHero`.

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

7. **Paper & Ink utilities** — `bg-gradient-*`, `backdrop-blur` / `blur-*`,
   `shadow-*` / `drop-shadow-*`, and `transition-all` are banned. Prefer flat
   token surfaces, hairlines and transitions on specific properties
   (`transition-colors`).
8. **Hover motion** — `hover:scale-*` and `hover:translate-*` (including
   `group-hover:`) are banned. Use flat colour/border states.
9. **Legacy radii and pills** — `rounded-lg/xl/2xl/3xl/feature` are banned;
   `rounded-full` is reserved for status dots, spinners and avatar crops
   (`overflow-hidden`). Controls and panels use `rounded-control` (4px) and
   `rounded-panel` (10px).
10. **Uppercase labels** — the `uppercase` utility is banned; labels are
    sentence case with no wide tracking.
11. **Retired brand tokens** — utility classes using `sun-*`, `maize-*` or
    `leaf-*` are banned in `src/`.
12. **Loud motion** — `animate-bounce`, `animate-ping` and `animate-pulse` are
    banned; use the restrained motion classes above and respect reduced motion.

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

## Known remnants and deliberate exceptions

- **Country detail pages** (`/regions/:slug`) were left on their current
  map/card layout by product decision; they use tokens and pass the guardrail.
- **Photo captions** use neutral observable descriptions until event
  name/date/location/photographer credit and consent notes are supplied.
- Arbitrary display font sizes for headings (e.g. `text-[44px]`) are allowed;
  only arbitrary *colours* and sub-12px text are guarded.
