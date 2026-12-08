# Late-campaign gameplay variety

## Why this changed

The cyclic room graphs still hid a repeated activity: climb a ladder, activate a marker, find another door. Different room names and backgrounds were not sufficient. This revision replaces that interaction loop on **all 32 connected Chapter 5–12 approaches**, including arrivals and backstage. The 39-district / 190-room connectivity graph is retained for story continuity; the late-campaign platforms, apparatus, required actions, traversal physics and scenery are changed.

## Activities

| Chapter | Core activity | Controls and completion rule |
| --- | --- | --- |
| 5 | Investigate the records | Hold **J / Pulse** near the original page under the inspection lamp. The adjacent copies do not count; merely walking over a page or pressing Use cannot preserve it. |
| 6 | Work the foundry | Belts carry Square; cycling pistons force a jump or a wait. **Up / Down** turns the pressure wheel. Hold the indicator inside the brass target band; different stations have different targets. |
| 7 | Cross with a companion | Speak with **E / Use**, stay within sight, and reach each refuge together. **Down** shelters the crossing during the patrol sweep, at a slower walking speed. Leaving the companion behind does not complete a refuge. |
| 8 | Reconnect the optical exchange | **Up / Down** rotates a mirror and its reflected beam. Hold the beam on its authored receiver; there is no numbered relay-prefix puzzle. |
| 9 | Broadcast from the skyway | **E / Use** boards the aerial carrier; ride through the high relay. Inspection sentries occupy supported mid-line perches. **Jump** releases the carrier. |
| 10 | Evacuate the flooded district | **E / Use** boards a skiff. **Left / Right** rows. Stop near a stranded group until loading finishes; disembark with **Use** near a pier. The flood hurts an unboated player; Jump cannot silently abandon the skiff in deep water. |
| 11 | Refuse the forged seals | **Dash** actually crosses a seal during its pale scanner window. A nearby dash, walking through it, or crossing while closed does not count. |
| 12 | Disconnect the root reservoir | Hold **Up** in a vent to rise to the root balcony; **J / Pulse** disconnects the high root. A pulse from the floor cannot reach it. Backstage then uses a stage carriage to secure the evidence above the recital hall. |

Touch buttons expose the same inputs. Existing movement, combat, optional departure guards, shop, currency and boss rewards remain shared with the rest of the game. Chapter-specific scenery includes rolling archive stacks, foundry pipes, shelter streets, glass optics, cable towers, flooded facades and root canopies. Platforms are supported catwalks/piers rather than scattered grass blocks. Apparatus and the guidance HUD describe the new verbs instead of the old switch instructions.

## Save compatibility

- Course maps use route version **7**; unaffected side districts retain version 6.
- Version-six saves for these same room graphs migrate safe-room checkpoints, visited rooms, completed objective indices, introduced state and rescued companions. Neither the graph nor objective indexing changed, so already committed work is not discarded.
- Mirrors and pressure wheels retain their current values when the journey is saved. Completed objectives remain completed.
- Mid-action timers, active rides, transient enemies and projectiles are not save anchors. Reloading places Square at the last safe room; it does not restore a carrier over a void. Damage clears an active ride before returning to that anchor.
- Boss order, chapter boundaries, three bosses per chapter, one-floppy victories, the house collision implementation and Arch's recording/chart are unchanged. Exact RPG scenery-layer continuity into fights is still checked.

## Validation

- `node tests/headless.cjs`: full regression suite, connected late campaign, all 32 version-six checkpoint migrations, nine apparatus behaviors, incorrect-action rejection, wheel/mirror reload, escort shelter, skiff/water safety, actual dash crossing, root reach, and unchanged boss/economy/early-chapter regressions.
- `node tests/browser-course-inputs.cjs`: all nine activity fixtures completed at 1280×720 with real keyboard events and at 740×800 with real touch events; before/during/after captures; no stuck controls or page errors. Fixture positioning is explicit and is **not** presented as full traversal.
- `node tests/browser-world-traversal.cjs`: all 39 authored networks completed with ordinary movement, course inputs and door use at both viewports. 217 room-transition screenshots per viewport. This controller does not teleport between objectives; invulnerability isolates traversal from combat difficulty.
- `node tests/browser-wayfinding.cjs`: 394 reachable objective/room combinations, companion and guard priorities, unlocked local-door guidance and 46 entry captures.
- `node tests/browser-battle-presentation.cjs`: 41 exact scenery entry/reconstruction matches per viewport, fight captures, four Arch phases in both quality settings and nonoverlapping header controls.
- `node tests/browser-standalone.cjs`: offline single-file course content and campaign, verified embedded recording, loader retry/cancel, mortal campaign Arch and zero HTTP requests.

The tests do not certify human difficulty balance, subjective variety or perfect musical alignment. The offline [Chapter Variety Review](../downloads/Chapter-Variety-Review.html) preserves actual browser captures; raw captures and browser dependencies remain local/ignored.

## Editable sources

- `src/campaign-courses.js`: 32 route specifications, room-local ledges, course application and save-value cleaning.
- `src/campaign-course-methods.js`: apparatus interactions, ride physics, completion rules and chapter scenery.
- `src/world-methods.js`: shared physical movement, doors, companions and collision-backed world rendering.
- `src/bespoke-routes.js`: objective-aware guidance, including carrier/skiff boarding.
- `tests/world-controller.cjs`: ordinary-input route planner shared by headless and browser tests.

After editing source, run `node tools/embed-world.cjs` and `node tools/build-standalone.cjs`. Build the offline evidence gallery with `.venv/bin/python tools/build-route-review.py --courses` after the browser checks populate `.cache/course-inputs`, `.cache/variety-walk` and `.cache/variety-direction`.
