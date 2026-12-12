// Runs before a release on main. Stops the release when:
// - a changeset was merged without running `pnpm version-packages` in the PR, or
// - a package still has version 0.0.0 (never versioned).
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const pending = readdirSync('.changeset').filter((f) => f.endsWith('.md') && f !== 'README.md');
if (pending.length > 0) {
  console.error(`Unreleased changesets on main: ${pending.join(', ')}`);
  console.error('Open a KAN PR that runs `pnpm version-packages` and commits the result.');
  process.exit(1);
}

for (const dir of readdirSync('packages')) {
  const pkg = JSON.parse(readFileSync(join('packages', dir, 'package.json'), 'utf8'));
  if (pkg.version === '0.0.0') {
    console.error(
      `${pkg.name} has version 0.0.0. Add a changeset and run \`pnpm version-packages\`.`
    );
    process.exit(1);
  }
}
console.log('Release check passed.');
