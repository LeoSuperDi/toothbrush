#!/usr/bin/env bash
# Rebuilds docs/code-map/ with graphify (pip install graphifyy).
# graphify reads code files, not HTML, so the page's inline <script> and <style> are split out first.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; TMP="$(mktemp -d)"; mkdir "$TMP/galactic-brush-patrol"
python3 - "$ROOT/index.html" "$TMP/galactic-brush-patrol" <<'PY'
import re, sys
s = open(sys.argv[1]).read()
open(sys.argv[2] + '/app.js', 'w').write(max(re.findall(r'<script>(.*?)</script>', s, re.S), key=len))
open(sys.argv[2] + '/styles.css', 'w').write('\n'.join(re.findall(r'<style>(.*?)</style>', s, re.S)))
PY
(cd "$TMP" && graphify update galactic-brush-patrol)
mkdir -p "$ROOT/docs/code-map"
cp "$TMP/galactic-brush-patrol/graphify-out/GRAPH_REPORT.md" "$TMP/galactic-brush-patrol/graphify-out/graph.json" "$ROOT/docs/code-map/"
echo "Code map written to docs/code-map/"
