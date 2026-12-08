# Operating System Mayhem — FRAME

**FRAME rebuild 1 · 12 chapters** is the default game. You play a video-player window surviving removal inside a computer—not the older outdoor Square campaign and not a desktop simulator.

Arch broke the preview, blamed FRAME and persuaded the user to uninstall it. A recovery file still holds an unfinished evening walk. Recover your memories, rescue the caption file SUB and return the video without giving away the right to decide what happens to your own window.

## Play

- **Live preview:** port **6773**, served by `python3 -u tools/serve-game.py --port 6773`.
- **Offline:** download/open [`Operating-System-Mayhem.html`](downloads/Operating-System-Mayhem.html). Its original Arch recording is embedded; no server or install is needed.
- Look for **FRAME rebuild 1 · 12 chapters** at the bottom-right of the game. The preview uses no-store headers and a build-tagged entry URL.

**Enter** starts/continues. **A/D or arrows** move, **Space** jumps and **E** interacts. Each activity explains its own controls. **P / Escape** pauses; **M** returns to the story title. On-screen controls support landscape touch. In combat: hold **W/Space** for jetpack, **J** fires, **F** toggles auto-fire, **Shift** dashes and **B** returns safely to the story. Arch's audio may require **P / Resume** after browser focus changes.

**Save editor:** press **F2**, or choose Save Editor on the title/pause menu. Select a chapter activity or individual boss, set persistent HP/ATK overrides (0 = normal capacity), or restore the automatic pre-edit backup. Applying/restoring requires confirmation. A selected destination fills prerequisites and clears later FRAME progress; the archived campaign is not edited.

## Chapters

| Chapter | Activity |
| --- | --- |
| 1 · A trace in System32 | Recover memories, cross ASCII platforms and a reversible plus cable, take the room key and backtrack to original System 6 |
| 2 · The allocation sea | Steer a carrier through TRIM lanes and rescue three caption blocks |
| 3 · It worked yesterday | Rotate dynamic-linker channels to reconnect the decoder |
| 4 · A long way up | Bounce up CPU cache shelves with wraparound steering and saved anchors |
| 5 · The cut they showed | Swap distinct source shots into the original timecode order |
| 6 · Nobody renders alone | Carry a final frame across heat cycles; cool on safe pads |
| 7 · Quarantine is not a home | Time scanner crossings and hide inside recessed sockets |
| 8 · Undo is not forgetting | Rewind and ride a moving snapshot page |
| 9 · Someone asks where you went | Restore the visible four-lane loopback clock |
| 10 · The interrupt storm | Fly scrolling gates and collect every checksum |
| 11 · The signature that wasn’t yours | Reconstruct a chain of actual authorisation seals |
| 12 · The last frame | Render the honest range, survive original Arch, choose what happens to FRAME |

The story uses **35 original canonical encounters**, including System 6 and Arch. System 6 splits into six real pieces in FRAME's Chapter 1; the legacy game retains five. Debian's pursuit and Windows 98's background takeover retain their mechanics. Arch uses its unchanged full four-phase recording. Its ending cannot be shortened by damage.

The ending download is a **JSON project record**, not a real MP4 export or recovery of files from your device.

## Saves and build integrity

FRAME retains its previous keys: `osm.computer-rpg.chapter1.v1` and `osm.computer-rpg.story.v1`. Existing compatible progress is loaded; completed Chapter 1 opens the continuation. Activities/evidence and individual cleared bosses checkpoint separately. New Story requires confirmation. Browser-origin storage is independent between live preview and downloaded file; don't clear site storage to troubleshoot caching.

The earlier game is preserved at **Earlier Campaign** / `?legacy=1`, with its own save. [Archived documentation](docs/legacy-readme.md).

This release was **reconstructed from the conversation after missing workspace files**, not recovered byte-for-byte. Browser caching can display an older page but normally cannot overwrite server source files. The cause of the missing workspace state is not established. [Rebuild details and exact validation limits](docs/frame-rebuild.md).

```sh
node tools/build-frame.cjs         # embed, bundle audio, write SHA-256 manifest
node tools/build-frame.cjs --check # detect stale/changed release files
python3 -u tools/serve-game.py --port 6773
```

`downloads/FRAME-build.json` records source/release hashes; preview `/__build` serves it. Author `src/frame-{content,runtime,presentation,editor,integration}.js`; do not edit only the embedded copies in index.html. Keep a single preview running.

Automated checks cover keyboard/touch opening traversal, eleven continuation tasks, canonical battle adapter fixtures, save editor/backup, original Arch audio and guarded ending, offline play and legacy regressions. The full Arch completion check deliberately uses invulnerability; **it is not human difficulty testing**. See the rebuild notes for commands and fixture distinctions.

**Not a Play Store-ready Android release.** Human narrative/art acceptance, difficulty review, accessibility and real-device Android QA remain necessary.
