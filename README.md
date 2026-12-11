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

### First boss: the actual earlier Mac OS System 6

**Fight immediately:** refresh the preview, press **Escape → Fight System 6**. This is **THE GARDEN OF EDEN** from the preserved earlier FRAME build, not the subsequently invented Mac-shaped Cut boss (that replacement has been removed).

The earlier engine's boss artwork, attack code, projectile systems, normal stats (100K boss HP; Chapter 1 profile 100 player HP / 1K ATK), damage rules, six-fragment phase and combat controls are retained. The entire earlier engine script is embedded without combat edits; only its unrelated Arch MP3 data is omitted. A sandboxed local frame gives that engine ephemeral saves and bridges victory/exit to the Boot Queue. It cannot read or overwrite the old campaign or FRAME progress.

**Original controls:** A/D or arrows move; mouse aims; **J** fires; **W/Space** runs the jetpack; **Shift** dashes; **F** toggles auto-fire; **P** pauses; **R** retries after defeat; **B** flees back to the chapter checkpoint. The earlier touch joystick/aim controls remain available. These are the earlier boss's controls; there is still no J mechanic in the BIOS prologue.

Boss select works even on completed Chapter 1 saves. Story mode uses the same encounter at the Boot Queue exit. Its checkpoint means defeat does not replay the route. Existing chapter completions remain completed; wins against the removed replacement are not labelled wins against the earlier engine.

```sh
node tools/embed-earlier-system6.cjs         # package the pinned preserved release
node tools/embed-earlier-system6.cjs --check # verify the embedded payload
```

The source release is `downloads/Operating-System-Mayhem.html` from **b241f6b**, verified against its existing SHA-256 manifest. The wrapper changes only save isolation and chapter handoff, not boss behavior.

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

The first test traverses the game through keyboard and synthetic touch inputs, collects ten fragments, completes all three conversations, reloads a checkpoint and walks through the zoom/title ending. The second covers collapse/recovery, changing rows, pause/dialogue safety and save validation; it uses fixtures for isolated state checks. The System 6 test compares the full embedded engine script byte-for-byte with the preserved release (apart from the unrelated Arch audio data), verifies its identity/stats, exercises actual keyboard/touch shooting, and tests isolated saves and B/flee return. Death/retry and phase/win progression use explicitly labelled canonical damage fixtures. The Boot Queue traversal uses real keyboard and synthetic-touch inputs for its tools/jumps, followed by that labelled earlier-engine victory fixture. **These are not input-only wins against the original boss, nor human difficulty testing.** Screenshots go in `.cache/bios-review/` and `.cache/boot-review/`. These checks are not a substitute for human art, difficulty, accessibility or real-device review.

### Earlier FRAME release

The previous twelve-chapter reconstruction remains available as the self-contained **[Operating-System-Mayhem.html](downloads/Operating-System-Mayhem.html)**, with its original save keys unchanged. Its source revision is **b241f6b**. [Historical release documentation](docs/frame-release-readme.md) and [reconstruction notes](docs/frame-rebuild.md) describe that older build, not this prologue.

The old FRAME bundlers are not prologue build tools. The historical hash manifest includes the previous index.html, so its full-source integrity check is only applicable to that revision. Do not run the old bundler over the new prologue.
