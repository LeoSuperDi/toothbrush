# Tests

Browser checks for Galactic Brush Patrol. Needs Node, Python 3 and [Playwright](https://playwright.dev) with Chromium installed.

```bash
npm install        # fetches three.js 0.128 for the offline test pages
bash run-all.sh    # builds the test pages and runs everything (about 5 minutes with software rendering)
```

`build.py` writes test copies of `../index.html` into `out/`. They load three.js from `node_modules`, expose `window.__t` and `window.__a` so tests can reach inside the app, and run the clock 12 times faster (`#test`). Screenshots land in `out/shots/`.

| Script | What it checks |
|---|---|
| `streak.js` | A day counts at 2 of 3 patrols; the home-screen messages; time is frozen |
| `clock.js` | The brushing clock keeps up with real time through a 1 second stall |
| `audio.js` | Every sound of every world renders: none silent, none clipping |
| `landmarks.js [worlds]` | All stop models draw something (sheet in `out/shots/landmarks.png`) |
| `glow.js` | No colour brighter than its alpha in the 3D canvases (the iPhone speckle bug) |
| `layout.js [width]` | Every screen at 320, 360, 375, 390 and 430 px: nothing off-screen, no clipped text, no squeezed cards |
| `e2e.js [page]` | A full patrol, the one-patrol lock and the archive counts, in 3D (`test3d.html`) and 2D (`test2d.html`) |

Set `APP_HTML` to build the pages from a different copy of the app.
