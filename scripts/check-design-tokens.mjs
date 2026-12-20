// Design-token guardrail.
//
// The "Paper & Ink Editorial" system keeps every colour in one place:
// RGB-channel tokens in src/index.css, wired through tailwind.config.js.
// This script fails CI when a raw hex, a legacy Tailwind palette class, a
// colour arbitrary value, a banned utility from the old rounded/shadow layer,
// or arbitrary text below 12px creeps back into src/. Run it with
// `npm run check:design`.
//
// The two deliberate exceptions are allowlisted by hex value below:
//   #f7931a  Bitcoin brand colour (CryptoGiving icon)
//   #ffffff  SVG country borders in AfricaMap (white strokes over tints)
// If you need a third, add it here with a reason — do not work around the
// check with string concatenation.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ALLOWED_HEX = new Set(['#f7931a', '#fff', '#ffffff']);

const LEGACY_PALETTE =
  /\b(?:gray|slate|zinc|neutral|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d+\b|\bbrand(?:Blue|Green|Orange|Yellow)-\d+\b/g;
const LEGACY_BRAND =
  /(?<![\w-])(?:bg|text|border|ring|fill|stroke|from|via|to|decoration|outline|divide)-(?:sun|maize|leaf)-\d+\b/;
const RAW_HEX = /#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g;
const ARBITRARY_COLOUR = /\b(?:bg|text|border|ring|divide|from|via|to|fill|stroke)-\[#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g;
const PARALLAX = /\bbg-fixed\b/g;
const SMALL_TEXT = /\btext-\[(\d+(?:\.\d+)?)px\]/g;
const FONT_BLACK = /\bfont-black\b/;

// Paper & Ink bans: flat paper surfaces, sentence-case labels, no pills.
const GRADIENT = /\bbg-gradient-[\w-]+\b/;
const BLUR = /\b(?:backdrop-)?blur(?:-[\w[\]-]+)?\b/;
const SHADOW = /\b(?:drop-)?shadow(?:-(?:sm|md|lg|xl|2xl|inner|none|\[[^\]]+\]))?\b/;
const TRANSITION_ALL = /\btransition-all\b/;
const HOVER_SCALE = /\b(?:group-)?hover:(?:scale|-?translate)-[^\s"'`]+/;
const UPPERCASE = /\buppercase\b/;
const BANNED_MOTION = /\banimate-(?:bounce|ping|pulse)\b/;
const LEGACY_RADIUS = /\brounded-(?:lg|xl|2xl|3xl|feature)\b/;
const PILL = /\brounded-full\b/;
const PILL_ALLOWED = /\banimate-spin\b|\bw-2\b.*\bh-2\b|\boverflow-hidden\b/;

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

/**
 * Scan a directory tree (default: repo `src/`) and return guardrail
 * violations. Exported so tests can exercise the checker on fixtures.
 */
export function collectViolations(dir = 'src') {
  const violations = [];
  const report = (file, lineNo, kind, detail) => {
    violations.push({ file, lineNo, kind, detail });
  };

  for (const file of walk(dir)) {
    const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
    lines.forEach((line, idx) => {
      const lineNo = idx + 1;
      const code = line
        .replace(/\{\/\*.*?\*\/\}/g, '')
        .replace(/\/\*.*?\*\//g, '')
        .replace(/^\s*\/\/.*$/, '')
        .replace(/^\s*\*.*$/, '');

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
      if (LEGACY_BRAND.test(code)) {
        report(file, lineNo, 'retired brand token', 'sun/maize/leaf in UI — use ocean/ink with ember accent');
      }
      if (PARALLAX.test(code)) {
        report(file, lineNo, 'banned utility', 'bg-fixed (parallax was removed site-wide; see PageHero)');
      }
      PARALLAX.lastIndex = 0;
      for (const m of code.matchAll(SMALL_TEXT)) {
        if (parseFloat(m[1]) < 12) {
          report(file, lineNo, 'sub-12px text', `${m[0]} — use text-xs / text-meta / text-eyebrow (12px minimum)`);
        }
      }
      if (FONT_BLACK.test(code)) {
        report(file, lineNo, 'banned weight', 'font-black — use font-bold / font-semibold or .display (Lora 600)');
      }
      if (GRADIENT.test(code)) {
        report(file, lineNo, 'banned gradient', 'bg-gradient-* — use a flat token surface');
      }
      if (BLUR.test(code)) {
        report(file, lineNo, 'banned blur', 'backdrop-blur/blur-* — remove the blur effect');
      }
      if (SHADOW.test(code)) {
        report(file, lineNo, 'banned shadow', 'shadow-* — depth comes from a 1px hairline border');
      }
      if (TRANSITION_ALL.test(code)) {
        report(file, lineNo, 'banned transition', 'transition-all — transition specific properties (e.g. transition-colors)');
      }
      if (HOVER_SCALE.test(code)) {
        report(file, lineNo, 'banned hover motion', 'hover scale/translate — use a flat colour/border state');
      }
      if (UPPERCASE.test(code)) {
        report(file, lineNo, 'banned label style', 'uppercase — labels are sentence case');
      }
      if (BANNED_MOTION.test(code)) {
        report(file, lineNo, 'banned motion', 'animate-bounce/ping/pulse — use restrained motion classes');
      }
      if (LEGACY_RADIUS.test(code)) {
        report(file, lineNo, 'legacy radius', 'rounded-lg/xl/2xl/3xl/feature — use rounded-control or rounded-panel');
      }
      if (PILL.test(code) && !PILL_ALLOWED.test(code)) {
        report(file, lineNo, 'pill radius', 'rounded-full on a control — use rounded-control (dots/spinners/avatars only)');
      }
    });
  }

  return violations;
}

function main() {
  const violations = collectViolations('src');

  if (violations.length > 0) {
    console.error(`\nDesign-token guardrail: ${violations.length} violation(s)\n`);
    for (const v of violations) {
      console.error(`  ${v.file}:${v.lineNo}  [${v.kind}] ${v.detail}`);
    }
    console.error('\nSee docs/design-system.md. Tokens live in src/index.css + tailwind.config.js; type steps in tailwind.config.js.');
    process.exit(1);
  }

  console.log('Design-token guardrail: clean (tokens only, flat Paper & Ink utilities, sentence-case labels, restrained motion, no shadows/gradients/blur/pills).');
}

const isMain =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isMain) main();
