# FRAME rebuild 1 — recovery record

## What happened and what was rebuilt

The available checkout and saved patch contained the earlier physical-world campaign. The previously described FRAME files were absent from the workspace, Git history/reflog/stash, unreachable objects, saved patch artifacts and available GitHub branches. The cause of the missing workspace state is not established. This is a **reconstruction from the conversation**, not a claim of byte-for-byte recovery.

A stale browser cache can serve an older page. Ordinary browser caching cannot overwrite source files in this repository. FRAME does not upload browser cache or localStorage into source files. Its only persistent gameplay writes are the two namespaced localStorage saves, an editor backup and an explicitly requested JSON project download. No service worker is installed.

## Rebuilt content

The default entry is FRAME, a literal video-player window in the computer, not a desktop simulator or the old Square campaign. Twelve chapter activities follow the retained design:

1. The uninstall and interrupted evening-walk export; near-black SSD allocation, three recalled fragments, ASCII platforms, reversible plus cable, one recovery room, room key, physical backtrack, root lock, original System 6 with six real fragments, manual dropped victory key.
2. Allocation-channel carrier steering; three caption blocks rescue SUB.
3. Dynamic-linker circuit rotation; reconnect the deliberately severed decoder.
4. Automatic bouncing CPU cache ascent, wraparound and saved cyan anchors.
5. Four distinct source shots restored to source-time order through swaps.
6. Final-frame carry through encoder heat cycles and cooling pads.
7. Timed security-bus crossing, socket hiding and saved sockets.
8. A rewindable moving snapshot page; retain a backup without overwriting the present.
9. Four-lane visible rhythm clock; audio optional.
10. DMA flight through interrupt gates; all four checksum packets required.
11. Authorisation-seal chain; distinguish update approval from forged erasure.
12. Honest full IN/OUT range and render; original full Arch performance; saved choice for FRAME after the user's video is safe.

Each completed activity checkpoints before its canonical OS encounters. All 35 unique canonical bosses used by this story retain Game's definitions and attacks; the chapter-1-only System 6 split is six instead of legacy five. Debian and Windows 98 preserve their special pursuit/charge and fatal-floor/shutdown second-phase physics, redressed as linker/cache sections. They do not end automatically after phase one. Arch retains the exact recording SHA-1 `9fd17398cc369dc75cfab4eb97dc4f4f16196383` and full 343.155646-second four-phase chart. Early damage/kill attempts cannot finish it.

The final video is illustrated game fiction. The optional project download is JSON, not an encoded MP4 and not recovery of any real user file.

## Source and safety

- `src/frame-content.js`: chapter scripts, original boss keys, opening memories/platforms and audit records.
- `src/frame-runtime.js`: validation, progress, input, twelve activity controllers, battle/profile/save handoff.
- `src/frame-presentation.js`: video-player skin, source-shot art and distinct activity compositions.
- `src/frame-editor.js`: confirmed, backed-up FRAME-only chapter/boss/HP/ATK edits.
- `src/frame-integration.js`: narrow wrappers around the canonical Game. `?legacy=1` does not install them.
- `tools/embed-frame.cjs`: deterministic source embedding, boot handoff and chapter-1-only split override.
- `tools/build-frame.cjs`: embed, standalone build and SHA-256 integrity manifest; `--check` rejects stale files.
- `tools/serve-game.py`: one no-cache server; root redirects to a build-tagged URL, `/__build` reports the manifest, HTML conditional-cache reuse is disabled, and responses identify the build.

Build using `node tools/build-frame.cjs`. Preview using `python3 -u tools/serve-game.py --port 6773`, bound to 0.0.0.0. Use only that preview port. The standalone `downloads/Operating-System-Mayhem.html` embeds the exact recording and works without an asset server. Do not delete the game origin's storage while troubleshooting preview caching.

Compatibility: the original FRAME save keys `osm.computer-rpg.chapter1.v1` and `osm.computer-rpg.story.v1` are retained, with the prior canonical-boss marker, recovered bits/key flags, chapter records, prefix wins, checkpoints and build overrides validated. The earlier campaign's `osm2.save.v1` is not overwritten. Mid-jump positions and in-progress battle/audio clocks restart at safe entries. A completed Chapter 1 can proceed directly to Chapter 2. New Story is double-confirmed. F2 or the title/pause Save Editor opens a separate DOM dialog: edits require confirmation and save a pre-edit backup; 0 HP/ATK uses the normal finite chapter build.

## Tests actually executed

Disposable browser dependencies live in ignored `.cache/`:

```sh
npm install --prefix .cache/browser playwright @sparticuz/chromium
# Minimal sandboxes may lack the NSS/NSPR libraries Chromium needs.
# These are bundled in @sparticuz/chromium/bin/al2023.tar.br:
# Brotli-decompress and extract to .cache/browser-libs, then set:
export NODE_PATH="$PWD/.cache/browser/node_modules"
export LD_LIBRARY_PATH="$PWD/.cache/browser-libs/lib"
node tests/frame-model.cjs
node tests/browser-frame-opening.cjs
node tests/browser-frame-rebuild.cjs
node tests/browser-frame-touch.cjs
node tests/browser-frame-arch.cjs
node tests/headless.cjs
node tools/build-frame.cjs --check
```

- Model: unique chapter activities and 35 boss keys, previous-save compatibility, ordered unlocks and boss prefixes, task gates, stat/checkpoint bounds, complete-ending validation, embedded source parity and syntax.
- Opening: real keyboard at 1280×720 and real touch-event routing at 844×390 traverse the intro, all three memories, actual jumps, cable both ways, room key, reload, physical backtrack and locked root entrance. No position, inventory or completion injections finish this route. A **labelled canonical battle damage fixture** then checks the six fragments, followed by ordinary movement/manual key pickup and Chapter 2 handoff. This is not a claim of input-only combat victory.
- Continuation: eleven actual task update traversals using ordinary held/edge actions; chapter placement and puzzle selection are explicit fixtures. Then 34 pre-Arch canonical encounters use **labelled damage/position fixtures** to exercise identity, mortal builds, death/retry, special second phases, wins and unrelated-profile restoration. Not a claim of ordinary-input boss victories.
- Touch: actual touch UI events check held movement/release, pause/retry, hide/rewind, circuit rotation, swapping, timed notes, audit and render at 844×390. Chapters are placed with fixtures.
- Arch: real recording load/verification, pending-loader cancellation, mortal damage/death/retry, early-win guard. Full-chart completion uses **explicit God mode and disables random pickup wheels** to check all four phases and the handoff; this is not a human survival/difficulty test. Ending choice, JSON download, cleanup and reload are checked.
- Original headless suite runs explicitly in legacy mode and checks the preserved campaign/engine.
- Standalone browser runs repeat the task/editor suite and original-recording Arch integration through `file://`, with zero HTTP requests in the Arch run. Opening and touch offline runs are also tested.

Human artistic/narrative acceptance, human difficulty balancing, a full accessibility audit, Android packaging and real-device QA remain outstanding. Canvas labels are not equivalent to an accessible HTML game interface. This is not a Play Store-ready Android release.
