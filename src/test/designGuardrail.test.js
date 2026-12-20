import { describe, it, expect } from 'vitest';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { collectViolations } from '../../scripts/check-design-tokens.mjs';

function scanFixture(source) {
  const dir = mkdtempSync(join(tmpdir(), 'cfl-guardrail-'));
  try {
    writeFileSync(join(dir, 'fixture.jsx'), source);
    return collectViolations(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

describe('design-token guardrail motion rules', () => {
  it('flags bounce, ping and pulse animation utilities', () => {
    const violations = scanFixture([
      '<div className="animate-bounce" />',
      '<div className="hover:animate-ping" />',
      '<span className="md:animate-pulse" />',
    ].join('\n'));

    const motion = violations.filter((violation) => violation.kind === 'banned motion');
    expect(motion).toHaveLength(3);
    expect(motion.map((violation) => violation.lineNo)).toEqual([1, 2, 3]);
  });

  it('allows the loader spinner and restrained motion classes', () => {
    const violations = scanFixture(
      '<div className="animate-spin motion-page motion-menu motion-status motion-press" />',
    );

    expect(violations).toEqual([]);
  });
});

describe('reduced-motion overrides', () => {
  it('keeps animation and transition durations and delays collapsed in index.css', () => {
    const css = readFileSync(join(process.cwd(), 'src/index.css'), 'utf8');
    const marker = css.indexOf('@media (prefers-reduced-motion: reduce)');
    expect(marker).toBeGreaterThan(-1);

    const reducedMotion = css.slice(marker);
    expect(reducedMotion).toContain('animation-duration: 0.01ms !important;');
    expect(reducedMotion).toContain('animation-delay: 0ms !important;');
    expect(reducedMotion).toContain('animation-iteration-count: 1 !important;');
    expect(reducedMotion).toContain('transition-duration: 0.01ms !important;');
    expect(reducedMotion).toContain('transition-delay: 0ms !important;');
    expect(reducedMotion).toContain('scroll-behavior: auto !important;');
  });
});
