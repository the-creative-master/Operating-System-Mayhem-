# Operating System Mayhem — REWRITTEN

A complete ground-up rewrite of the boss-rush arena battler where you play as a
tiny square with a jetpack, deleting anthropomorphic operating systems one
boot at a time.

**Play it:** open `index.html` in any browser. No build step, no dependencies —
one self-contained file (canvas engine, DOM dialogue, WebAudio synth).

## What's new in the rewrite

- **Brand-new engine & UI shell** — top nav (Hub / Town·RPG / CPU Tower /
  Trophies / Settings), resource chips (💾 floppies, 🧠 CPU level, ✦ RPG level,
  🧪 potions), and crisp DOM dialogue with typewriter text and choice buttons.
- **New save key** `osmayhem.rewritten.v1`. Your old progress isn't lost:
  **Settings → Import Mayhem 1/2 save** migrates clears, level and trophies
  from this browser's old save, with a 2,000💾 pension per retired boss.
- **The old website is not deleted — it's buried.** Settings → Advanced →
  Legacy Vault links to `legacy-mayhem2.html` (the 31-boss Mayhem 2) and
  `legacy-mayhem1.html` (the original 98-boss build), preserved exactly as
  they were.

## The game

- **20-boss ladder** — System 6 → Windows 1.0 → MS-DOS → 3.1 → 95 → 98 →
  Mac OS 9 → Debian → XP → Cheetah → Tiger → Windows 7 → Ubuntu → Mint →
  Windows 10 → Big Sur → Windows 11 → Tahoe → Gentoo → **ARCH (final)**,
  plus 3 bonus bosses (XP Horror, Windows 8, SteamOS), bespoke intro/death
  banter, and boss-signature bullet patterns (radials, spirals, homing pops,
  screen lasers, floor slams, popup ads…).
- **CPU Tower** — 60 hardware generations from the 8088 to a CPU named YOU.
  Boss kills earn CPU XP and climb the ladder; every level raises damage,
  HP, shot streams and fire rate.
- **RPG Town (press V)** — a walkable street with P.I.P. your guide robot,
  a shop (potions, coffee, power snacks), Puppy's Inn (rest buff), the
  Quest Board (9 quests), retired-boss citizens (Debian the librarian, XP
  the hill farmer, Mint the neighbour…), and the Grind Field — wild
  distros with stats scaled to your rig. Soul XP levels your **RPG level**,
  granting permanent **talents** (Power, Vitality, Swift, Luck, Greedy,
  Dash). Act debriefs play in town after OS 9, Windows 7, Windows 11 and
  Gentoo.
- **Minibosses** — Ghost Window, Void Linux and BeachBall: 5 XP claims each,
  then a 2-hour reboot cooldown.
- **Forge-a-Boss** — build a custom OS from name, emoji, HP and pattern, and
  fight it.
- **Perfect Evade** — dash through a bullet at the last instant to expose
  the boss for +50% damage.
- **Horror Edition (Invert)** — beat Arch to unlock Veteran levels and the
  Invert toggle: same bosses, trillion-HP stats, real consequences.
- **16 trophies**, potions (R) mid-fight, touch controls, auto-fire (F),
  synthesized sound effects with a mute toggle (N).

## Controls

| Input | Action |
|---|---|
| A/D or ←/→ | move |
| W / ↑ / Space | jetpack |
| Shift / K | dash (dodge through bullets = Perfect Evade) |
| Mouse | aim · hold click to fire |
| R | drink potion (heal 35%) |
| F | auto-fire toggle |
| E / Enter / Space | talk & advance dialogue |
| 1–6 | pick dialogue choice / talent |
| Esc / P | pause (fight) · leave town · skip dialogue |
| V | RPG Town · C | CPU Tower · N | mute |

## Files

| File | What |
|---|---|
| `index.html` | **The rewrite** — this is the game to play. |
| `legacy-mayhem2.html` | Mayhem 2 archive (31 bosses + RPG Town), linked from the in-game Legacy Vault. |
| `legacy-mayhem1.html` | The original v1 (98 bosses), also in the Vault. |

Everything runs offline. Progress lives in `localStorage` — export it from
Settings before clearing browser data.
