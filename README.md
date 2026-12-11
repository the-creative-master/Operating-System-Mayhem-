# OPERATING SYSTEM MAYHEM 2

## Prologue: The BIOS

Open **[index.html](index.html)** directly in a browser. The BIOS prologue and Chapter 1—code, art and dialogue—are in this one offline file. No install, network requests or opening menu. You wake as a single **0**.

FRAME is a video editor deleted by Arch Linux. Find ten fragments in the BIOS and meet SandwichApp, The Birth Of Gods and an old Minecraft Launcher. Solid **0** surfaces are safe; flickering **1** surfaces give way if you linger. Some rows change from **0 to 1 and back**, with a warning before becoming unstable. The first changing row is on the opening terrace, not hidden late in the route. Return paths can disappear.

The BIOS display uses a deep-blue firmware screen, bitmap lettering, memory addresses and binary surfaces. Drawn app characters and editor fragments retain their individual silhouettes without a paper/notebook setting. The embedded VT323 font is licensed under SIL OFL 1.1 (license included in the HTML).

### Controls

The game requests keyboard focus on load. In an embedded preview, click inside the game if the surrounding page has focus; a focus hint appears when needed. Focus loss clears held keys and automatically pauses hazards. Clicking back resumes an automatic pause, but does not cancel a deliberate pause.

- **A/D or left/right arrows:** move
- **Space, W or up arrow:** jump
- **E or Enter:** talk / next dialogue line
- **R:** return to the last solid checkpoint, retaining fragments
- **P or Escape:** pause; Enter or Space resumes. Choose **Restart Prologue** to clear only BIOS progress (confirmation required).
- **After completion:** choose **Replay Prologue**, or press **R**, to start again.
- Landscape touch controls are included. There is **no J action**, combat or boss.

After fragment ten, FRAME reconstructs while the BIOS becomes more unstable. **Keep walking** to pull the camera back and reveal the title over the visible world. There is no blackout or explosion.

Progress saves locally under `osm2.bios.prologue.v1`, independently of the earlier games. Browser storage for an offline file may be separate from the live preview. If storage is blocked, the prologue remains playable for the current session.

## Chapter 1: The Boot Queue

FRAME is whole, but a deleted app has no boot destination. Edit a physical route out of the BIOS.

**Play now without repeating the prologue:** press **Escape → Chapter 1: Boot Queue**. At the prologue ending, **Continue / Enter** also enters Chapter 1. Refreshing resumes the active chapter.

- **Cut:** scrub to an obstruction frame and cut the blocking column. This changes actual wall collision.
- **Splice:** choose a source clip that fits a 48-frame selection. The inserted clip becomes a physical platform over the missing runway.
- **Scrub:** board the preview platform, press **E**, then hold left/right to move its playhead. FRAME rides the moving preview. Press **E** again to release the editor.
- Reach the boot record and face **Mac OS System 6**, then write a route to **/lost+found**.

Move/jump controls are unchanged. **E** edits or applies, **R** returns to the latest checkpoint (edits retained), and **Escape** pauses. Pause includes chapter replay and return to BIOS. Editing freezes normal movement; scrubbing explicitly moves the platform and its rider. A recall terminal prevents a stranded preview from blocking recovery after a reload or fall.

Chapter checkpoints, tools and completion save separately as `osm2.boot-queue.v1`; prologue fragments/conversations and earlier FRAME saves are not reset. A finished chapter can be replayed independently.

### First boss: Mac OS System 6

**Fight immediately:** refresh the preview, press **Escape → Fight System 6**. This boss-select route works even if you already completed Chapter 1, and does not grant or reset chapter progress. The story encounter now guards the Boot Queue exit. The BIOS prologue itself remains boss-free.

- **A/D or arrows:** dodge the marked cursor columns.
- **Space:** jump the incoming floor scanline.
- **Hold E / on-screen Cut:** attack during the clearly marked armor openings. Armored cuts do no damage.
- **Phase 2:** System 6 splits into exactly six pieces, each with its own health. The faster attack cycle adds a three-column erase pattern.
- **R** retries only the fight. Defeat also has a retry button; your route edits stay saved.
- Pause can return to the checkpoint. A story encounter reloads at the boss checkpoint with fresh health; winning writes its own persistent cleared flag.

Existing pre-boss Chapter 1 completions stay completed, with boss select available independently.

### Live preview

```sh
python3 -u tools/serve-game.py --port 6773
```

Keep one preview running. Root redirects to the BIOS prologue with a build tag; responses disable caching. `/__build` reports the current file's SHA-256.

### Checks

With Playwright and a compatible Chromium installation available:

```sh
NODE_PATH=$PWD/.cache/browser/node_modules LD_LIBRARY_PATH=$PWD/.cache/browser-libs/lib node tests/browser-bios-prologue.cjs
NODE_PATH=$PWD/.cache/browser/node_modules LD_LIBRARY_PATH=$PWD/.cache/browser-libs/lib node tests/browser-bios-failures.cjs
NODE_PATH=$PWD/.cache/browser/node_modules LD_LIBRARY_PATH=$PWD/.cache/browser-libs/lib node tests/browser-boot-queue.cjs
NODE_PATH=$PWD/.cache/browser/node_modules LD_LIBRARY_PATH=$PWD/.cache/browser-libs/lib node tests/browser-system6.cjs
# With the preview running on 6773: real keyboard/focus checks in an iframe
NODE_PATH=$PWD/.cache/browser/node_modules LD_LIBRARY_PATH=$PWD/.cache/browser-libs/lib node tests/browser-bios-focus.cjs
```

The first test traverses the game through keyboard and synthetic touch inputs, collects ten fragments, completes all three conversations, reloads a checkpoint and walks through the zoom/title ending. The second covers collapse/recovery, changing rows, pause/dialogue safety and save validation; it uses fixtures for isolated state checks. The System 6 test deliberately takes real attacks to defeat, retries, then wins both phases using only observed tells and keyboard/pointer input—no HP, damage, invulnerability or phase injections. The Boot Queue test completes both keyboard and synthetic-touch routes without position/progression injection: wrong edits, real wall/platform changes, jumps, a scrub-carried player, checkpoint/completion reload, chapter replay and save isolation. Screenshots go in `.cache/bios-review/` and `.cache/boot-review/`. These checks are not a substitute for human art, difficulty, accessibility or real-device review.

### Earlier FRAME release

The previous twelve-chapter reconstruction remains available as the self-contained **[Operating-System-Mayhem.html](downloads/Operating-System-Mayhem.html)**, with its original save keys unchanged. Its source revision is **b241f6b**. [Historical release documentation](docs/frame-release-readme.md) and [reconstruction notes](docs/frame-rebuild.md) describe that older build, not this prologue.

The old FRAME bundlers are not prologue build tools. The historical hash manifest includes the previous index.html, so its full-source integrity check is only applicable to that revision. Do not run the old bundler over the new prologue.
