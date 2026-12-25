#!/usr/bin/env bash
# Zero-dependency VS Code / Cursor .vsix packager for Smoke (0 npm / 0 vsce required)
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
VERSION="$(node -p 'require(process.argv[1]).version' "$ROOT_DIR/package.json")"
OUT_VSIX="${1:-$ROOT_DIR/smoke-vscode-${VERSION}.vsix}"
STAGE="$(mktemp -d)"
trap 'rm -rf "$STAGE"' EXIT

mkdir -p "$STAGE/extension"
cp -R \
  "$ROOT_DIR/package.json" \
  "$ROOT_DIR/extension.js" \
  "$ROOT_DIR/commands.js" \
  "$ROOT_DIR/binary.js" \
  "$ROOT_DIR/snippets.json" \
  "$ROOT_DIR/smoke.png" \
  "$ROOT_DIR/language-configuration.json" \
  "$ROOT_DIR/README.md" \
  "$ROOT_DIR/CHANGELOG.md" \
  "$ROOT_DIR/syntaxes" \
  "$ROOT_DIR/themes" \
  "$STAGE/extension/"

cp "$ROOT_DIR/LICENSE" "$STAGE/extension/LICENSE.txt"

cat > "$STAGE/[Content_Types].xml" <<'XML'
<?xml version="1.0" encoding="utf-8"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension=".png" ContentType="image/png" />
  <Default Extension=".json" ContentType="application/json" />
  <Default Extension=".js" ContentType="application/javascript" />
  <Default Extension=".md" ContentType="text/markdown" />
  <Default Extension=".txt" ContentType="text/plain" />
  <Default Extension=".vsixmanifest" ContentType="text/xml" />
</Types>
XML

node "$ROOT_DIR/scripts/vsix-manifest.js" > "$STAGE/extension.vsixmanifest"

(cd "$STAGE" && zip -qr extension.vsix "[Content_Types].xml" "extension.vsixmanifest" "extension")
install -m 644 "$STAGE/extension.vsix" "$OUT_VSIX"
echo "Packed installable VSIX -> $OUT_VSIX ($(du -h "$OUT_VSIX" | awk '{print $1}'))"
echo "Install in VS Code / Cursor: code --install-extension \"$OUT_VSIX\""
