# Graph Report - galactic-brush-patrol  (2026-12-08)

## Corpus Check
- 2 files · ~20,080 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 379 nodes · 946 edges · 18 communities (17 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 14 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- tone
- kit
- app.js
- canvasOf
- sub
- disc
- canopy
- smoke
- sys3Open
- pushCloud
- polyPath
- salt
- rain
- fillRelicPics
- .car
- radialTex
- 'ironmoon:dish'
- dome

## God Nodes (most connected - your core abstractions)
1. `kit()` - 146 edges
2. `tone()` - 33 edges
3. `sub()` - 23 edges
4. `disc()` - 22 edges
5. `rod()` - 18 edges
6. `canvasOf()` - 17 edges
7. `rng()` - 16 edges
8. `canopy()` - 14 edges
9. `groundJob()` - 13 edges
10. `finish()` - 12 edges

## Surprising Connections (you probably didn't know these)
- `finish()` --calls--> `save()`  [EXTRACTED]
  galactic-brush-patrol/app.js → galactic-brush-patrol/app.js  _Bridges community 9 → community 0_
- `sys3Spin()` --calls--> `save()`  [EXTRACTED]
  galactic-brush-patrol/app.js → galactic-brush-patrol/app.js  _Bridges community 9 → community 3_
- `sys3Spin()` --calls--> `audio()`  [EXTRACTED]
  galactic-brush-patrol/app.js → galactic-brush-patrol/app.js  _Bridges community 0 → community 3_
- `sys3Land()` --calls--> `tone()`  [EXTRACTED]
  galactic-brush-patrol/app.js → galactic-brush-patrol/app.js  _Bridges community 0 → community 8_
- `finish()` --calls--> `fillRelicPics()`  [EXTRACTED]
  galactic-brush-patrol/app.js → galactic-brush-patrol/app.js  _Bridges community 0 → community 13_

## Import Cycles
- None detected.

## Communities (18 total, 1 thin omitted)

### Community 0 - "tone"
Cohesion: 0.05
Nodes (58): aimAt(), airy(), ambient(), anvil(), audio(), beeps(), bell(), birds() (+50 more)

### Community 1 - "kit"
Cohesion: 0.04
Nodes (55): 'abyssia:outpost'(), 'abyssia:tower'(), arena(), 'ashkar:outpost'(), 'ashkar:palace'(), cantina(), 'crimsonmoor:cave'(), 'crimsonmoor:palace'() (+47 more)

### Community 2 - "app.js"
Cohesion: 0.04
Nodes (12): 'glacius:cave'(), 'glacius:tower'(), 'lumera:tree'(), 'massala:hangar'(), 'ochrava:cave'(), 'ochrava:tower'(), 'prairion:outpost'(), 'sporevale:lake'() (+4 more)

### Community 3 - "canvasOf"
Cohesion: 0.07
Nodes (44): bandTex(), bracketTex(), bridge(), buildSystem(), canvasOf(), cave(), 'crimsonmoor:tree'(), crystal() (+36 more)

### Community 4 - "sub"
Cohesion: 0.06
Nodes (36): 'abyssia:bridge'(), 'abyssia:cave'(), 'abyssia:hangar'(), 'abyssia:pit'(), 'arborea:cave'(), 'arborea:lake'(), 'arborea:tower'(), beast() (+28 more)

### Community 5 - "disc"
Cohesion: 0.09
Nodes (29): bones(), cloud(), compound(), 'corallis:dish:3'(), 'corallis:dish:5'(), 'corallis:hangar'(), 'corallis:lake'(), 'corallis:outpost'() (+21 more)

### Community 6 - "canopy"
Cohesion: 0.17
Nodes (17): 'arborea:bridge'(), 'arborea:palace'(), 'arborea:tree'(), 'bogmire:bridge'(), 'bogmire:cave'(), 'bogmire:dome'(), 'bogmire:lake'(), 'bogmire:tree'() (+9 more)

### Community 7 - "smoke"
Cohesion: 0.17
Nodes (12): 'ashkar:factory'(), 'ashkar:hangar'(), 'ashkar:lake'(), 'ashkar:pit'(), 'ecumen:cave'(), 'glassfall:factory'(), 'prairion:factory'(), shroom() (+4 more)

### Community 8 - "sys3Open"
Cohesion: 0.33
Nodes (12): disposeMat(), disposeTree(), fadeTree(), fit(), sys3ApplyHi(), sys3Arrive(), sys3Close(), sys3Land() (+4 more)

### Community 9 - "pushCloud"
Cohesion: 0.29
Nodes (10): cloudInit(), mergeSessions(), pushCloud(), renderHangar(), save(), saveLocal(), setSync(), setTag() (+2 more)

### Community 10 - "polyPath"
Cohesion: 0.42
Nodes (9): blobPts(), ice(), lavarock(), mesa(), polyPath(), rock(), ruin(), scorched() (+1 more)

### Community 11 - "salt"
Cohesion: 0.31
Nodes (8): salt(), scar(), 'vermillia:bridge'(), 'vermillia:cave'(), 'vermillia:dome'(), 'vermillia:factory'(), 'vermillia:outpost'(), 'vermillia:pit'()

### Community 12 - "rain"
Cohesion: 0.43
Nodes (8): rain(), sea(), 'tidewell:arena'(), 'tidewell:bridge'(), 'tidewell:factory'(), 'tidewell:hangar'(), 'tidewell:lake'(), 'tidewell:tower'()

### Community 13 - "fillRelicPics"
Cohesion: 0.33
Nodes (5): fillRelicPics(), job, holdEnd(), holdStart(), renderArchive()

### Community 14 - ".car"
Cohesion: 0.47
Nodes (5): 'ecumen:bridge'(), 'ecumen:cantina'(), 'ecumen:dome'(), 'ecumen:tower'(), towersAt()

### Community 15 - "radialTex"
Cohesion: 0.50
Nodes (4): 'duneholm:pit'(), pit(), radialTex(), wreck()

### Community 16 - "'ironmoon:dish'"
Cohesion: 0.67
Nodes (3): hull(), 'ironmoon:dish'(), 'ironmoon:pit'()

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `kit()` connect `kit` to `app.js`, `canvasOf`, `sub`, `disc`, `canopy`, `smoke`, `salt`, `rain`, `.car`, `radialTex`, `'ironmoon:dish'`, `dome`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Should `tone` be split into smaller, more focused modules?**
  _Cohesion score 0.0544464609800363 - nodes in this community are weakly interconnected._
- **Why does `sub()` connect `sub` to `app.js`, `salt`, `.car`?**
  _High betweenness centrality (0.010) - this node is a cross-community bridge._
- **Should `kit` be split into smaller, more focused modules?**
  _Cohesion score 0.03636363636363636 - nodes in this community are weakly interconnected._
- **Why does `VEH` connect `sub` to `app.js`, `salt`, `.car`?**
  _High betweenness centrality (0.008) - this node is a cross-community bridge._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.03773584905660377 - nodes in this community are weakly interconnected._
- **Should `canvasOf` be split into smaller, more focused modules?**
  _Cohesion score 0.07399577167019028 - nodes in this community are weakly interconnected._