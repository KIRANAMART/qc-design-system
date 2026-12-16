# qc-design-system

KiranaMart's own design system on shadcn/ui (approved 9 Dec 2026, docs 05 and 13). pnpm workspace, packages in `packages/`:
- `@kiranamart/tokens`: colours, typography, spacing, radius (one source for web and mobile)
- `@kiranamart/ui-web`: React components built on shadcn/ui + Tailwind
- `@kiranamart/ui-native`: React Native components with NativeWind
Published to GitHub Packages with one shared semver version (Changesets). The scope is `@kiranamart` because GitHub Packages requires the owner name as scope; docs that say `@qc/...` mean these packages.

## Status
KAN-48 (DS-1) set up the workspace, build, tests, CI and release. KAN-49 (DS-2) added the tokens (green theme) and the web Storybook. KAN-50 added the web components (shadcn/ui on Base UI): PR A base components, PR B Form (`useAppForm`), Stepper (for Stepperize) and server-side DataTable; usage in `packages/ui-web/README.md`. KAN-52 added shared admin components (PriceTag, OrderStatusBadge, PermissionGate, PageHeader, EmptyState, StatCard). KAN-51 publishes Storybook to GitHub Pages: every PR gets a preview link comment, `main` is always at `/main/`. Native Storybook with APP-3.

## Commands (pnpm 10, Node 22)
| Task | Command |
|---|---|
| Install | `pnpm install` |
| Build all packages | `pnpm build` (tsc per package into `dist/`) |
| Type check | `pnpm typecheck` |
| Lint / format | `pnpm lint` (oxlint), `pnpm format` (oxfmt) |
| **Tests** | `pnpm test` (Vitest, files `packages/*/src/**/*.test.ts(x)`) |
| Storybook | `pnpm storybook` (http://localhost:6006), `pnpm build-storybook` |
| **Storybook check** | `pnpm build-storybook && pnpm test:e2e` (Playwright, `e2e/`: token check + axe accessibility check on every component story) |
| Release | `pnpm changeset`, then `pnpm version-packages` in the same PR; the `release` workflow publishes after merge |

CI: `pr-checks.yml` runs governance + shared `node-quality.yml@v1` (required check "quality / Node quality (lint, typecheck, test, build)"), "Storybook (build + token check)" "Preview packages" (pre-release `x.y.z-pr.<PR>.<run>`, dist-tag `pr-<PR>`) and "Storybook preview link" (KAN-51: `scripts/storybook-pages.sh` pushes the build to branch `gh-pages` under `pr-<PR>/`, `scripts/storybook-pr-comment.sh` keeps one link comment). `storybook-pages.yml` publishes `main/` on merge and deletes a PR's folder when it closes. Site: https://kiranamart.github.io/qc-design-system/ (Settings > Pages = branch `gh-pages`, `/`). `release.yml` publishes on merge to main.

## Rules
- Apps never restyle a component locally; change it here and release a new version.
- Every component has a Storybook story and works in light and dark themes; it must pass the axe check (`e2e/a11y.spec.ts`).
- ui-web styles only with token classes (test `src/lib/tokens-only.test.ts`); no hex/rgb or Tailwind palette colours.
- Breaking changes need a major version bump and a migration note.
- Every PR that changes a package has a changeset and runs `pnpm version-packages` before merge; `scripts/check-release.mjs` stops a release that skipped it.
- `react`, `react-dom`, `react-native`, `@tanstack/react-form`, `@tanstack/react-table` (and optional `@stepperize/react`) are peer dependencies; `autoInstallPeers` is off, so add what a package needs for its tests as a devDependency.
- The npm token never goes in the repo `.npmrc` (registry line only).
- Tokens: change colours only in `packages/tokens/src/primitives.ts`; roles live in `semantic.ts`. Outputs (`tokens.css`, `tailwind.css`, `nativeTheme`) are generated, never hand-edited. Every `X-foreground` must pass 4.5:1 on `X` (test).

## How we work (all KiranaMart repos)
- Every change starts from a Jira ticket in project **KAN** (kiranamartshop.atlassian.net).
- Branch: `KAN-123-short-name` from `main`. Commits and PR title start with `KAN-123: `.
- Never push to `main`. Open a PR and fill the template: paste the Jira acceptance criteria the bot posts, tick only what is really done, tick the Definition of Done.
- PR checks that must be green: Jira key in branch/title, Jira acceptance criteria ticked, Definition of Done ticked, secret scan (gitleaks), plus this repo's own quality job.
- Rules: [CONTRIBUTING.md](CONTRIBUTING.md) and the [working agreement](https://github.com/KIRANAMART/qc-ci-templates/blob/main/WORKING_AGREEMENT.md).

## Design docs (source of truth for requirements)
| Doc | Link |
|---|---|
| 01 BRD | https://claude.ai/artifact/JTCgwKczSLmZze9zcMJ43w |
| 02 Questionnaire and decision register | https://claude.ai/artifact/R8cbQzzZYrVgCoAWe9CrpC |
| 03 SRS | https://claude.ai/artifact/6rgPpw854w5VnDjYR7HTc4 |
| 04 Solution architecture HLD/LLD | https://claude.ai/artifact/1MQMzWm4Z4xTzq8EPTjha4 |
| 05 App architecture web and mobile | https://claude.ai/artifact/HMGKFegPAH3rUNrb1WpBnM |
| 06 DB design and ERD | https://claude.ai/artifact/79VxMBMY1ZtptHvjjP1XgG |
| 07 API and integration contracts | https://claude.ai/artifact/SrZXjdhHknnDG26tfYYETu |
| 08 Business workflows and state machines | https://claude.ai/artifact/NW66Hq5jYQi6ZNrWCbZSsp |
| 09 Security and privacy | https://claude.ai/artifact/9VoP5hiviHzfj2SzLc8iim |
| 10 DevOps and deployment | https://claude.ai/artifact/Hf4o6Vg9S92mU7pN2972Nd |
| 11 Roadmap and milestones | https://claude.ai/artifact/PvrnXChC1ZoqnMXayCXooi |
| 12 Claude Code skills and plugins | https://claude.ai/artifact/Jgd5AU6LWepc7fUMK91z93 |
| 13 Admin web modules and theme | https://claude.ai/artifact/7Y8944sJj8UgRVEte1MGqF |
| 14 Sprint 0 kickoff plan | https://claude.ai/artifact/Bq1ZFCtqpp8H64za8uCxFi |

## Never do
- **This repo is public.** Never commit secrets, API keys, tokens, passwords, `.env` files or customer data. Secrets live in AWS Secrets Manager; local values go in `.env` (git-ignored).
- Never push to `main`, force-push shared branches, or merge without green checks and a review.
- Never edit generated code by hand (generated API clients, lockfiles except through the package manager).
- Never disable, skip or delete a test or check to make CI pass. Fix the cause.
- Never add a dependency without saying why in the PR.
