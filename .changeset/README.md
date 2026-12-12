# Changesets

Every PR that changes a package adds a changeset: run `pnpm changeset`, pick the bump
(patch = fix, minor = new component, major = breaking change + migration note) and write one line
for the changelog. Before merge, run `pnpm version-packages` in the same PR. After merge, the
`release` workflow publishes the new version to GitHub Packages. All three packages share one version.
