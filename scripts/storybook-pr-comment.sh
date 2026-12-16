#!/usr/bin/env bash
# KAN-51: post (or update) one "Storybook preview" comment on a PR.
#   scripts/storybook-pr-comment.sh <pr-number> <url>
# Needs GH_TOKEN (pull-requests: write) and GITHUB_REPOSITORY. The comment is found again by a
# hidden marker, so every push edits the same comment instead of adding a new one.
set -euo pipefail

PR="${1:?pr number}"
URL="${2:?preview url}"
REPO="${GITHUB_REPOSITORY:?}"
SHA="${PREVIEW_SHA:-}"
MARKER='<!-- kan-51-storybook-preview -->'

BODY="$MARKER
### Storybook preview

**$URL**

Built from \`${SHA:0:7}\` at $(date -u '+%Y-%m-%d %H:%M UTC'). GitHub Pages can take about a minute to show a new build.
Light/dark switch is in the toolbar; the Accessibility tab shows axe results per story.
The preview is deleted when this PR is closed."

ID=""
for page in 1 2 3 4 5 6 7 8 9 10; do
  JSON="$(gh api "repos/$REPO/issues/$PR/comments?per_page=100&page=$page")"
  ID="$(jq -r --arg m "$MARKER" '[.[] | select(.body | startswith($m)) | .id] | first // empty' <<<"$JSON")"
  [[ -n "$ID" || "$(jq length <<<"$JSON")" -lt 100 ]] && break
done

if [[ -n "$ID" ]]; then
  gh api -X PATCH "repos/$REPO/issues/comments/$ID" -f body="$BODY" --silent
  echo "Updated comment $ID"
else
  gh api -X POST "repos/$REPO/issues/$PR/comments" -f body="$BODY" --silent
  echo "Posted new comment"
fi
