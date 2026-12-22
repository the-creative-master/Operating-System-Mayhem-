# Operating System Mayhem 2

A single-file, desktop-first arcade boss rush starring operating-system history — now with an RPG Town attached.
Open `index.html` in a modern browser; the game has no build step and keeps progress in browser local storage.
**Mayhem 1 saves carry over automatically** (see "Save migration" below).

## What's new in Mayhem 2

### The Penguin Purge 🐧
The 98-boss free-for-all is retired. The campaign is now a lean **26-boss story ladder**
(plus a bonus shelf and the final boss = **31 bosses total**):

- **Kept Windows:** MS-DOS 6.22, Windows 1.0, 3.1, 95, NT 4.0, 98, XP, Vista, 7, 10, 11
  (+ Windows 8 and Win XP: Horror Edition as optional bonus bosses)
- **Kept macOS:** System 6, Mac OS 8.6, Mac OS 9, Cheetah, Tiger, Leopard, Snow Leopard,
  Yosemite, Big Sur, Sequoia, Tahoe
- **Kept Linux — the four legends:** Debian 1.1 Buzz, Ubuntu 4.04, Linux Mint, and
  Gentoo 1.4 as Gatekeeper of the final boot (+ SteamOS and Windows Server 2025 bonus bosses)
- **Final boss:** Arch Linux, unchanged and still ridiculous.

The other 67 bosses (24 extra distros, Slackware, SUSE, Kali, Void, ChromeOS, XP x64,
Windows Phone, the server dupes…) are retired from the ladder — but not deleted.
Retired bosses now live in RPG Town: they work jobs, dispense wisdom, and roam the
Grind Field as wild encounters.

Every surviving boss keeps its three exclusive signature attacks plus the two shared
ecosystem attacks, and the ladder was rebalanced so difficulty climbs steadily
(the old mid-ladder Gentoo is now the final gatekeeper at ~1.4B HP).

### RPG Town 🏘 (press **V**)
Between (and even mid-) boss runs, you can walk **The Desktop** — a one-street town:

- **Walk/jump/talk:** A/D to walk, W/↑/Space to jump, **E** to talk (clicks work too)
- **Clippy 📎** — town greeter, lore dispenser, and your act-end debrief officer
- **Mallory.EXE's shop** — potions, coffee and power snacks for floppies
- **Puppy's Inn** — rest for a next-fight damage buff
- **Quest Board** — 9 quests (FIRST BOOT → I USE ARCH, BTW); rewards land automatically
- **CPU Tower door** — the existing 100-level hardware tower
- **Boss Arena Gate** — straight back to the boss-select menu
- **Grind Field 🌿** — fight wild retired distros (Slackware, Manjaro, Tails, ~60 more)
  with stats scaled to your rig, for floppies + RPG XP
- **Defeated bosses move in:** beat Debian, XP, Windows 95 or Mint and they'll show up
  in town as NPCs with their own dialogue trees and rewards

Act finales (Mac OS 9, Windows 7, Windows 11, Gentoo) now route you into town for a
Clippy debrief with rewards and story beats before the next act — beating Gentoo opens
the final choice: face Arch, or go grind first.

### RPG progression (the soul level)
Separate from the CPU Tower's hardware levels, you now earn **RPG XP** from bosses,
quests, grind encounters and dialogue choices:

- **Potions 🧪** — press **R** in a fight (or tap the potion chip) to heal 35%
- **Buffs** — inn rests, coffee and snacks boost your next fight only
- **Talents** — every RPG level offers 3 permanent picks (Power Overclock, Extra Hearts,
  Turbo Fan, Lucky Registries, Floppy Magnet, Afterburner), stacked forever
- 4 new achievements for town life (Citizen of the Desktop, Side Quest Spring,
  Quest Board Champion, Potion Hoarder)

### Invert / Veteran ladder
Still unlocked by clearing everything. Mirror-dimension specials are now
Windows 98 (1.1B HP), **Win XP: Horror Edition (200T HP)** and Arch (1QD HP) —
Tails got purged, so Horror Edition took the throne.

## Save migration 🔄
Mayhem 1 saves (98- or 94-slot `defeated[]`) are mapped **by boss key** onto the
Mayhem 2 roster — every clear you earned on a surviving boss is kept.
Clears on retired bosses pay a one-off **pension of 2,500💾 each** instead of vanishing.
Your CPU level, Veteran level, floppies, achievements, miniboss claims and custom
boss all carry over; the town/RPG layer starts fresh.

## Controls
- **WASD/arrows** move & jetpack · **mouse** aim + shoot · **Shift** dash
  (dash through attacks for a Perfect Evade: boss exposed 2.2s, +50% damage)
- **R** drink potion · **V** RPG Town · **F** auto-fire · **C** CPU Tower ·
  **Enter** next fight · **A** trophies · **S** settings · **N** mute
- In town: **A/D** walk · **W** jump · **E** talk · **1–6** dialogue choices · **Esc** leave

Desktop controls are the default. Touch controls are off until enabled in Settings.
The GitHub creator badge links to [the-creative-master](https://github.com/the-creative-master).

Press Escape to back out of settings, the miniboss select screen, or a conversation.
The main menu's Next Fight button resumes the campaign; act finales resume in town.
