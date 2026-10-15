#!/usr/bin/env bash
# Fails when code or data changed since BASE but CHANGELOG.md didn't (see "Changelog (required)" in AGENTS.md).
# Changes only to Markdown files or to generated guides in output/ don't need an entry.
# A commit message containing [skip changelog] skips the check.
# Usage: scripts/ci/check-changelog.sh <base-sha>
set -euo pipefail
BASE="${1:-}"
if [[ -z "$BASE" || "$BASE" =~ ^0+$ ]] || ! git cat-file -e "$BASE^{commit}" 2>/dev/null; then
  echo "No base commit to compare with; skipping the changelog check."
  exit 0
fi
if git log --format=%B "$BASE..HEAD" | grep -qi '\[skip changelog\]'; then
  echo "Changelog check skipped by [skip changelog]."
  exit 0
fi
changed="$(git diff --name-only "$BASE" HEAD)"
needs="$(echo "$changed" | grep -vE '\.md$|^output/' || true)"
if [[ -z "$needs" ]]; then
  echo "Only docs or generated guides changed; no changelog entry needed."
  exit 0
fi
if echo "$changed" | grep -qx 'CHANGELOG.md'; then
  echo "CHANGELOG.md updated."
  exit 0
fi
echo "::error file=CHANGELOG.md::These files changed but CHANGELOG.md wasn't updated. Add a line under [Unreleased] (see AGENTS.md):"
echo "$needs" | sed 's/^/  /'
exit 1
