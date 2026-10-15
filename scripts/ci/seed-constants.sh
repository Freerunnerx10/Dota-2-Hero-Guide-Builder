#!/usr/bin/env bash
# Seeds the OpenDota constants cache from the dotaconstants npm package, so tests run without calling OpenDota.
# Usage: scripts/ci/seed-constants.sh [version]
set -euo pipefail
VERSION="${1:-10.8.0}"
CACHE="${HOME}/.cache/dota-meta-guides"
WORK="$(mktemp -d)"
mkdir -p "$CACHE"
( cd "$WORK" && npm pack "dotaconstants@${VERSION}" --silent >/dev/null && tar xzf dotaconstants-*.tgz )
for name in heroes item_ids ability_ids abilities items patch; do
  cp "$WORK/package/build/${name}.json" "$CACHE/od_${name}.json"
done
rm -rf "$WORK"
echo "Seeded $CACHE from dotaconstants@${VERSION}"
