import { describe, expect, it } from 'vitest';
import {
  contrastRatio,
  createTokens,
  nativeTheme,
  primitives,
  roleNames,
  toCssVariables,
  toNativeTheme,
  toTailwindCss,
  tokens,
  type Primitives
} from './index.js';

/** Same primitives with a different primary (teal 700), like a designer editing primitives.ts. */
function withPrimary(hex: string): Primitives {
  return {
    ...primitives,
    color: { ...primitives.color, teal: { ...primitives.color.teal, 700: hex } }
  };
}

describe('one source for every output', () => {
  it('uses Teal #0F7B5F as primary and Saffron #F5A524 as secondary (light theme)', () => {
    expect(tokens.colors.light.primary).toBe('#0F7B5F');
    expect(tokens.colors.light.secondary).toBe('#F5A524');
  });

  it('changing the primary colour in primitives changes CSS variables, Tailwind theme and native object', () => {
    const changed = createTokens(withPrimary('#123456'));

    const css = toCssVariables(changed);
    expect(css).toContain('--primary: #123456;');
    expect(css).not.toContain('--primary: #0F7B5F;');

    // Tailwind reads the CSS variable, so bg-primary follows the change without editing tailwind.css.
    const tailwind = toTailwindCss(changed);
    expect(tailwind).toContain('--color-primary: var(--primary);');
    expect(tailwind).toContain("@import './tokens.css';");

    expect(toNativeTheme(changed).colors.light.primary).toBe('#123456');
  });

  it('writes every role for light and dark in tokens.css', () => {
    const css = toCssVariables();
    const [light = '', dark = ''] = css.split('.dark {');
    for (const role of roleNames) {
      expect(light).toContain(`--${role}: `);
      expect(dark).toContain(`--${role}: `);
    }
  });

  it('gives native code numbers, not CSS units', () => {
    expect(nativeTheme.spacing(4)).toBe(16);
    expect(nativeTheme.fontSize.base).toEqual({ fontSize: 16, lineHeight: 24 });
    expect(nativeTheme.fontFamily.sans).toBe('Plus Jakarta Sans Variable');
  });
});

describe('accessibility (WCAG AA, 4.5:1 for normal text)', () => {
  const pairs = roleNames
    .filter((role) => role.endsWith('-foreground'))
    .map((fg) => [fg.replace(/-foreground$/, ''), fg] as const)
    .filter(([bg]) => (roleNames as readonly string[]).includes(bg));

  for (const theme of ['light', 'dark'] as const) {
    for (const [bg, fg] of pairs) {
      it(`${theme}: ${fg} on ${bg}`, () => {
        const colors = tokens.colors[theme] as Record<string, string>;
        const ratio = contrastRatio(colors[fg] ?? '', colors[bg] ?? '');
        expect(
          ratio,
          `${colors[fg]} on ${colors[bg]} = ${ratio.toFixed(2)}`
        ).toBeGreaterThanOrEqual(4.5);
      });
    }
  }

  // Error messages and invalid labels use text-destructive straight on the page and on cards.
  for (const theme of ['light', 'dark'] as const) {
    for (const surface of ['background', 'card', 'popover'] as const) {
      it(`${theme}: destructive text readable on ${surface}`, () => {
        const colors = tokens.colors[theme];
        const ratio = contrastRatio(colors.destructive, colors[surface]);
        expect(ratio, `${colors.destructive} on ${colors[surface]}`).toBeGreaterThanOrEqual(4.5);
      });
    }
  }

  it('contrastRatio matches known values', () => {
    expect(contrastRatio('#FFFFFF', '#000000')).toBeCloseTo(21, 0);
    expect(contrastRatio('#FFFFFF', '#0F7B5F')).toBeCloseTo(5.23, 2);
  });
});
