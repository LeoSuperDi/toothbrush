# toothbrush

**Galactic Brush Patrol**: a phone web app that makes brushing your teeth a two-minute space mission.

Open `index.html` in a phone browser (or turn on GitHub Pages for this repo) and tap **Ignite**.

## How it works

- **Spin** the system scanner to jump to a random world. Inner orbits are common, outer orbits are rare.
- **Brush** for two minutes while your ship flies to six stops on that world, one for each part of your mouth. There's a spit break in the middle.
- **Collect** the world's relic. Repeats stack up in the archive (×2, ×3…).
- There are three patrols a day: morning (4 AM–noon), midday (noon–6 PM) and night (6 PM–4 AM). You can fly one world per patrol, and a day counts toward your streak once you've flown two of them.
- You can't stop early. Hold the abandon button for 3 seconds to quit.

## Rarity and saber colour

| Tier | Odds | Saber |
|---|---|---|
| Common | 54% | blue |
| Uncommon | 26% | green |
| Rare | 12% | red |
| Legendary | 5% | purple |
| Mythic | 2.2% | orange |
| Onyx | 0.8% | black |

## Tech

A single self-contained `index.html`. three.js (loaded from a CDN) draws the 3D scanner, buildings and relics. Without WebGL it falls back to 2D drawings. Progress is saved in the browser's local storage.

A fan project with original names and art, not affiliated with Lucasfilm.

## Tests

```bash
cd tests && npm install && bash run-all.sh
```

Needs [Playwright](https://playwright.dev) with Chromium. The suite builds test copies of `index.html`, then checks the streak rule, the brushing clock, every world's sounds, all 126 stop models, iPhone glow colours, the layout of every screen at five phone sizes, and a full patrol in 3D and in the 2D fallback. See `tests/README.md`.

## Code map

`docs/code-map/` holds a [graphify](https://graphify.com) map of the app's code. Rebuild it with `bash tools/code-map.sh` (needs `pip install graphifyy`).
