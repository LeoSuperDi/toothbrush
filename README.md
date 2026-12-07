# toothbrush

**Galactic Brush Patrol**: a phone web app that makes brushing your teeth a two-minute space mission.

Open `index.html` in a phone browser (or turn on GitHub Pages for this repo) and tap **Ignite**.

## How it works

- **Spin** the system scanner to jump to a random world. Inner orbits are common, outer orbits are rare.
- **Brush** for two minutes while your ship flies to six stops on that world, one for each part of your mouth. There's a spit break in the middle.
- **Collect** the world's relic. Repeats stack up in the archive (×2, ×3…).
- There are three patrols a day: morning (4 AM–noon), midday (noon–6 PM) and night (6 PM–4 AM). You can fly one world per patrol, and flying all three keeps your streak.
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

## Developer mode

Tap the logo 7 times. You can pick any world, speed up time (up to 30×), skip stops, and ignore the one-world-per-patrol lock. Dev runs never touch your streak, relics or history.

## Tech

A single self-contained `index.html`. three.js (loaded from a CDN) draws the 3D scanner, buildings and relics. Without WebGL it falls back to 2D drawings. Progress is saved in the browser's local storage.

A fan project with original names and art, not affiliated with Lucasfilm.
