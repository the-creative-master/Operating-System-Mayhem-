# Operating System Mayhem 2 — The Hollow Root

A build-free, desktop-first 2D action RPG opening leading into a boss-rush campaign **with an actual plot**. Open `index.html` in a modern browser; the game has no build step and keeps progress in browser local storage.

## Chapters 5–12 — gameplay variety

The late campaign no longer repeats the same ladder-and-switch course: Chapter 5 inspects original records; 6 operates conveyors/pistons and pressure wheels; 7 escorts a companion through patrol crossings; 8 aligns mirrors; 9 rides aerial broadcast carriers; 10 rows rescue skiffs; 11 times dash breaches; and 12 rides root updrafts before the backstage carriage. All 32 late-campaign approaches have course-specific geometry and apparatus. Existing version-six district saves retain their completed objectives and safe-room checkpoints.

- Play the refreshed single-file [`downloads/Operating-System-Mayhem.html`](downloads/Operating-System-Mayhem.html).
- Inspect actual keyboard/touch and route captures in [`downloads/Chapter-Variety-Review.html`](downloads/Chapter-Variety-Review.html).
- [Design, controls, migration and validation notes](docs/chapter-variety.md).

## Arch Linux — Nocturne boss encounter

Open **Save Editor → Test Arch Linux** (no confirmation checkbox or Apply needed). This is a shortcut into the **normal OS Mayhem boss encounter**, not a separate minigame. Campaign/map/rematch Arch uses this same fight once the recording is loaded; if it is missing, Arch opens the recording loader instead of silently starting the old two-phase fight. The editor button bypasses route locks and grants the player **∞ HP for that test only**. Saved HP/ATK are unchanged; normal campaign/map Arch fights remain mortal. Movement, shooting and upgrades still use the shared combat engine. Test victories retain the usual reward flow.

- **Fixed, recording-specific piano choreography—not randomized timers.** The runtime no longer detects RMS peaks, shuffles families, skips notes for a cooldown, or generates timing from a seed. It consumes a bundled chart with **1,978 analyzed articulations**, each with an absolute recording-relative timestamp, measured strength, estimated register/pitch and assigned pattern. Every retained articulation launches a register-shaped volley: amber bass-key columns, paired cyan/rose inner-voice arpeggios, curling violet treble ribbons or wide forte rosettes; **49 dynamic accents** use the larger attack families. Pattern size responds to dynamics. Warnings precede the musical event; a pitch-positioned strike ring flashes on it. Projectile *launch* is synchronized; subsequent flight and collisions retain the normal combat rules.
- **Concert-stage final boss, infinite boss HP, four survival phases.** The arena is a painted recital hall: gold proscenium, tied velvet curtains, acoustic fins, perspective wooden boards, a raised-lid grand piano and footlights. Cached scenery works in both quality settings; charted piano strikes drive restrained stage-light brightness. Scenery adds no collision objects or movement changes. Chapter 12 now reaches the stage through the reservoir, inner spire, and a playable backstage route. Survive the complete performance; shooting does not damage Arch. The normal victory/aftermath flow awards **one floppy**, including rematches. Fleeing and losing do not pay. Phase changes clear hostile projectiles/lasers and grant 0.7 seconds of protection without restarting the song.
- The current section cues are **0:00**, **2:08.094**, **2:50.777**, and **3:29.918**, targeting A-flat major → F minor → F-sharp minor → A-flat major. The corresponding score sections are bars 1 / 27 / 39 / 51. These recording timestamps remain candidate alignments, **not a claim of pianist-perfect synchronization**.
- The expanded patterns remain: curving spiral arms, opposed fan barrages, homing SIGKILL comets, sliding Compile Prison shutters, Kernel Spikes, rotating Scissor Array lasers and Root Singularity rings. Large patterns attach to measured accent events rather than a separate repeat timer; strong accents add simultaneous golden wing-fan counterpoint with its own emitter warnings. No new attack timestamps or delayed secondary volleys are introduced. Small articulated note figures carry the intervening rhythm.
- Warnings preview actual geometry, including thin note-figure trajectories, lasers, shutters, spikes and ring escape wedges. Aimed targets freeze when their warning starts; green lanes can still be crossed by other concurrent projectiles. These are readability safeguards, not a perfect-fairness guarantee.
- **All normal OS Mayhem player rules apply.** The fight uses `state: fight`, the same `p` player, `updatePlayer`, `updateFight`, projectiles, damage, supplies and HUD as every other arena. Your saved max HP, ATK, utility upgrades and mirror-mode multipliers apply. There is no fixed 100-HP substitute, separate movement speed, custom damage amount or private dash cooldown. The only player-health exception is the explicitly labelled infinite-HP editor test.
- **A/D / arrows** move with the regular acceleration and inertia; **W / Up / Space** uses the jetpack against gravity; **S / Down** descends. The normal floor/bounds still constrain movement and the concert-stage apron visibly marks the playable floor. **Shift / K** uses the regular upgraded dash. **J / mouse aim / F autofire** launches real player bullets with ATK, streams, crits, fire-rate, burn and life-steal—not a cosmetic beam. Finite damage cannot reduce Arch's infinite HP, but normal on-hit effects still work.
- Antivirus shields/recharge, regeneration, perfect evades, scaled damage and hit immunity all use the normal combat code. **Repair hearts still spawn every five seconds**; canisters and the normal Wheel of Probability remain available. The wheel freezes the song and encounter together, then resumes from that position. Adblock and slow-motion affect the normal enemy projectiles without moving their note-linked launch times.
- Use the ordinary **P / Escape / Pause chip** to pause/resume and **N / mute chip** for music and effects. Touch uses the existing **left joystick + right aim/shoot**, with the usual Dash/Pause/Flee controls (enable Mobile controls in Options). **R / Retry** on defeat restores your current build and restarts phase one/the music. **B / Flee** returns to Arch's RPG approach; buy upgrades in the shop, then **B / Return to boss** for a full rematch. Deaths and victories update the ordinary save; the button is not a reward-free sandbox.

### The bundled recording — no upload needed

The game now includes **Olga Gurevich’s piano performance of Frédéric Chopin’s Nocturne in A-flat major, Op. 32 No. 2**, from the Musopen collection. File: [`assets/audio/chopin-op32-no2.mp3`](assets/audio/chopin-op32-no2.mp3), **6,925,312 bytes**, approximately **5:43.156**. The MP3 tags identify the piece, pianist and collection. Chromium successfully decodes and plays this actual file.

The Wikimedia host was unreachable from the workspace. A copy was found in a public GitHub repository and downloaded using GitHub’s blob API. **This copy has a different checksum from the formerly proposed Wikimedia copy**, so its identity is pinned separately; it is not assumed byte-identical. [Full attribution, immutable source, checksums and reproducible download](assets/audio/ATTRIBUTION.md).

