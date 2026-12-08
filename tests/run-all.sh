#!/usr/bin/env bash
# Builds the test pages, then runs every check (about 5 minutes with software rendering).
cd "$(dirname "$0")"
[ -d node_modules/three ] || npm install --silent
python3 build.py || exit 1
fail=0
run() { echo; echo "== $*"; node "$@" || fail=1; }
run streak.js
run clock.js
run audio.js
run landmarks.js
run glow.js
run layout.js
run e2e.js test3d.html
run e2e.js test2d.html
echo
if [ $fail = 0 ]; then echo "ALL TESTS PASSED"; else echo "SOME TESTS FAILED"; exit 1; fi
