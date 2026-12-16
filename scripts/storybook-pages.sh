#!/usr/bin/env bash
# KAN-51: Storybook previews on GitHub Pages (branch `gh-pages`, free for public repos).
#
#   scripts/storybook-pages.sh publish <folder> <static-dir>   copy a built Storybook into <folder>/
#   scripts/storybook-pages.sh remove  <folder>                 delete <folder>/ (PR closed)
#
# <folder> is `main` or `pr-<number>`. Site: https://<owner>.github.io/<repo>/<folder>/
# Runs inside a checkout of this repo whose `origin` can push (actions/checkout keeps the token).
# Only the gh-pages branch is touched, never main. Other folders are left as they are, and the
# root index.html (list of previews) is rebuilt each time. A push that loses a race is retried.
set -euo pipefail

BRANCH="${PAGES_BRANCH:-gh-pages}"
ACTION="${1:-}"
FOLDER="${2:-}"
SRC="${3:-}"

usage() {
  echo "usage: $0 publish <main|pr-N> <static-dir> | remove <main|pr-N>" >&2
  exit 2
}

[[ "$FOLDER" =~ ^(main|pr-[0-9]+)$ ]] || usage
case "$ACTION" in
  publish) [[ -f "$SRC/index.html" ]] || { echo "No Storybook build in '$SRC'" >&2; exit 1; } ;;
  remove) ;;
  *) usage ;;
esac
[[ -n "$SRC" ]] && SRC="$(cd "$SRC" && pwd)"

WORK="$(mktemp -d)"
# shellcheck disable=SC2329 # called by the EXIT trap
cleanup() {
  git worktree remove --force "$WORK" >/dev/null 2>&1 || rm -rf "$WORK"
  git branch -D "tmp-$BRANCH" >/dev/null 2>&1 || true
}
trap cleanup EXIT

write_index() {
  {
    echo '<!doctype html><html lang="en"><head><meta charset="utf-8">'
    echo '<meta name="robots" content="noindex"><title>KiranaMart design system previews</title></head>'
    echo '<body style="font-family:system-ui,sans-serif;max-width:40rem;margin:2rem auto">'
    echo '<h1>KiranaMart design system: Storybook</h1><ul>'
    [[ -d main ]] && echo '<li><a href="main/">main (latest merged)</a></li>'
    while IFS= read -r d; do
      echo "<li><a href=\"$d/\">PR #${d#pr-}</a></li>"
    done < <(find . -maxdepth 1 -type d -name 'pr-*' -printf '%f\n' | sort -t- -k2 -n -r)
    echo '</ul></body></html>'
  } >index.html
}

git config --global --add safe.directory "$PWD" >/dev/null 2>&1 || true

for attempt in 1 2 3 4 5; do
  rm -rf "$WORK"
  git worktree prune
  if git fetch --quiet origin "$BRANCH" 2>/dev/null; then
    git worktree add --quiet --detach "$WORK" FETCH_HEAD
  else
    # First run: start an empty gh-pages branch with no history from main.
    git worktree add --quiet --detach "$WORK"
    (cd "$WORK" && git checkout --quiet --orphan "tmp-$BRANCH" && git rm -rfq . >/dev/null 2>&1 || true)
  fi

  (
    cd "$WORK"
    rm -rf "$FOLDER"
    if [[ "$ACTION" == publish ]]; then
      mkdir -p "$FOLDER"
      cp -R "$SRC"/. "$FOLDER"/
    fi
    touch .nojekyll # serve files as they are (no Jekyll processing)
    write_index
    git add -A .
    if git diff --cached --quiet; then
      echo "Nothing to change on $BRANCH."
      exit 0
    fi
    git -c user.name="github-actions[bot]" \
      -c user.email="41898282+github-actions[bot]@users.noreply.github.com" \
      commit --quiet -m "storybook: $ACTION $FOLDER"
    git push --quiet origin "HEAD:refs/heads/$BRANCH"
  ) && { echo "Storybook $ACTION $FOLDER: done."; exit 0; }

  echo "Push to $BRANCH failed (attempt $attempt), retrying..." >&2
  sleep $((attempt * 3))
done
echo "Could not update $BRANCH after 5 attempts." >&2
exit 1
