// Gives every package a pre-release version for a PR preview, e.g. 0.1.0-pr.12.3.
// Used only by the "Preview packages" CI job; the change is never committed.
// Usage: node scripts/preview-version.mjs <pr-number> <run-number>
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [pr, run] = process.argv.slice(2);
if (!/^\d+$/.test(pr ?? '') || !/^\d+$/.test(run ?? '')) {
  console.error('Usage: node scripts/preview-version.mjs <pr-number> <run-number>');
  process.exit(1);
}

for (const dir of readdirSync('packages')) {
  const file = join('packages', dir, 'package.json');
  const pkg = JSON.parse(readFileSync(file, 'utf8'));
  const base = pkg.version.split('-')[0];
  pkg.version = `${base}-pr.${pr}.${run}`;
  writeFileSync(file, `${JSON.stringify(pkg, null, 2)}\n`);
  console.log(`${pkg.name} -> ${pkg.version}`);
}
