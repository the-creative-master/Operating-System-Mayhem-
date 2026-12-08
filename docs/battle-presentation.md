# Shared RPG / fight presentation

## Rendering contract

`src/battle-presentation.js` is embedded by `node tools/embed-battle.cjs`.

- `renderRpgScenery` renders the actual shared background plus architectural scenery. Generic world rooms use `drawWorldArchitecture(a, true)`; foreground solids, door/ladder mechanics, platforms, characters and HUD remain separate.
- Special scenes share house interiors, Chapter 4 sky/architecture, giant-tree/crane/ruin landmarks, or the recital hall. Their RPG and arena renderers call the same functions.
- `captureBattleEntry` stores a small validated scenery descriptor in the existing battle entry: camera x/y, scene time, active world room, house room and door-leaf states. No canvas or image payload is serialized.
- `ensureBattleScenery` caches an offscreen canvas, keyed by boss, descriptor and quality setting. It reconstructs from the saved entry on reload, falls back to the appropriate approach for direct rematches, and retains the captured setting through victory. Art-load completion invalidates any premature cache.
- The Arch base set is the same hall approached in `concertDoor`; phase 2/3 root-engine scenery is an intentional musical takeover, with a warm return in phase 4. Existing screensaver, BSOD and ME crash mechanics remain intentional exceptions to the unchanged-base-scene rule.

## Readability and scope

HUD text fits bounded cells. Boss-bar labels no longer use two different fonts overlaid on one another. Controls occupy a separate right-header column; pickup timers and DPS no longer share the same footer span. Arch phase/time/progress labels are rendered after the header plate, not underneath it. Decorative stage lettering behind the crown was removed. Effect and critical-condition badges use separate spans.

Additional scenery and Arch regalia do not add hitboxes, attack schedules or altered music. The fixed recording, 1,978 musical events / 49 accents, four phase boundaries, campaign/practice HP distinction, shop and reward rules are retained. A visually dense bullet pattern will necessarily contain intersecting attack trajectories; the work does not claim zero intersections in every possible gameplay state.

## Validation

- `node tests/headless.cjs`: full campaign/combat/route/save/economy/Arch regressions pass.
- `tests/browser-battle-presentation.cjs`: desktop 1280×720 and tablet 740×800; 41 encounter scenery-entry and descriptor-reload pixel matches per viewport (39 roster bosses + Legion + custom), normal fight renderer continuity, 164 RPG/fight captures plus 16 Arch phase/quality captures, disjoint header-control boxes and zero page errors. Camera/phase placement is an explicit render fixture, not movement traversal.
- `tests/browser-arch-recording.cjs`: unchanged actual recording hash, 343.155646 s decoding, actual Web Audio transport and fixed score dispatch, attack/telegraph renders and both viewports. Musical phrase-boundary certification remains out of scope.
- `tests/browser-chapter3.cjs`: shared house-scene refactor retains click/keyboard/stairs, door collision and reload behavior.
- `tests/browser-chapter4-story.cjs`: both viewports, shared architecture, physical BSOD/flight/stealth progression and three boss wins.
- `tests/browser-standalone.cjs`: final downloadable file rebuilt and passed under file://, including embedded verified audio, loader retry/cancellation, finite campaign HP and zero HTTP requests.

`downloads/Battle-Review.html` embeds the compact captures. Raw PNGs remain in ignored `.cache/epic-*` directories.
