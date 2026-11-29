#!/bin/sh
# Builds the app with prototype mode off (PROTOTYPE=on to prove the check can fail) and scans the bundle for the
# prototype badge marker, and for the MSW worker file unless protolane.config.json says the app ships its own.
# Exit 0 none found, 1 fake code found, 2 build failed. Mode rules: <prototype>/mode.ts.
root=$(cd "$(dirname "$0")/../.." && pwd)
key() { node -p "require('$root/protolane.config.json').$1 ?? ''"; }
cd "$root/$(key app)" || exit 2
out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT
PROTOTYPE=${PROTOTYPE:-off} npx vite build --outDir "$out" --emptyOutDir --logLevel warn || exit 2
found=$(grep -rl 'data-prototype-badge' "$out")
[ "$(key ownServiceWorker)" = true ] || found="$found$(find "$out" -name mockServiceWorker.js)"
found=$(printf '%s' "$found" | sed "s|$out/||g")
if [ -n "$found" ]; then
  echo "check-prod-bundle: fake code in the build:" "$found" >&2
  exit 1
fi
echo "check-prod-bundle: no prototype marker or fake worker in the build"
