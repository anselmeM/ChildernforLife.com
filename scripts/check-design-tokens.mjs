// Design-token guardrail.
//
// The "Indian Ocean Editorial" system keeps every colour in one place:
// RGB-channel tokens in src/index.css, wired through tailwind.config.js.
// This script fails CI when a raw hex, a legacy Tailwind palette class, a
// colour arbitrary value, the banned parallax utility, `font-black`, or
// arbitrary text below 12px creeps back into src/. Run it with
// `npm run check:design`.
//
// The two deliberate exceptions are allowlisted by hex value below:
//   #f7931a  Bitcoin brand colour (CryptoGiving icon)
//   #ffffff  SVG country borders in AfricaMap (white strokes over tints)
// If you need a third, add it here with a reason — do not work around the
// check with string concatenation.
import fs from 'node:fs';
import path from 'node:path';

const ALLOWED_HEX = new Set(['#f7931a', '#fff', '#ffffff']);

const LEGACY_PALETTE =
  /\b(?:gray|slate|zinc|neutral|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d+\b|\bbrand(?:Blue|Green|Orange|Yellow)-\d+\b/g;
const RAW_HEX = /#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g;
const ARBITRARY_COLOUR = /\b(?:bg|text|border|ring|divide|from|via|to|fill|stroke)-\[#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g;
const PARALLAX = /\bbg-fixed\b/g;
const SMALL_TEXT = /\btext-\[(\d+(?:\.\d+)?)px\]/g;
const FONT_BLACK = /\bfont-black\b/;

const walk = (dir, out = []) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'test' && entry.name !== 'assets') walk(full, out);
    } else if (/\.(jsx|js)$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
};

const violations = [];
const report = (file, lineNo, kind, detail) => {
  violations.push({ file, lineNo, kind, detail });
};

for (const file of walk('src')) {
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  lines.forEach((line, idx) => {
    const lineNo = idx + 1;

    for (const m of line.matchAll(RAW_HEX)) {
      if (!ALLOWED_HEX.has(m[0].toLowerCase())) {
        report(file, lineNo, 'raw hex colour', `${m[0]} — use a token from src/index.css`);
      }
    }
    for (const m of line.matchAll(ARBITRARY_COLOUR)) {
      if (!ALLOWED_HEX.has(`#${m[1].toLowerCase()}`)) {
        report(file, lineNo, 'arbitrary colour value', `${m[0]}… — use a token utility instead`);
      }
    }
    for (const m of line.matchAll(LEGACY_PALETTE)) {
      report(file, lineNo, 'legacy palette', `${m[0]} — see docs/design-system.md for the token equivalent`);
    }
    if (PARALLAX.test(line)) {
      report(file, lineNo, 'banned utility', 'bg-fixed (parallax was removed site-wide; see PageHero)');
    }
    PARALLAX.lastIndex = 0;
    for (const m of line.matchAll(SMALL_TEXT)) {
      if (parseFloat(m[1]) < 12) {
        report(file, lineNo, 'sub-12px text', `${m[0]} — use text-xs / text-meta / text-eyebrow (12px minimum)`);
      }
    }
    if (FONT_BLACK.test(line)) {
      report(file, lineNo, 'banned weight', 'font-black — use font-bold / font-semibold or .display (Lora 600)');
    }
  });
}

if (violations.length > 0) {
  console.error(`\nDesign-token guardrail: ${violations.length} violation(s)\n`);
  for (const v of violations) {
    console.error(`  ${v.file}:${v.lineNo}  [${v.kind}] ${v.detail}`);
  }
  console.error('\nSee docs/design-system.md. Tokens live in src/index.css + tailwind.config.js; type steps in tailwind.config.js.');
  process.exit(1);
}

console.log('Design-token guardrail: clean (no raw hex, legacy palettes, arbitrary colours, bg-fixed, font-black, or sub-12px text in src/).');