**License: CC BY 4.0**, with credit to Olga Gurevich and Musopen as listed by [IMSLP file #474378](https://imslp.org/wiki/Nocturnes,_Op.32_(Chopin,_Fr%C3%A9d%C3%A9ric)) and the mirror’s license notice. This is the conservative attribution-bearing license for the downloaded copy, not a claim that the earlier Wikimedia CC0 notice applies to these exact bytes. No audio edits or transcoding were made here.

**Save Editor → Test Arch Linux** loads the bundled same-origin file automatically. **No chat upload, external music host or manual selection is required in the preview.** The full file is hash-verified and decoded before combat; retries reuse it in memory. The downloadable ZIP includes both the MP3 and its credits. For browsers that block local `file://` fetches, the editor’s optional file picker can select that included MP3—no new download is necessary.

Pinned SHA-1: `9fd17398cc369dc75cfab4eb97dc4f4f16196383`. SHA-256: `38f0ace7ab60216dfd1c5f39fbd9e0ebdf060070c9c15e00c7522c3ecf8970e6`. Verification uses Web Crypto; use a secure browser context. Normal combat results and statistics are saved as usual; decoded audio is not stored in the save.

### What “synchronized” means here

- One scheduled **Web Audio `AudioBufferSourceNode`** plays the full decoded performance. Gameplay follows its audio context, preferring `getOutputTimestamp()` for presentation timing, with reported audio latency as fallback. It does **not** count frames, use a fixed BPM, or chain `setTimeout` attacks.
- **Offline analysis of the exact MP3:** log-compressed constant-Q spectral flux in bass/inner/treble registers, refined to a 512-sample broadband attack peak on a **4.989 ms** grid. Nearby detections merge into chord events, and low-strength detections are rejected. Dynamic-envelope regions select larger accents, but launches use the underlying attack timestamps, never the later RMS maxima. No metronomic/BPM quantization is applied, so measured rubato is retained. Estimated pitches can include harmonics: this is **not a reliable polyphonic score transcription**.
- The editable data is [`assets/audio/chopin-op32-no2.chart.json`](assets/audio/chopin-op32-no2.chart.json), identically embedded in the HTML for file:// and ZIP use. `tools/analyze-arch.py` reproduces it and writes waveform/spectrogram diagnostics under ignored `.cache/arch-analysis/`. Reproduce with `python3 -m venv .venv`, `.venv/bin/pip install -r tools/requirements-arch-analysis.txt`, then `.venv/bin/python tools/analyze-arch.py`. Python analysis dependencies are **not required to play**.
- **Validation versus musical review:** waveform/spectrogram windows have been visually spot-checked. In Chromium, the opening PCM rise is at **0.650 s** and its cue is at **0.653515 s** (~3.5 ms difference). Explicit full-song simulation dispatches all 1,978 chart entries exactly once at their chart times. That tests clock/dispatch correctness—not whether every machine-detected event is a real intended piano note. A complete listening/score-alignment pass is **still unverified**; this is not claimed pianist-perfect.
- Pausing stops the source and freezes its position; resuming schedules a new source from that offset without a backward jump during its preroll. Tab hiding, losing focus, audio interruption, or a render stall longer than 0.5 seconds automatically pauses instead of letting unseen hazards kill the player. Hits and dashes do not slow the song. The existing fight simulation substeps at up to 120 Hz between audio-clock positions. Calibration changes both warning and launch timing consistently. No separate collision/damage engine is used.
- Browser refresh cycles, audio buffers and hardware/Bluetooth add latency. **Zero milliseconds of error cannot be guaranteed.** The editor offers **−200…+200 ms visual correction**, consistently applied to hazards and collisions (positive shows hazards earlier). Use wired headphones for tighter timing.

### Arch test coverage

`node tests/headless.cjs` covers recording-bound chart/source parity, exact full-song dispatch, rejection of mismatched durations, four phase boundaries, a 344-second synthetic-clock fight, infinite HP, saved HP/ATK and utility modifiers, real jetpack/inertia/dash/bullets, shield/damage/death/retry behavior, repairs/canisters/wheel, slow modifiers, normal +1 floppy/aftermath and flee/rematch. It also guards against a canister interruption resuming from a different simulation/audio position.

`node tests/browser-arch-void.cjs` uses the Chromium setup documented below. It tests the real editor/campaign recording gate, blocked-network and wrong-file errors, **synthetic-buffer** Web Audio start/pause/resume, the shared combat controls/HUD/joystick, saved HP/ATK, repairs/wheel, four phase renders, ordinary victory/reward, death/retry, and flee/rematch on desktop/tablet. Headless compositor stalls require explicit gameplay stepping; this is **not** an uninterrupted playthrough or real-recording latency measurement. `SCREENSHOT_DIR=.cache/arch-shared` captures the shared-arena phases. The shop and save-editor browser suites also pass with this change.

`node tests/browser-arch-recording.cjs` uses the **actual bundled MP3** with external HTTPS blocked. It checks the hash, decoding, Web Audio source/clock/pause/resume, opening PCM-versus-cue timing, all **1,978 cue dispatches** across the complete song with no misses/duplicates, seven expanded family renders, both quality modes, per-phase pressure bounds and music/chart/credits in ZIP export. Desktop/tablet pass. The observed decode is **343.155646 seconds**. Headless explicit stepping is not uninterrupted live playback, and tiny numerical dispatch error is **not** a measurement of speaker/display latency or musical correctness. Set `SCREENSHOT_DIR=.cache/arch-score-browser` for screenshots and a timing report.

## The Story

Square has lived through the post-war years, the baby boom, and the arrival of personal computing. The people who shared those years with him are gone; their letters, photographs, and garden remain. He wants a quiet life in which he can keep those memories without being governed by them.

After he installs Arch Linux, the records begin to change. Faces disappear from photographs. Names vanish from letters. His home is removed from the map. With PIP, a damaged navigation program, Square follows the original records into an archive divided among the operating systems he once trusted. His aim is not to restore an idealized past, but to preserve what happened and regain the right to choose what comes next.

The prologue establishes Square’s history; the authored opening and Chapters 2–3 follow the mountain, forest, house, and sewer encounters. Chapter 2 includes confrontational dialogue and censored profanity; Chapter 3 includes a brief Mac OS 8 jumpscare.

## Boss → chapter → boss

**Every one of the 39 roster bosses has an authored, playable aftermath chapter.** This includes all bonus bosses and Arch. The secret Legion encounter has an epilogue, and custom encounters lead into an unmapped-district chapter. Rematches also lead into their aftermath.

The victory screen's **Continue journey** action enters the chapter. Only its completed departure conversation advances to the next boss, returns from a bonus branch, or opens the ending. The Windows 1.0 forest now flows into Chapter 2’s giant-tree approach. Chapter 2 contains **three bosses: Windows 3.1, Slackware 1.0, and MS-DOS 6.22**. Its final door enters Chapter 3’s house. Chapter 3 has three story bosses: **Windows 95, Debian 1.1 Buzz, and Mac OS 8**; its final door now opens into Chapter 4’s plains and **Mayhem Jump**. SUSE Linux, Windows NT 4.0, and Red Hat have been removed because the story skips them. Chapters 5–12 now connect the rooftop to the Records Annex, public archive, evacuation districts, boundary office, root reservoir and concert hall. Completing Tahoe’s route opens the playable backstage approach and Arch cinematic. In the inverted campaign, Arch's aftermath precedes the Legion cinematic; the final epilogue follows Legion.

Returning to the title does not skip a chapter. **Resume chapter** restores the unfinished journey, and choosing a different battle cannot bypass it. Objectives, introductions, escorted-echo status, and safe anchors are saved. Boss rewards are awarded once at victory, never again when completing a chapter. Old saves retain cleared fights; older victories are not retroactively turned into unfinished chapters.

### Routes with different purposes

There are **60 implemented route keys**. The old eight-family geometry generator has been replaced by **39 authored, cyclic room networks containing 190 rooms**; earlier bespoke sequences retain their story-specific mechanics and receive switchbacks, canopy routes, side approaches and return connections. The families below now describe mechanisms, **not repeated map layouts**. See [the route-overhaul notes](docs/route-overhaul.md) for each network and validation coverage:

| Route | Play |
| --- | --- |
| Canal / aqueduct | Operate two valves to restore a crossing; some routes require an elevated outlet. |
| Archive | Recover original documents; upper shelves contain optional notes, and later records require climbing. |
| Signal tower | Ascend staggered maintenance landings to a summit beacon, including routes with intervening descents. |
| Relay exchange | Restore numbered channels in order, with backtracking and mezzanine consoles. |
| Blackout passage | Follow lamps and cross timed inspection beams; some passages also require emergency power and a broken-walkway crossing. |
| Escort | Meet an echo and accompany it to a shelter. It waits if Square leaves its sight; some routes run west instead of east. |
| Pursuit | Outrun an advancing deletion boundary over loading platforms, in either direction. |
| Sanctuary | Restore inscriptions and read surviving fragments without combat pressure. |

### Authored opening sequence

The first three playable scenes use bespoke layouts rather than the general route generator:

1. **The Mountain / 1972:** start at the bottom and climb more than 700 world-units in altitude, with vertical and horizontal camera tracking. Recover nine of ten notes Square wrote in 1972; each has its own text. When Square approaches the tenth, an apple falls from the summit tree, takes the page, and reveals System 6. The theft animation and departure conversation lead into its fight. The last page cannot simply be collected with Use.
2. **The Key and the Drop:** System 6 lies broken on the mountainside. Square recovers the stolen page, searches inside the wreck during a short digging animation, and finds a brass key. Climb to the lock and turn that key to activate the summit bridge. Cross to the next mountain and jump off its far cliff: reaching the bridge is not enough to finish the chapter.
3. **Falling minigame:** steer left/right through openings in rising debris bands. The openings are visible before reaching Square. Three hits restart the descent; leaving and resuming restarts the fall without losing the key or bridge progress. Just before the water, a fist interrupts the landing and introduces Windows 1.0.
4. **Windows 1.0, phase two:** the boss opens a visible terminal, types each command, then executes its attack. `DELTREE C:\`, `DEL *SQUARE*`, `FORMAT C:`, `COPY SQUARE NUL`, `CHKDSK /F`, and `DIR /S` produce targeted columns, aimed volleys, a radial pattern, falling blocks, a low sweep, and a directory rain respectively. This replaces its old generic summoned-prompt phase. These are game strings, not commands executed by the browser.
5. **The Pool / The Forest:** after Windows 1.0 falls, Square drops into a pool, reaches the bank, and explores a quiet forest trail. The clearing saves progress and leads directly to the giant tree at the start of Chapter 2.

New scene saves are versioned so checkpoints and objectives from the replaced opening, irrigation, or arcade layouts are not misinterpreted. Existing boss clears are retained. Use **Story / Garden** from the title to replay the opening on an existing save.

### Chapter 2 — three bosses

On an existing save, selecting **Windows 3.1** from Play enters the giant-tree approach if it has not been completed. On a continuing journey, the forest leads there directly.

1. **Giant-tree climb → Windows 3.1.** Walk through the forest to the trunk, then switch between alternating branches. Cracked branches warn and collapse **1.05 seconds after contact**, visibly fall, and temporarily lose collision. Stable limbs provide safe anchors; a setback restores broken branches. At the canopy Windows 3.1 wakes, shoots Square down, and descends after him.
2. **Screensaver takeover.** Windows 3.1’s phase two replaces the arena background and cycles **Starfield Simulation, Flying Windows, Mystify, Marquee, Lissajous Figures, and Blank Screen**. Each recreation has a corresponding attack pattern; gameplay, warning marks, and the HUD stay visible even in Blank Screen. Low-spec mode reduces background complexity. The historical reference is Clifton Karnes’s *Windows Workshop*, **COMPUTE!, November 1992, p. 52**: https://www.atarimagazines.com/compute/issue146/52_windowsworkshop.php . These are canvas recreations, not original `.scr` binaries.
3. **Crane → computer → Slackware 1.0.** The crane cuts the giant tree into a new crossing. Open the computer with E. Choose **Hello? / Who are you?** using **1 / 2** or the on-screen buttons; both receive “Who.. am I? HOW DARE you disrespect Linux?” Then choose **You’re Linux? / Hah! Whatever!** The respectful reply receives the oldest-maintained-distro declaration. The insulting reply receives “F*CK YOU!” and a slam; the Slackware fight starts at **80% of max HP**, including on retries. Both paths transform the computer into Slackware. Dialogue stage and choice consequences survive a reload.
4. **Destructive root terminal.** Slackware’s second phase types Linux commands and executes larger deletion columns, denser volleys, faster rings, falling blocks, and combined sweeps. Commands are inert game strings, never shell execution.
5. **Salvage → loaded mountain climb.** Defeating Slackware shatters the computer and awards a saved **Intel 80486, Rage 128, and 100 metal scraps**, once per save (not repeatable loot). These are carried inventory, not an automatic CPU Tower level change. Climb to the lifting point and press E to start the stamina minigame. Fresh taps of the displayed **F / J / K / L** key keep stamina up; the prompt changes and the pace increases over a **24-second ascent**, toward about six taps/second. Holding a key, OS auto-repeat, and wrong keys do not count. Enable mobile controls in Options for a large **TAP · LIFT** button. Exhaustion rests the cargo at a safe anchor without losing it. Leaving/reloading restarts an unfinished attempt; a completed ascent resumes at the summit.
6. **MS-DOS 6.22.** Phase one uses the DOS command-terminal attacks. On its first defeat it visibly types:

   ```text
   a 100
   jmp ffff:0000
   [Press Enter on a blank line]
   r cx
   5
   n reboot.com
   w
   q
   ```

   The animation reboots the boss with **the exact HP it had at the start of the fight**, including inverted-mode scaling. It does not award a first-phase victory and does not reboot again after phase two. This is an animation; the game does not create or execute a COM file.
7. **Water → door.** After the final defeat, Square jumps down into the pool in a short scene—**no falling minigame**—and follows the bank to the door. Chapter 2 is complete.

### Chapter 3 — the house, sewers, and ancient ruins

The story route is **MS-DOS → house → Windows 95 → guest bathroom → sewer course → Debian 1.1 Buzz → forest/ruins → Mac OS 8 → departure door**. It deliberately does not insert the unrelated roster battles between these encounters.

- **House:** a **single continuous, scrolling cutaway interior**, not a sequence of identical room screens. Freely walk through the entrance, gallery, stair hall, study, library, dining room, and kitchen. The upstairs landing, furnished guest bedroom, linen hall, and blue-locked bathroom occupy the floor above; a real stair flight continues to the attic, and the kitchen stairs descend to the cellar. All thirteen rooms have their own SVG interior, furniture and surfaces: beds/quilts, shelves/books, dining places, kitchen cabinets/sink/oven, tiled bath/mirror, attic trunks/rafters, and cellar masonry/pipes/computer. Room boundaries do not teleport Square or reload the scene. Stair climbs move continuously through the same world coordinates.
  - **A/D or Left/Right:** walk and backtrack. **E:** inspect objects, use keys, or take stairs. **W/Up or Stairs:** take a nearby stair flight. Click visible objects/floors, or select a room on the cutaway plan, to **walk** there along the actual stairs—not teleport. Manual movement cancels auto-walk. Optional notes/photos/ledgers can be inspected without imposing a mandatory room order.
  - Find the attic key, then unlock the cellar from the kitchen and use its computer. The blue bathroom lock is visible beside the attic stair on the upstairs linen hall; it still requires Windows 95’s key. Locked destinations block manual and automatic movement. Save/exit preserves room and position; an interrupted staircase resumes safely at its foot. Older room-only saves spawn inside their corresponding room.
- **Windows 95:** its second phase fragments into a rebuilt Start Menu. Programs, Documents, Settings, Find, Run, and Shut Down each launch different attack patterns. After victory, search its pockets in the basement for the blue key; return upstairs, unlock the bathroom, and descend through the toilet.
- **Dry-feet sewer course:** jump between platforms; sewage sends Square back to a safe anchor. At the end, an octopus rises and shatters into the Debian encounter.
- **Debian pursuit:** the first depleted health bar starts a sewer chase at Debian’s **full original HP**, not another arena phase. Pick up a charge with E and throw with J / **Throw**. Each charge removes one third of its health. The second follows a long jump course; the third requires diving below the sewage at the dead end. Earlier water and being caught restart the chase, restoring Debian and all charges. Only the third explosion awards victory. Leaving/reloading also restarts the chase rather than saving partial bomb damage.
- **The way out:** search Debian’s pockets for a left-arrow clue. Backtrack across the sewer platforms; enter the suspicious underwater glow to unfold a ladder and climb to the forest.
- **Ruins:** follow **FIND 3 RELICS**. There are ten candidates, exactly seven fake. Find the Scanner, take candidates with E, and test with R / **Scan**. Only verified real relics are secured; fakes go back to their pedestals. Bring all three authenticated relics to the basket to trigger Mac OS 8’s entrance.
- **Mac OS 8:** phase two becomes a layered, beveled Platinum interface firing faceted diamond fans and rain. After victory, walk to the final door to complete Chapter 3.

House room/key progress, the sewer boundary, clue/ladder progress, the Scanner, tested candidates, verified relics, basket, and completion are saved. Older saves receive sanitized Chapter 3 defaults without losing other progress. Chapter 2’s cargo mountain is physically blocked above the lifting challenge until the stamina minigame is completed: upper platforms, the upper checkpoint, and passage through the rock gate are disabled, not merely the summit interaction.

### Chapter 4 — the plains → Mayhem Jump → three sky bosses

The Chapter 3 departure door leads directly into a broad, freely explorable meadow. Walk through the grass, inspect the picnic spot, and follow the turning windmill to the launch pad. There is no countdown, forced combat, or automatic minigame trigger: **E / Use** at the pad starts **Mayhem Jump**.

Mayhem Jump is a Doodle Jump-inspired vertical ascent, not another boss fight:

- Square **auto-bounces**; steer with **A/D, Left/Right, or the touch arrow buttons**. Leaving one screen edge wraps to the other.
- Climb a deterministic, reachable 67-platform route spanning **9,240 in-game metres**. The camera follows upward and does not scroll back down to rescue a missed platform.
- Moving shelves slide, cracked ledges crumble after use, amber springs boost the bounce, and **five green sky anchors** save checkpoints. Wind adds a small, readable drift at higher altitudes.
- Falling returns Square to the last anchor and restores crumbled ledges. **R / Retry** restarts from the anchor without erasing progress. Leaving/reloading resumes there; best altitude and falls persist. Bouncing does not farm XP or boss rewards.
- The final platform leads to **The Cloudsea / First Landing**, an explorable grassy island above the clouds. Walk east to the ruined lookout and press **E / Use** to confront **Windows 98**, the first of Chapter 4’s three bosses.

The rest of Chapter 4 is playable in this order:

1. **Windows 98** keeps its original phase-one attacks. At zero HP it seizes the background and turns the world into a **BSOD platform escape**, not another HP bar. Jump over fatal ground, cope with crosswind and collapsing error windows, and find the red **DESTROY WINDOWS 98** button at the far east. **E / Use** presses it. Touching the ground loses the attempt and resets to one of three stable anchors; **R / Retry** resets voluntarily. Phase one is not replayed on a fall/reload. Only pressing the physical button awards the boss victory.
2. **Safe ground → airship → Mac OS 9.** Continue after the win, walk along the landing road, and **E / Use** boards the ship for Mac OS 9’s two-phase fight. Its aftermath is an explorable deck. Use the helm to take control.
3. **Upside-down city flight.** **WASD / arrows** manoeuvre the ship in two dimensions; **Space** also rises. Touch has four directional buttons. Avoid the building silhouettes and fly east to the largest tower’s lit hangar; **E / Use** enters. Collisions reset to the most recent of two saved flight beacons. There is no forced forward motion, so you can stop and plan your path.
4. **Mayhem Stealth.** Four connected tower floors contain patrolling guards with visible sight cones, an accumulating detection meter, and cabinets that block sight. Wait for a patrol to look away, then move. **H** or **E / Use** at a cabinet hides; press again to leave. Movement is disabled while hidden. **E / Use** at the floor-end staircase climbs continuously to the next floor and saves a checkpoint. Being spotted retries the current floor, not the whole tower.
5. **Windows ME.** Reaching the roof triggers a shot and the third boss encounter. Its second phase **crashes**: no System Restore healing, no roaming boss. A stationary crashed core is vulnerable while telegraphed fatal-error debris falls through the arena. Destroy it, explore the safe rooftop, and return to the airship for **CHAPTER 4 COMPLETE**, then continue directly to Chapter 5’s eastern mooring. Older completed-Chapter-4 saves enter that arrival route without replaying the sky bosses.

New route geometry is versioned as `5`. The save keeps BSOD anchors/losses, flight beacons/collisions, stealth floor/catches, and final completion separately. Reloads use safe positions rather than preserving a midair fall, guard alert, or half-finished staircase. Boss wins record their clears; there is no combat XP. Traversal/hiding/retries do not grant extra kills or currency. The airship, inverted buildings, main tower, guard and hiding cabinet have original SVGs. The complete pack now has 55 embedded SVGs, including eight campaign landmarks. Retired stat-collectible art is not spawned as hidden upgrades.

Saves that previously ended at Chapter 3 are directed into the plains on load. Plains position, jump-start status, anchor, best altitude, falls, sky arrival and sky-island position are saved separately from Chapter 3. Existing Chapter 3 and later-roster progress is retained.

### Chapters 5–12 — connected through the ending

Every new chapter has three existing roster bosses. **Windows Server 2025 is now part of Chapter 11**, not a new boss or a roster expansion. The historical save-array main/bonus slots remain unchanged for migration compatibility.

| Chapter | Story | Three bosses |
| --- | --- | --- |
| 5 | The Missing Faces | Windows 2000 / Windows XP / Cheetah |
| 6 | A Machine That Cannot Stop | Gentoo / Fedora / Server 2003 |
| 7 | The People Inside | Ubuntu / Tiger / Vista |
| 8 | The Originals | Leopard / Mint / Snow Leopard |
| 9 | Let Them Hear It | Windows 7 / Windows 8 / Kali |
| 10 | The Evacuation | Windows 10 / Catalina / Big Sur |
| 11 | The Right to Refuse | Monterey / Windows 11 / Server 2025 |
| 12 | The Last Performance | Sequoia / Tahoe / Arch |

Arch loads and verifies the bundled recording from a normal campaign loading screen, with Retry and Title controls. No editor step is required. The campaign uses finite saved player HP; the explicitly labelled editor test alone grants infinite player HP. Arch’s aftermath restores the photographs and all ten mountain pages before the home ending. Inverted mode retains Legion and its epilogue, including safe continuation after an interrupted cinematic.

### Route overhaul and collision rules

- **39 explicit district graphs / 190 rooms**, with branch-and-rejoin routes, return circuits, vertical rooms, alternate connections, and mechanism-controlled shortcut doors. Geometry is authored in `assets/story/world-routes.json`, not derived from boss index or a reused eight-map route grammar.
- **W/S or ▲/▼** climb ladders. **E / Use** enters a labelled door with a short transition; it does not allow walking through a facade. The room map records explored locations and the active room.
- Floors, exterior walls and ceilings use the same solid rectangles for rendering and substepped collision. Thin catwalks are deliberately one-way. Dashing cannot tunnel through a facade. Projectiles respect room walls and breakable cover.
- The continuous house now has animated door leaves with matching collision, the original blue lock, a back stair and an attic service return. Room selection remains physical auto-walking, not teleportation.
- The opening has a switchback note climb; the forest trail visits the canopy. The tree’s branch arrangement no longer repeats the same two x positions. Elevated walks now use timber or supported catwalks, not scattered grass tiles. Objective guidance names the next usable door or ladder. Mayhem Jump has selectable side lanes while retaining its five saved anchor indices.
- Version-6 district saves restore the active safe room, discovered-room map and completed objectives. Older geometry’s objective positions reset safely; boss clears, currency, shop purchases and story state remain intact.

Rebuild embedded route code/content after source edits:

```sh
python3 tools/author-world-routes.py
node tools/embed-world.cjs
node tools/embed-campaign.cjs
node tools/embed-battle.cjs
node tools/build-standalone.cjs
```

`downloads/Operating-System-Mayhem.html` embeds the exact MP3 and all SVGs, and is playable as one file. `downloads/Route-Review.html` is an offline, searchable gallery of actual browser captures from the current visual revision, objective-guidance checks, route audit and physical room traversal, plus separately labelled unchanged house/Chapter-4 checks. Its images are compact resized previews; raw PNGs remain under ignored `.cache/` during this workspace session.

### RPG-to-fight scenery and Arch presentation

Fights now use the **same scenery renderer and saved camera view** as their RPG approach—not a boss-color star grid. The runtime caches only scenery; it does not turn the RPG player, doors, ladders, objective prompts or floating platforms into phantom combat obstacles. House interiors retain the departure room and door-leaf state. Giant-tree, crane, ruins, Cloudsea, airship and tower-shell landmarks are shared layers too. Entry descriptors survive save/reload; rematches without a captured entry reconstruct the appropriate approach.

Arch’s backstage route and fight share the vaulted recital hall. The middle modulations open a huge rotating root engine, suspended fragments and orbital architecture; phase four restores the warm hall. Crown/wing accents and all set lighting sit behind actual combat. The original recording, four phases, 1,978 charted attacks, 49 accents, hitboxes, rewards and finite campaign HP are unchanged. Screensavers, Windows 98’s BSOD, ME’s crash and Arch’s musical takeovers intentionally transform their original setting.

The battle HUD has separate stat, boss-bar, phase, control and footer regions, fitted long labels, and no overlapping DPS/pickup text. `downloads/Battle-Review.html` contains desktop/tablet before-and-after captures plus Arch phase and recording fixtures. These are rendering/continuity checks, not a claim that every possible gameplay frame is overlap-free.

```sh
node tools/embed-battle.cjs
node tools/build-standalone.cjs
# Optional browser tools as documented below:
node tests/browser-battle-presentation.cjs
# Requires Pillow and the local browser screenshot caches:
python3 tools/build-route-review.py --battle
```

### Vector-art pipeline

`assets/rpg/` contains **55 original SVG assets**: armored Square and enemies, layered foliage and ancient trees, bark/grass ledges, a detailed tracked forestry crane, computers, furnished house scenery, keys/doors/toilet, sewer architecture/water, octopus/charges, ruins/Scanner/relics/basket, and Start Menu/Platinum/diamond art. They use paths, gradients, panel work, joints, rivets, and surface details rather than flat placeholder silhouettes. Gameplay uses these assets, with lightweight canvas fallbacks while they load.

The SVGs are also embedded in `index.html` as data URLs, so the game remains a self-contained, offline-capable HTML file. After editing individual SVGs, run:

```sh
node tools/embed-svg.cjs
```

`python3 tools/make-svg-pack.py` regenerates the original 27-asset pack; `python3 tools/make-house-art.py` regenerates the 13 distinct cutaway interiors. These deterministic generators overwrite manual edits to their corresponding SVGs; re-embed afterwards. Browser tests check that all 55 inline images decode; headless tests check exact parity with the editable files. The credit badge remains on navigation screens but no longer covers chapter or battle HUDs.

### Unavailable-chapter safety

Unknown chapter keys, unsupported route types, and invalid battle indices now return safely to the title with a visible message. The title uses a guarded chapter lookup rather than indexing a missing definition. An invalid pending ID is cleared so Play is not permanently trapped; valid saved objectives, boss clears, inventory, and a legitimate pending route are preserved. Chapter 2’s door now enters the implemented house. Chapter 3’s final door now has an implemented continuation: open plains, Mayhem Jump, and the Cloudsea landing. The sky lookout now leads into the full three-boss Chapter 4 route described above. New scene saves are versioned separately from the replaced archive/tower/tram layouts.

### Exploration controls

**A/D or arrow keys:** move · **Space/W/Up:** jump · **Shift/K:** dash or cross beams · **J:** short-range directional pulse / break cover (throw a carried chase charge) · **R:** test a carried relic with the Scanner · **E/Enter:** use controls, speak, read, or depart · **Escape:** save the safe anchor and return to the title. On-screen hold buttons work independently of the boss-combat touch setting. A route strip shows objectives, the echo, active minibosses, Square, and the exit. Completed objectives survive setbacks; safe anchors restore health.

The adventure connects the boss arenas rather than replacing their combat mechanics. It is no longer limited to a single introductory segment.

### Encounter-design pass

Chapter layouts now have encounter plans rather than the same wandering enemy copied onto each floor. Scouts patrol supported ground, sentries telegraph aimed fire, and chargers announce a rush before committing to it. Placements and patrol bounds avoid the initial safe approach, objectives, and checkpoint anchors; enemies do not spawn on unpowered bridges or over gaps. Sanctuaries remain non-combat spaces. Hostile shots collide with terrain and destructible cabinets, instead of travelling through them.

**J / Pulse** is a directional, short-range attack with a cooldown. Pulses, dashes, and stomps provide different ways to engage; one attack cannot deal damage every animation frame. Destructible cabinets provide cover in selected arenas. Three later tower routes have working freight lifts that carry Square and offer an alternate traversal line.

Five chapters have **RPG minibosses**—not a restored miniboss-selection menu:

| After | Encounter | Challenge |
| --- | --- | --- |
| Windows 95 | Bridge Warden | Evade the marked charge and punish recovery. |
| Windows XP | The Projectionist | Use breakable cover against aimed fans; strike while the lens is exposed. |
| Gentoo | Forksmith | Dodge splitting volleys. The deletion front pauses at the arena boundary during this encounter. |
| Windows 11 | Consent Auditor | Jump or dash the bilateral sweep; its blue guard only drops during amber recovery. |
| macOS Tahoe | Glass Sentinel | Control the summit platform and close in between projection volleys. |

Each has a health bar, an attack tell, a recovery window, a safe approach, and an exit gate. Taking a hit returns Square to an anchor and resets an undefeated miniboss to full health; a defeated one stays defeated when the chapter is saved and resumed. They award no repeatable currency or farmable boss loot.

## What's in Mayhem 2

- **39 boss fights** (was 98). The niche archive (Windows 10X, macOS 15.6, KDE neon, Amazon Linux…) has been sealed. What remains: the legendary, the infamous, the unforgivable — 33 main bosses + 6 hidden/bonus fights.
- **Square’s story**: a revised prologue, concise encounter dialogue, a playable chapter after every boss, and aftermaths before both endings.
- **Mac OS System 6 is now the tutorial.** PIP walks fresh players through movement, jetpack, mouse-aim, firing and the dash — dashing *through* a projectile triggers a **Perfect Evade** (boss exposed, +50% damage).
- **Square is actually a square**, with far more complex boss sprites: rank-scaled horns and halos, rotating glyph rings, counter-rotating rune arcs, orbiting ember debris and an ecosystem sigil (four corners for Windows, orbital dots for macOS, laurels for Linux) around every boss.
- **Six new boss attacks**: Singularity (player-pulling gravity well), Fork Bomb (projectiles that split recursively), Packet Storm (homing packet barrage), Kernel Panic Pulse, Defrag Cross (dual sweeping lasers) and Critical Process (blackout + delayed blue screen burst).
- **Way more drama**: slow-mo kill hitstop, double shockwaves on every boss death, fight-entrance flashes, critical-HP red vignette, act banners, typewriter cutscenes.
- The **Legion** cinematic and quadrillion-HP Arch endgame remain, now with a plot behind them.
- **Boot-up cinematic**: on launch, an Award BIOS POST hands off to Windows XP's loading screen — until Arch Linux detonates through it in a shower of glass, then MAYHEM 2 slams down from above. Any key skips.
- **Hearts are back — on a timer.** They drift in every **5 seconds** and repair **12% of max HP, at least 5 HP**, on the new player-health scale, so late-game hearts are worth an order of magnitude more than early ones.
- **Balanced canisters**: the wheel offers **25% / 50% max-HP repairs**, full repair, a capped barrier charge, 2× damage for **6 seconds**, slow-motion for **5 seconds**, dash reset, no signal, or a brief **3-second** lag effect. Repairs stop at max HP. There are no fixed million-HP prizes, currency slices, or lethal damage slices. The Canister Downloader rerolls NO SIGNAL and shortens canister intervals.
- **Shop-based player power**: new saves begin with **100 max HP and 1,000 ATK per shot**. There are no levels, XP thresholds or automatic boss-clear stat gains. Spend boss-earned floppies in the shop instead. Existing earned build power is converted once.
- **🥔 GT 1030 DDR4 MODE** (Settings): the legendary 2 GB DDR4 experience. Strips shadowBlur, glows, glyph rain, menace shards and cuts particles to a third, with a flat starfield and a smoothed FPS readout — for integrated graphics, smart fridges and machines that fear the wind.
- Desktop controls are the default for boss combat. Boss-combat touch controls are off until enabled in Options; the garden always has touch buttons.
- The GitHub creator badge links to [the-creative-master](https://github.com/the-creative-master).

### Title screen and level map

The title now has a two-column layout: the game title, a single large Play / Resume action, settings and GitHub on the left; archive progress and direct utility shortcuts on the right. A current-route card identifies the next fight or unfinished chapter. **Floppy Shop, Achievements, Story / Garden, Boss Maker, Custom fight, Download ZIP, and Wipe save** remain directly accessible rather than buried in Options. Wipe is visually distinct from the primary action. Options contains the mobile-controls and low-spec toggles.

The recovering garden illustration, palette, and battle/chapter counts react to progress. The title shifts from blue to amber, violet, and red as more bosses fall; defeating Arch restores green. An unfinished chapter changes Play to **Resume chapter**.

Play opens a scrollable / swipeable, connected level map with **39 nodes for 39 bosses**, including locked bonus fights. Cleared nodes distinguish cleared battles from completed battle-and-chapter pairs. Escape returns to the title.

### Floppy shop — permanent upgrades, no levels

**CPU levels, XP and hidden HP/ATK pickups are retired.** New saves start with **100 max HP and 1,000 ATK**. Open **Floppy Shop** from the title/battle map or press **C / Shop** in an RPG area. The world pauses while shopping, and Back / Escape returns to the same RPG position.

| Purchase | Cost | Effect |
| --- | --- | --- |
| HP Expansion disk pack | **1–4 floppies** | **+100 max HP per floppy** in the pack |
| Attack Amplifier disk pack | **1–5 floppies** | **×1.5 ATK per floppy** in the pack, compounded and rounded up |

The shop now offers deterministic, themed **disk-box deals** rather than two permanently identical prices. The first eight HP pack prices are **1, 1, 2, 1, 2, 2, 3, 2**; ATK prices are **1, 2, 2, 1, 2, 3, 3, 2**. Names include salvage-bin specials, double/high-density packs, Patch Tuesday rebates, archive editions and recycled-case deals. Each eight purchases adds one to the next cycle's prices, capped at **4 HP / 5 ATK**. Patch Tuesday packs return each cycle; price caps eventually flatten the discounts. Prices are based on each item's own purchase count, never randomness or time-limited pressure.

Larger packs give correspondingly larger upgrades: **2 floppies buys +200 HP or +125% ATK**; **3 buys +300 HP or +237.5% ATK**. This preserves the underlying upgrade value per floppy rather than charging more for the same boost. The shop shows the exact price, deal name and before/after stat values before buying. Existing purchases are not recharged. Click/tap or press **1 / 2**; insufficient funds, capped stats or storage failure never consume currency. Mirror mode applies its existing multiplier to the base stats.

- **Each completed roster boss or Legion victory awards exactly 1 floppy**, including full rematches. No random quantities or no-hit multipliers. The first depleted health bar is not a win: Windows 98 pays only after its shutdown button, Debian only after the third bomb, System 6 only after all fragments, and other bosses only after their final phase.
- Defeat notifications cannot pay twice. Fleeing, dying, minibosses, traversal and achievements pay no floppies. **Custom practice bosses pay nothing**, so a tiny Boss Maker dummy cannot print money.
- A suggested starting budget is **two ATK floppies, then one HP floppy**. It is optional, not a lock. Full rematches let you earn another floppy if you want more protection or regret a spending choice.
- The historical headless budget model uses one coin per earlier main-roster win and a 2:1 per-floppy split; it does not simulate the new pack purchase order, which may require saving coins or a rematch. With ideal aimed fire (including expected baseline crits), its conservative 1.65-health-bar approximation peaks below 100 seconds across the damage-based main-roster fights (Arch is a timed survival encounter) and keeps at least six ordinary hits of health. This is a planning check, **not a guarantee of real hit rate or perfect balance**; survival phases are separately tested.
- Red combat hearts still repair **12% max HP, minimum 5**, every five seconds. They do not increase max HP. Boss HP and phase mechanics are unchanged; damage taken uses the smaller player-health scale (`max(1, round(raw damage / 1000))`). Traversal's three safety pips remain a separate retry system.

**Existing saves:** permanent HP, ATK and legacy utility benefits are retained, including previously collected hidden upgrades. The rejected world pickups no longer spawn. For pre-shop saves, credit **one spendable floppy per recorded unique roster/retired clear**; do not turn the old unused, potentially million-sized currency balance into shop purchasing power. That old number is archived at `shop.legacyBalance`. Versioned shop saves preserve their actual wallet and purchases on subsequent reloads. Legacy level/XP fields remain archival only and cannot change power. No XP accrues.

### Flee, shop, return

Press **B / Flee** during an arena fight, boss introduction, loss screen or the Windows 98 / Debian world-phase encounters. Mouse/touch Flee is supported. Square retreats to the RPG approach before that boss, not its victory aftermath. Direct map/editor fights use an authored fallback approach.

Open **C / Shop**, buy permanent upgrades, then **B / Return to boss** to restart at full phase-one HP with the stronger build. Prior story unlocks, boss clears, achievements, purchases and retired collectible gains are preserved. Reloading retains the retreat area and pending boss. Shopping is blocked inside active arena combat; using Shop during a world-based boss phase first flees the encounter. Bonus encounters, Legion and a saved custom boss also support retreat.

### Supply unlocks and retired currency

| Prize | Availability |
| --- | --- |
| Repair 25%, barrier, dash reset, no signal, lag | Starting supply pool |
| Slow-motion 5s | 2 bosses cleared |
| Repair 50% | 3 bosses cleared |
| 2× damage 6s | 4 bosses cleared |
| Full repair | 10 bosses cleared |

Locked slices remain visible with their requirement and have **zero selection weight**. Repairs are also excluded at full health, and barriers at full capacity. Barriers cap at `max(2, native shield capacity) + floor(Barrier Cache level / 2)`. Buffs refresh their short duration rather than stacking. The wheel snapshots its eligible slices so its pointer, animation, and payout agree.

Placeholder floppies have been retired from prizes, victory/death payouts, normal HUDs, and CPU-cap conversion. Power growth now comes from themed floppy-shop disk packs. The old currency achievement becomes **Field Researcher** (12 explored chapters); its ID and existing unlocked status are retained. The old RAID track becomes a functional **Barrier Cache**. Pre-shop balances are archived for compatibility; the versioned shop wallet now contains spendable boss-earned floppies.

### Phase 2

Every roster boss has a second phase. No victory, progression, or reward is granted on the first health-bar depletion. Arch retains its existing custom revival and five-shield second phase.

- **System 6:** splits into **five visible fragments, 20,000 HP each**. All five are independent targets, fire staggered rapid bursts, and must be destroyed. The HUD shows their total remaining HP and count. Autofire and drones retarget surviving enemies rather than a dead controller.
- **Windows 3.1:** six screensaver takeovers; **Slackware:** destructive root terminal; **MS-DOS 6.22:** typed reboot and full original health.
- **Windows 95:** fragment/rebuild Start Menu and six menu attacks; **Debian:** full-health three-charge sewer pursuit in place of a normal second arena phase; **Mac OS 8:** Platinum interface and diamond attacks.
- **Windows 11:** immediately deploys both **Copilot** and a clone; later waves alternate them, respecting an active-enemy cap. Copilot has a distinct AI badge.
- Other second phases combine OS-themed summons, faster signatures, split bodies, shields, healing, and teleports. Revivals clear old hazards, bullets, and burn damage and provide a short player grace period. Defeating the encounter clears its summons and awards loot exactly once.

The developer gate uses the updated case-sensitive code, stored only as a SHA-256 digest. Ampersands in the supplied code are literal `&`, not the text `&amp;`. This is a local debug gate, not a server-side security boundary.

> **Disclaimer:** every boss in Operating System Mayhem 2 comes from Operating System Mayhem 1 — this sequel is the polish pass, not a new roster.

## Saves

Progress now lives under `osm2.save.v1`. Old saves from Operating System Mayhem are migrated automatically — surviving bosses map by key (e.g. Puppy → Mint and El Capitan → Catalina). Pre-removal 42-slot saves use their frozen roster order, so removing SUSE, NT 4.0, and Red Hat cannot shift later clears. Their old clears are retained separately as retired history, not transferred to unrelated bosses. An unfinished retired aftermath resumes at the house or Debian’s sewer return. New saves also include explicit boss keys for future-safe migration. Earned power/utility modifiers, inventory, chapter progress, and stats are preserved through the one-time no-level conversion above.

### Temporary test-build save editor

From the title, select **Save Editor · TEST**. The destination list includes **every implemented RPG area, every connected house room, every roster boss's phase 1 / phase 2, Legion and your saved custom boss**. Pick a safe checkpoint: generic route anchors, all five Mayhem Jump anchors, all three BSOD anchors, both flight beacons, or any of the four stealth floors. House room choices spawn on that room's floor.

Edit permanent **max HP / ATK** directly, the spendable floppy wallet, and individual boss-clear flags. There are no CPU/veteran-level fields. Tick the confirmation and choose **Back up, Apply & Travel** to go immediately, or **Back up & Apply** followed by Play / Resume. Travel prepares earlier encounter clears and required chapter keys/flags, but preserves later wins, achievements, collected finds, settings and custom content. It does not award XP, kills or combat rewards. Backward travel intentionally rebuilds the active story scene; use the backup to undo it. Individual boss toggles alone do not move the story.

For example, select **RPG · The Cloudsea / First Landing** to continue Chapter 4, **Boss · Windows 95 · Phase 1** to test that fight, **House room · Study** to inspect its secret, or **RPG · Mayhem Stealth → Floor 3** to test a late checkpoint. Selecting a custom-boss fight before creating a boss reports a clear validation error without applying anything.

Each apply stores the previous save in `<active-save-key>.editor-backup`; **Restore pre-edit save** restores that one backup (not a history). Normal and developer slots are separate. Cancel/Close without applying leaves progress unchanged. A failed storage write is reported instead of silently applying an in-memory edit. Backups stay in this browser/origin, so do not clear site data if you need them.

**Release switch:** set `TEMP_SAVE_EDITOR = false` in `index.html` to hide and disable the temporary tool. The modal, its CSS, and the clearly marked editor methods can then be removed entirely. No dependency or extra server is needed.

For a real-browser editor smoke test, run `node tests/browser-save-editor.cjs` with the Chromium environment described below. It checks desktop mouse and tablet touch entry, all 39 boss controls, validation, applying the plains preset, resuming/reloading, restoring the backup, and cancelling with Escape.

## Headless regression checks

Run `node tests/headless.cjs` (Node.js, no dependencies). It checks:

- Both phases of all 39 bosses with full / low-spec canvas stubs, fragment collisions, autofire completion, summons, and one-time rewards.
- Progression from every roster boss into its chapter, traversal and objective completion, then the correct next fight, bonus-map return, or ending.
- Distinct physical routes for all 39 aftermaths, the redesigned opening, both secret/custom epilogues, and the inverted Arch → aftermath → Legion path.
- Safe-anchor and objective persistence across a title exit and reload; preventing level selection from skipping an unfinished chapter.
- The physical 1972-note climb, last-note theft, wreck search/key lock, mandatory descent, debris damage/retry/resume, water-side ambush, terminal command typing/attacks, and forest-to-Chapter-2 continuation.
- Chapter 2 tree traversal and collapsing collision, both computer replies/reload/80%-HP retry, one-time saved salvage, keyboard/mobile stamina taps, all six screensaver modes in both render settings, exact-health reboot in normal/inverted mode, and final door.
- Seamless house keyboard traversal/camera, thirteen distinct interiors, continuous staircase travel (no teleport steps), interrupted-stair recovery, exact room/position reload, key locks and auto-walk routing.
- Removed XP accrual/level effects, idempotent permanent-stat migration, deterministic priced HP/ATK disk packs, scaled pack benefits and reload, retired-find preservation, all 39 roster boss retreat/return paths, world-phase fleeing, and every editor area/room/boss phase/checkpoint.
- Chapter 3 room/key locks and reloads, physical cargo gate, real-movement sewer and full pursuit traversal, exact one-third charge damage/one-time victory, submerged charge, pursuit reset/reload, corpse/clue/backtracking/ladder, ten scans/seven fakes, authenticated basket gate, Start Menu/Platinum attacks, final door, and SVG source/inline parity.
- Chapter 4 plains/pad interaction, normal-steering completion of the full auto-bounce course in both quality modes, all five anchors, spring/crumble/moving-platform behavior, wrap, fall/retry, touch steering, saved checkpoint, sky exploration/reload, and migration of the previous Chapter 3 ending.
- Missing chapter definitions and invalid battle indices returning safely to a working title without losing valid progress.
- Scanner timing, ordered relays, conditional crossings, escort visibility, deletion-boundary resets, title controls, and touch/key input.
- Supported enemy patrols, safe entries/anchors, miniboss guard/recovery windows, retry resets and saved defeats, pursuit-arena pacing, cover blocking shots, pulse hit cooldowns, and lift carrying.
- Canister scaling/caps, boss-clear unlock conditions, disabled-slice exclusion, pointer-to-prize alignment, and rejection of obsolete currency / fixed-HP payouts.

Route traversal uses normal movement/jumps with damage isolated; separate tests exercise hazard damage. The canvas stub now checks required method arguments (including all seven `ellipse()` arguments) and negative arc radii, rather than silently accepting invalid drawing calls. Title checks cover zero through 39 explored segments, both quality settings, complete button rendering, and Play/Resume input. These remain headless logic / canvas-call checks, not a visual certification of every scene.

### Browser title regression

`tests/browser-title.cjs` additionally exercises the title in **real Chromium** at desktop (1280×720) and tablet-sized (740×800) viewports. It verifies grown progress leaves, painted Play-button pixels, all menu buttons, both quality settings, save/reload, mouse/touch Play/Options/Resume, and a live animation loop with no uncaught browser errors. The test reproduced the reported two-cleared-segment crash before the fix: the leaf drawing supplied five arguments to `ellipse()` instead of seven, aborting the frame before the buttons.

With a local Chromium installation and the game server already running:

```sh
npm install --prefix /tmp/osm-browser-tests --no-save playwright-core
NODE_PATH=/tmp/osm-browser-tests/node_modules \
CHROMIUM_EXECUTABLE_PATH=/path/to/chromium \
node tests/browser-title.cjs
```

`GAME_URL` defaults to `http://127.0.0.1:6767/`. Set `SCREENSHOT_DIR=.cache/menu-check` to save screenshots locally. Alternatively, install `@sparticuz/chromium` alongside `playwright-core` and omit `CHROMIUM_EXECUTABLE_PATH` on systems with its required shared libraries. Browser packages and binaries are test tooling only; they are not bundled with the game.

### Browser Chapter 3 regression

Using the same Chromium setup, run `node tests/browser-chapter3.cjs`. It waits for all 40 embedded SVGs to decode, performs real mouse clicks to collect the attic key and navigate the floor plan, verifies continuous stairs, keyboard exploration, blue-door collision and a bedroom browser reload, then renders the distinct kitchen/bedroom/bathroom/cellar, crane, cargo gate, sewer platforms, chase/submerged charge, ruins, Start Menu, and Platinum phase. It exercises Chapter 3 rendering in both quality modes and rejects uncaught page errors. `SCREENSHOT_DIR=.cache/chapter3` captures these scenes for visual inspection. Route completion and hazard/save behavior are covered by the separate headless suite; the browser smoke test is not a full manual playthrough.

### Browser Chapter 4 regression

`node tests/browser-chapter4.cjs` uses the same optional Chromium tooling. At 1280×720 and 740×800 it tests real keyboard walking/start input, simulates the complete climb with normal steering/physics (no teleporting between platforms), verifies five anchors and a zero-fall arrival, renders the plains/jump/Cloudsea in both quality modes, and reloads the sky-hub save without page errors. Set `SCREENSHOT_DIR=.cache/chapter4` for local captures.

### Browser Chapter 4 story regression

`node tests/browser-chapter4-story.cjs` uses the same optional Chromium setup. At desktop and tablet sizes it traverses the BSOD course with ordinary jumps, presses the shutdown button, boards the ship, reaches the helm, pilots the city without collisions and sneaks all four floors without a catch. It checks ME’s crash, all three boss rewards, completed-save reload, touch/mouse flight controls, both quality settings and uncaught browser errors. These tests share the normal-movement controllers with the headless suite, not teleporting traversal shortcuts. `SCREENSHOT_DIR=.cache/chapter4-story` captures each new section. The headless suite additionally tests explicit ground loss, flight collision, guard detection/cover, hidden movement lockout, checkpoint reloads and reward isolation.

### Browser floppy-shop regression

`node tests/browser-shop.cjs` uses the Chromium setup above. On desktop and tablet layouts it clicks/taps the title and RPG shops, rejects insufficient funds, completes a two-phase boss for exactly one floppy, buys ATK and HP, reloads, returns to the same RPG position and re-enters the boss. It checks retired world pickups remain absent. `tests/browser-exploration-power.cjs` is a compatibility entry point for this replacement test. Set `SCREENSHOT_DIR=.cache/shop` for shop screenshots.

### World-overhaul browser checks

- `node tests/browser-course-inputs.cjs` completes one isolated apparatus fixture for each of the nine late-campaign modes through real keyboard and touch events, with before/during/after captures. These fixtures are separate from the full movement tests.
- `node tests/browser-chapter-variety.cjs` audits all 32 late-campaign route entries and their nine activity modes.
- `node tests/browser-world-audit.cjs` screenshots all 60 route entries, all additional authored rooms and all 13 house rooms. This is a **render audit**, not a traversal claim.
- `node tests/browser-world-traversal.cjs` physically completes all 39 authored networks on desktop/tablet with ordinary movement, chapter-specific apparatus, retained side-route ladders and door interactions. It captures every room transition and checks zero traversal currency, keyboard/touch ladders, house door collision and the blue lock. It does not teleport the player to complete a route; input/collision fixtures are separate.
- `node tests/browser-wayfinding.cjs` checks 394 reachable objective/room combinations, unlocked next-door directions, companion/guard priorities, and captures all 39 district entries plus seven early routes with guidance visible.
- `node tests/browser-early-traversal.cjs` completes the rebuilt opening, key/bridge/descent, forest canopy, fragile tree, crane/computer, cargo and water/door routes on desktop/tablet.
- `node tests/browser-chapter3.cjs`, `node tests/browser-chapter4.cjs` and `node tests/browser-chapter4-story.cjs` cover the continuous house, sewer/ruins renders and quest inputs, full auto-bounce course, BSOD/button, flight, stealth and ME aftermath. Headless tests additionally complete the three-bomb pursuit and relic quest.
- `node tests/browser-standalone.cjs` checks the downloadable file under `file://`, embedded MP3 verification, recoverable campaign loader errors/retry/cancellation, finite campaign HP, and zero HTTP requests.

All browser commands use optional `playwright-core` / Chromium tooling as described above. `SCREENSHOT_DIR` selects the local capture folder. Successful automated route/collision checks are **not a complete human difficulty review or an uninterrupted six-minute live Arch playthrough**.
