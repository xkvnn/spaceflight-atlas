# Graph Report - spaceflight-atlas  (2026-12-04)

## Corpus Check
- 22 files · ~12,099 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 1, .css 1)

## Summary
- 166 nodes · 293 edges · 10 communities
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6ca499d4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- viewer.ts
- trajectories.test.mjs
- orbits.ts
- [...mission].astro
- package.json
- changeView
- body-portraits.ts
- Spaceflight Atlas
- Spaceflight Atlas
- readout

## God Nodes (most connected - your core abstractions)
1. `drawMap()` - 17 edges
2. `changeView()` - 13 edges
3. `encounterProjection()` - 9 edges
4. `catalog` - 8 edges
5. `position()` - 8 edges
6. `scripts` - 6 edges
7. `bodyPortrait()` - 6 edges
8. `locales` - 6 edges
9. `Locale` - 6 edges
10. `siteName` - 6 edges

## Surprising Connections (you probably didn't know these)
- `drawMap()` --calls--> `hasRings()`  [EXTRACTED]
  src/viewer.ts → src/body-portraits.ts
- `drawMap()` --calls--> `portraitBottom()`  [EXTRACTED]
  src/viewer.ts → src/body-portraits.ts
- `drawMap()` --calls--> `bodyPortrait()`  [EXTRACTED]
  src/viewer.ts → src/body-portraits.ts
- `changeView()` --calls--> `clamp()`  [EXTRACTED]
  src/viewer.ts → src/orbits.ts
- `changeView()` --calls--> `hasRings()`  [EXTRACTED]
  src/viewer.ts → src/body-portraits.ts

## Import Cycles
- None detected.

## Communities (10 total, 0 thin omitted)

### Community 0 - "viewer.ts"
Cohesion: 0.05
Nodes (33): Body, clock, Data, date, dateTime, detailButtons, Encounter, eventButtons (+25 more)

### Community 1 - "trajectories.test.mjs"
Cohesion: 0.17
Nodes (12): calendar(), output, positionSample(), spacecraftSamples(), speedSample(), vectors(), bodies, catalog (+4 more)

### Community 2 - "orbits.ts"
Cohesion: 0.16
Nodes (23): AU, clamp(), dot(), encounterProjection(), interpolation(), missionProjection(), mix(), pathBetween() (+15 more)

### Community 3 - "[...mission].astro"
Cohesion: 0.11
Nodes (21): portraitViewBox, bodyDescriptions, bodyGroupLabels, content, EventCopy, Locale, locales, MissionCopy (+13 more)

### Community 4 - "package.json"
Cohesion: 0.15
Nodes (13): dependencies, astro@^5.18.0, name, private, scripts, build, data, dev (+5 more)

### Community 5 - "changeView"
Cohesion: 0.25
Nodes (8): hasRings(), changeView(), flybyPortraitOffset(), focusEvent(), layoutTimelineMarkers(), pick(), showTimelineHint(), updateStory()

### Community 6 - "body-portraits.ts"
Cohesion: 0.23
Nodes (11): bodyPortrait(), drawRings(), IllustratedBody, PlanetaryBody, Portrait, portraitBottom(), portraits, RingBand (+3 more)

### Community 7 - "Spaceflight Atlas"
Cohesion: 0.29
Nodes (6): Dữ liệu và biểu đồ, Kiểm tra và triển khai, Nội dung và nhiệm vụ, Spaceflight Atlas, Thiết kế Bay sượt, Thiết kế Góc nghiêng

### Community 8 - "Spaceflight Atlas"
Cohesion: 0.40
Nodes (4): Chạy bản dựng có sẵn, Dữ liệu, Phát triển, Spaceflight Atlas

### Community 9 - "readout"
Cohesion: 0.40
Nodes (5): pause(), readout(), renderPositions(), togglePlayback(), updateLinks()

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `catalog` connect `trajectories.test.mjs` to `viewer.ts`, `[...mission].astro`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `viewer.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05263157894736842 - nodes in this community are weakly interconnected._
- **Why does `bodies` connect `trajectories.test.mjs` to `viewer.ts`, `body-portraits.ts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `[...mission].astro` be split into smaller, more focused modules?**
  _Cohesion score 0.11088709677419355 - nodes in this community are weakly interconnected._
- **Why does `encounterProjection()` connect `orbits.ts` to `viewer.ts`, `trajectories.test.mjs`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._