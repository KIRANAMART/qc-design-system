# qc-design-system

KiranaMart's own design system on shadcn/ui. One repo, three npm packages, one shared version:

| Package | What it holds |
|---|---|
| `@kiranamart/tokens` | Colours, typography, spacing, radius (one source for web and mobile) |
| `@kiranamart/ui-web` | React components built on shadcn/ui + Tailwind |
| `@kiranamart/ui-native` | React Native components with NativeWind |

The scope is `@kiranamart` (not `@qc`) because GitHub Packages only accepts the owner's name as the npm scope.

## Develop
Node 22 and pnpm 10 (`corepack enable`).

| Task | Command |
|---|---|
| Install | `pnpm install` |
| Build all packages | `pnpm build` |
| Type check | `pnpm typecheck` |
| Lint / format | `pnpm lint`, `pnpm format` |
| Tests | `pnpm test` (Vitest, `packages/*/src/**/*.test.ts(x)`) |
| Storybook | `pnpm storybook` → http://localhost:6006 (Tokens pages + components; light/dark switch in the toolbar, Accessibility tab per story) |
| Storybook online | https://kiranamart.github.io/qc-design-system/main/ (latest `main`); every PR gets its own link `.../pr-<number>/` as a PR comment |
| Storybook check | `pnpm build-storybook && pnpm test:e2e` (Playwright: tokens + axe accessibility on every story) |

## Release (Changesets)
1. In your KAN PR, run `pnpm changeset`: pick the bump (patch = fix, minor = new component, major = breaking change + migration note) and write one changelog line.
2. Before merge, in the same PR, run `pnpm version-packages` and commit the new versions and CHANGELOGs.
3. Every PR push publishes a preview (`0.1.0-pr.<PR>.<run>`, dist-tag `pr-<PR>`) so an app can try it.
4. After merge, the `release` workflow publishes the new version to GitHub Packages and pushes tags like `@kiranamart/tokens@0.1.0`.

## Use in an app
GitHub Packages needs a token even for public packages.
```bash
# in the app repo: .npmrc (commit this line, it has no secret)
@kiranamart:registry=https://npm.pkg.github.com
# on your machine only: ~/.npmrc (never commit this)
//npm.pkg.github.com/:_authToken=<classic PAT with read:packages>
```
Then `pnpm add @kiranamart/tokens @kiranamart/ui-web`.

## How we work
- Branch from a Jira ticket: `KAN-123-short-name`; PR title `KAN-123: Short title`.
- Every PR must pass: Jira link, Jira acceptance criteria ticked, Definition of Done ticked, secret scan, and `quality / Node quality (lint, typecheck, test, build)`.

Read [CONTRIBUTING.md](CONTRIBUTING.md) before your first PR, and the [working agreement](https://github.com/KIRANAMART/qc-ci-templates/blob/main/WORKING_AGREEMENT.md).

> This repository is **public**. Never commit secrets, keys, passwords or customer data.
