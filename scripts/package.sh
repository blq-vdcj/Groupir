#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DIST_DIR="$ROOT_DIR/dist"
VERSION="$(python3 -c "import json; print(json.load(open('$ROOT_DIR/manifest.json'))['version'])")"
OUT_ZIP="$DIST_DIR/regroupini-v${VERSION}.zip"
OUT_XPI="$DIST_DIR/regroupini-v${VERSION}.xpi"

mkdir -p "$DIST_DIR"
rm -f "$OUT_ZIP" "$OUT_XPI"

cd "$ROOT_DIR"
zip -r -q "$OUT_ZIP" \
  manifest.json \
  icons/icon-48.png \
  icons/icon-96.png \
  icons/icon-128.png \
  src/

cp "$OUT_ZIP" "$OUT_XPI"

echo "AMO / Firefox packages built:"
echo "  - $OUT_ZIP"
echo "  - $OUT_XPI"
