#!/usr/bin/env bash
#
# integrate.sh — composite candidate build for Productivity Protocols and the
# Evidence Press host. The root generator owns the main site and /productivity/;
# the subsystem generator owns /protocols/. This script validates and mounts both
# into one generated dist/ candidate.
#
# It does NOT deploy. `wrangler pages deploy` is a maintainer step, deliberately
# left out. See deploy/README.md.
#
# NOTE: this replaces generated dist/ output. dist/ is ignored, but the command is
# still intended for deliberate review/deploy preparation because it rebuilds the
# complete publication candidate.
set -euo pipefail
# Report mode changes only the output destination. Every build still scans the
# joined payload after mounting protocols. Reserve stdout for that JSON alone.
PROTOCOLS_ONLY=0
case "$#:${1:-}" in
  0:) exec 3>/dev/null ;;
  1:--public-text-report) exec 3>&1; exec 1>&2 ;;
  # Seal of content commit A: the ledger hashes only protocols/dist, and the one
  # composite build of the ledger-only commit B (tools/build-artifact.js prepare)
  # rebuilds, gates and mounts everything. dist/ is not touched here.
  1:--protocols-only) PROTOCOLS_ONLY=1; exec 3>/dev/null ;;
  *) echo 'usage: integrate.sh [--public-text-report | --protocols-only]' >&2; exit 2 ;;
esac
if [[ -n "${EP_ATLAS_BASELINE_ONLY:-}" ]]; then
  echo 'integrate.sh: EP_ATLAS_BASELINE_ONLY is an authoring-only build.js mode; refusing a composite build' >&2
  exit 2
fi
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"   # evidence-press-site
cd "$ROOT"

if (( PROTOCOLS_ONLY )); then
  echo "protocols only: gates and build for the commit-A seal (no main site, no mount)"
  node protocols/tools/verify-all.js --no-build
  if [[ "${REQUIRE_COMMITTED_MANIFESTS:-0}" == "1" ]]; then
    git diff --exit-code -- 'protocols/protocols/*/MANIFEST.json'
  fi
  node protocols/build-protocols.js
  echo "done: protocols/dist/ built; dist/ untouched"
  exit 0
fi

echo "1/7  main site build  (build.js -> dist/)"
node build.js

echo "2/7  thumbnail gate    (every release -> repo copy; central mirror on maintainer Mac)"
node tools/make-thumb.js --check

echo "3/7  protocol gates    (schemas, examples, pilot controls, hostile fixtures)"
node protocols/tools/verify-all.js --no-build
if [[ "${REQUIRE_COMMITTED_MANIFESTS:-0}" == "1" ]]; then
  git diff --exit-code -- 'protocols/protocols/*/MANIFEST.json'
fi

echo "4/7  protocols build  (protocols/build-protocols.js -> protocols/dist/)"
node protocols/build-protocols.js

echo "5/7  starter replay   (fresh extraction -> 31 pilot controls)"
node protocols/tools/test-starter-kit.js

echo "6/7  mount            (protocols/dist -> dist/protocols/)"
rm -rf dist/protocols
cp -R protocols/dist dist/protocols

echo "7/7  sitemap merge    (fold /protocols/ page URLs into dist/sitemap.xml)"
node tools/merge-protocols-sitemap.js

# Finder may recreate this ignored cache between builds. It is never a public
# site input and the full-payload scanner must not be asked to interpret it.
rm -f dist/.DS_Store

# Scan the mounted payload too: protocol downloads and pages are public bytes.
node tools/check-public-text.js --built >&3

echo "done: merged site in dist/  ·  /protocols/ is available and in the main sitemap"
echo "verify locally:  python3 -m http.server 8080 -d dist   # then open /protocols/"
echo "deploy (MAINTAINER step, not run here):  wrangler pages deploy dist"
