import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * AC "components use tokens only": no hex/rgb/hsl/oklch colours and no Tailwind palette colours
 * (bg-red-500, text-white, ...) anywhere in ui-web source. Use token classes like bg-primary instead.
 */
const root = join(import.meta.dirname, '..');
const palette =
  'slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose';
const rules: [string, RegExp][] = [
  ['hex colour', /#[0-9a-fA-F]{3,8}\b/],
  ['rgb/hsl/oklch colour', /\b(rgba?|hsla?|oklch|oklab)\(/],
  ['Tailwind palette colour', new RegExp(`\\b[a-z-]+-(${palette})-\\d{2,3}\\b`)],
  [
    'black/white utility',
    /\b(bg|text|border|ring|fill|stroke|outline|shadow|from|to|via)-(black|white)\b/
  ]
];

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return files(path);
    return /\.(tsx?|css)$/.test(name) && !name.endsWith('.test.ts') ? [path] : [];
  });
}

describe('ui-web uses tokens only', () => {
  const sources = files(root);

  it('finds the component sources', () => {
    expect(sources.length).toBeGreaterThan(10);
  });

  for (const file of sources) {
    it(file.slice(root.length + 1), () => {
      const lines = readFileSync(file, 'utf8').split('\n');
      const problems = lines.flatMap((line, i) =>
        rules
          .filter(([, re]) => re.test(line))
          .map(([what]) => `line ${i + 1}: ${what}: ${line.trim()}`)
      );
      expect(problems).toEqual([]);
    });
  }
});
