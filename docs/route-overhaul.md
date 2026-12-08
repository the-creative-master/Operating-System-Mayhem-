# Route overhaul

> **Late-campaign follow-up:** distinct room graphs alone did not fix the repeated gameplay loop. Chapters 5–12 now replace generic ladders and switches with chapter-specific apparatus. See [Chapter variety](chapter-variety.md) and the new offline Chapter Variety Review. The graph table below still describes connectivity, not the old interaction loop.

## Scope and design

The former generic route builder has been removed. Its 39 districts are explicit connected graphs (190 rooms). Every graph has a cycle; entrance, required mechanisms and departure are placed independently. Doors are explicit E/Use transitions, not pass-through foreground houses. Earlier story-specific courses remain bespoke and now include physical switchbacks, canopy approaches and house return loops.

## Visual correction after the rejected scatter pass

- Removed optional scattered grass platforms rather than adding more decoration to them.
- Opening switchbacks and the key/cargo cliffs are maintained timber walks with rails, deck boards and rock brackets. The forest has two deliberate canopy rises above rooted ground; its old foreground tree layer no longer obscures the walking surfaces.
- No grass-ledger tiles on interior shelves or catwalks. District shelves have metal/timber fascia, ceiling hangers and brackets; planted beds stay on the actual ground.
- Objective guidance computes an unlocked local-door path and highlights the next door or objective ladder. It prioritizes an unrescued companion and an undefeated departure guard, rather than pointing at an unusable exit. Door signs render above structural art so brackets cannot cover their labels.
- Automated wayfinding checks cover 394 reachable objective/room combinations. This is not proof that the visual design is appealing or that every course is well balanced for a human player.

## Authored districts

| Route key | Rooms | Required search | Connections |
| --- | --- | --- | --- |
| `w2k` | 5 | Flooded Index → Transfer Cage; exit: Roof Registry | Intake Atrium ↔ Flooded Index; Intake Atrium ↔ Reading Balcony; Flooded Index ↔ Transfer Cage; Transfer Cage ↔ Reading Balcony; Reading Balcony ↔ Roof Registry |
| `wxp` | 5 | Splice Room → Lens Chamber; exit: Return Screen | Projection Booth ↔ Shutter Hall; Shutter Hall ↔ Splice Room; Splice Room ↔ Lens Chamber; Lens Chamber ↔ Projection Booth; Projection Booth ↔ Return Screen |
| `cheetah` | 5 | Inlet Cistern → Counterweight; exit: Frame Gallery | Tidal Dock ↔ Inlet Cistern; Inlet Cistern ↔ Overflow Loft; Overflow Loft ↔ Frame Gallery; Frame Gallery ↔ Counterweight; Counterweight ↔ Tidal Dock |
| `gentoo` | 5 | Scrap Overlook; exit: Forksmith Yard | Loading Bay ↔ Cooling Trench; Cooling Trench ↔ Furnace Gantry; Furnace Gantry ↔ Scrap Overlook; Scrap Overlook ↔ Loading Bay; Furnace Gantry ↔ Forksmith Yard |
| `fedora` | 5 | Survey Office → Counterbalance; exit: Broken Mast | Lift Well ↔ Survey Office; Lift Well ↔ Counterbalance; Survey Office ↔ Broken Mast; Counterbalance ↔ Observation Deck; Broken Mast ↔ Observation Deck |
| `srv2003` | 5 | Spool Walkway → Recipient Vault → Sender Switch; exit: Dispatch Roof | Dead Letter Hall ↔ Sender Switch; Sender Switch ↔ Recipient Vault; Recipient Vault ↔ Dead Letter Hall; Dead Letter Hall ↔ Spool Walkway; Spool Walkway ↔ Dispatch Roof; Dispatch Roof ↔ Dead Letter Hall |
| `ubuntu4` | 5 | Walled Orchard → Canal Walk; exit: Shelter | Old Gate ↔ Walled Orchard; Old Gate ↔ Canal Walk; Walled Orchard ↔ Neighbor Courtyard; Canal Walk ↔ Neighbor Courtyard; Neighbor Courtyard ↔ Shelter |
| `tiger` | 5 | Scanning Loft → Maintenance Drain; exit: Map Terminal | Service Yard ↔ Blind Recess; Blind Recess ↔ Scanning Loft; Scanning Loft ↔ Map Terminal; Map Terminal ↔ Service Yard; Service Yard ↔ Maintenance Drain; Maintenance Drain ↔ Blind Recess |
| `wvista` | 5 | Broken Span → Signal Alcove; exit: Lamp Tower | Viaduct Foot ↔ Inspection Spiral; Inspection Spiral ↔ Broken Span; Broken Span ↔ Lamp Tower; Lamp Tower ↔ Signal Alcove; Signal Alcove ↔ Viaduct Foot |
| `leopard` | 5 | Accession Wing → Revision Wing; exit: Glass Vestibule | Glass Vestibule ↔ Accession Wing; Glass Vestibule ↔ Revision Wing; Accession Wing ↔ Conservatory Crown; Revision Wing ↔ Conservatory Crown; Conservatory Crown ↔ Unfinished Garden; Unfinished Garden ↔ Accession Wing |
| `mint` | 5 | First Stone → Second Stone; exit: Unmarked Path | Garden Gate ↔ First Stone; Garden Gate ↔ Quiet Basin; Quiet Basin ↔ Second Stone; First Stone ↔ Second Stone; Second Stone ↔ Unmarked Path |
| `snowl` | 6 | Power Mezzanine → Cold Reel; exit: Return Airlock | Airlock ↔ Cooling Chamber; Cooling Chamber ↔ Power Mezzanine; Power Mezzanine ↔ Cold Reel; Cold Reel ↔ Defrost Shaft; Defrost Shaft ↔ Return Airlock; Return Airlock ↔ Airlock; Return Airlock ↔ Cooling Chamber |
| `w7` | 5 | Shelter Line → Public Record → Transmitter Roof; exit: Public Lobby | Public Lobby ↔ Shelter Line; Public Lobby ↔ Public Record; Shelter Line ↔ Aerial Gantry; Public Record ↔ Aerial Gantry; Aerial Gantry ↔ Transmitter Roof; Transmitter Roof ↔ Shelter Line |
| `w8` | 5 | South Tile → Crossing Hall; exit: Audit Door | Split Concourse ↔ North Tile; Split Concourse ↔ South Tile; North Tile ↔ Crossing Hall; South Tile ↔ Crossing Hall; Crossing Hall ↔ Audit Door; Audit Door ↔ North Tile |
| `kali` | 5 | Filter Cabinet → Raw Packet; exit: Comparison Desk | Audit Landing ↔ Raw Packet; Raw Packet ↔ Filter Cabinet; Filter Cabinet ↔ Comparison Desk; Comparison Desk ↔ Publication Shaft; Publication Shaft ↔ Audit Landing; Filter Cabinet ↔ Publication Shaft |
| `w10` | 5 | Manual Override → Release Walk → Pump Chamber; exit: Agreement Hall | Agreement Hall ↔ Acceptance Loop; Acceptance Loop ↔ Manual Override; Acceptance Loop ↔ Pump Chamber; Manual Override ↔ Pump Chamber; Pump Chamber ↔ Release Walk; Release Walk ↔ Agreement Hall |
| `catalina` | 5 | Coastal Balcony → Lower Towpath; exit: Dry Shelter | Flood Stair ↔ Coastal Balcony; Flood Stair ↔ Lower Towpath; Lower Towpath ↔ Evacuation Court; Coastal Balcony ↔ Evacuation Court; Evacuation Court ↔ Dry Shelter |
| `bigsur` | 5 | Surge Cellar → East Counterweight; exit: Relief Tower | Causeway West ↔ Surge Cellar; Surge Cellar ↔ Pump Gallery; Pump Gallery ↔ Relief Tower; Relief Tower ↔ Causeway West; Pump Gallery ↔ East Counterweight; East Counterweight ↔ Relief Tower |
| `monterey` | 5 | Unsigning Room → Refusal Balcony; exit: Archive Escape | Settlement Table ↔ Unsigning Room; Settlement Table ↔ Shredder Floor; Unsigning Room ↔ Archive Escape; Shredder Floor ↔ Archive Escape; Shredder Floor ↔ Refusal Balcony; Refusal Balcony ↔ Unsigning Room |
| `w11` | 6 | Raw Input → Reply Chamber; exit: Auditor Court | Generated Lobby ↔ Raw Input; Generated Lobby ↔ Reply Chamber; Raw Input ↔ Question Well; Reply Chamber ↔ Question Well; Question Well ↔ Auditor Court; Auditor Court ↔ Boundary Door; Reply Chamber ↔ Boundary Door |
| `sequoia` | 6 | Western Sluice → Eastern Sluice; exit: Tower Foot | Root Landing ↔ Western Sluice; Root Landing ↔ Return Channel; Western Sluice ↔ Root Canopy; Return Channel ↔ Eastern Sluice; Root Canopy ↔ Tower Foot; Eastern Sluice ↔ Tower Foot; Root Canopy ↔ Eastern Sluice |
| `tahoe` | 6 | Lower Reflection → Broken Looking Glass; exit: Backstage Bridge | Glass Foyer ↔ Lower Reflection; Lower Reflection ↔ Spiral Service; Spiral Service ↔ Broken Looking Glass; Broken Looking Glass ↔ Sentinel Balcony; Sentinel Balcony ↔ Glass Foyer; Broken Looking Glass ↔ Backstage Bridge |
| `wxph` | 5 | Night Window → Reversed Hall; exit: Unrecorded Room | Unlit Porch ↔ Wrong Stair; Unlit Porch ↔ Reversed Hall; Wrong Stair ↔ Night Window; Night Window ↔ Unrecorded Room; Unrecorded Room ↔ Reversed Hall |
| `arch` | 5 | Photograph Alcove → House Veranda; exit: Garden Gate | Garden Gate ↔ Water Channel; Water Channel ↔ Photograph Alcove; Photograph Alcove ↔ House Veranda; House Veranda ↔ Evening Path; Evening Path ↔ Garden Gate |
| `steam` | 4 | Concourse Roof → Missed Platform; exit: Open Shelter | Departure Lobby ↔ Missed Platform; Departure Lobby ↔ Concourse Roof; Missed Platform ↔ Open Shelter; Concourse Roof ↔ Open Shelter |
| `chromeos` | 5 | Last Reply → First Voice → Second Voice; exit: Goodbye Bridge | Window Exchange ↔ First Voice; Window Exchange ↔ Second Voice; First Voice ↔ Last Reply; Second Voice ↔ Last Reply; Last Reply ↔ Goodbye Bridge; Goodbye Bridge ↔ Window Exchange |
| `rhapsody` | 5 | First Index → Second Index; exit: Sealed Copy | Custodian Desk ↔ First Index; First Index ↔ Sealed Copy; Sealed Copy ↔ Second Index; Second Index ↔ Custodian Desk; Second Index ↔ Public Vault; First Index ↔ Public Vault |
| `server2025` | 5 | Order Spool → Release Tower; exit: Open Gate | Boundary Desk ↔ Closure Trench; Closure Trench ↔ Order Spool; Order Spool ↔ Release Tower; Release Tower ↔ Open Gate; Open Gate ↔ Boundary Desk; Boundary Desk ↔ Order Spool |
| `omni` | 4 | Unowned Record → Empty Throne; exit: Unclaimed Gate | Unclaimed Gate ↔ Unowned Record; Unclaimed Gate ↔ Empty Throne; Unowned Record ↔ Open Morning; Empty Throne ↔ Open Morning |
| `custom` | 5 | Found Record → Open Question; exit: Provisional Loft | Unmapped Junction ↔ Unverified Room; Unverified Room ↔ Found Record; Found Record ↔ Provisional Loft; Provisional Loft ↔ Unmapped Junction; Unmapped Junction ↔ Open Question; Open Question ↔ Unverified Room |
| `annexLanding` | 4 | Baggage Well → Admission Office; exit: Annex Approach | Eastern Mooring ↔ Baggage Well; Baggage Well ↔ Admission Office; Admission Office ↔ Annex Approach; Annex Approach ↔ Eastern Mooring |
| `foundryGate` | 4 | Overflow → Crank House; exit: Loading Crown | Freight Lock ↔ Crank House; Freight Lock ↔ Overflow; Crank House ↔ Loading Crown; Overflow ↔ Loading Crown |
| `neighborGate` | 4 | Old Orchard → Lower Lane; exit: Shelter Porch | Service Gate ↔ Old Orchard; Service Gate ↔ Lower Lane; Old Orchard ↔ Shelter Porch; Lower Lane ↔ Shelter Porch |
| `glassGate` | 4 | District Exchange → Return Circuit → Vault Bus; exit: Conservatory Threshold | Conservatory Threshold ↔ District Exchange; District Exchange ↔ Vault Bus; Vault Bus ↔ Return Circuit; Return Circuit ↔ Conservatory Threshold; District Exchange ↔ Return Circuit |
| `broadcastGate` | 4 | Inspection Booth → Silent Underpass; exit: Public Stairs | Station Approach ↔ Inspection Booth; Station Approach ↔ Silent Underpass; Inspection Booth ↔ Public Stairs; Silent Underpass ↔ Public Stairs |
| `tideGate` | 5 | Intake Well → Dry Crossing; exit: Coastal Landing | Alarm Dock ↔ Intake Well; Intake Well ↔ Pump Stair; Pump Stair ↔ Dry Crossing; Dry Crossing ↔ Coastal Landing; Coastal Landing ↔ Alarm Dock |
| `boundaryGate` | 4 | Original Refusal → Standing Order; exit: Unsigned Door | Signature Hall ↔ Original Refusal; Signature Hall ↔ Standing Order; Original Refusal ↔ Unsigned Door; Standing Order ↔ Unsigned Door; Original Refusal ↔ Standing Order |
| `rootGate` | 4 | Western Root → Return Power; exit: Last Reservoir | Open District Gate ↔ Western Root; Open District Gate ↔ Return Power; Western Root ↔ Last Reservoir; Return Power ↔ Last Reservoir |
| `concertDoor` | 5 | Record Safe → Lighting Bridge; exit: Curtain | Service Entrance ↔ Record Safe; Service Entrance ↔ Lighting Bridge; Record Safe ↔ Piano Loft; Lighting Bridge ↔ Piano Loft; Piano Loft ↔ Curtain; Curtain ↔ Record Safe |

## Evidence and limitations

- Headless: all 39 bosses and aftermaths; connected Chapters 5–12; 39 cyclic networks / 190 rooms; swept facade/ceiling collision; room/anchor reload; old-save migrations; shop/reward isolation; early chapter quests and Arch shared-combat regressions.
- Chromium desktop/tablet: all 39 networks physically traversed; 217 transition captures per viewport; ladder keyboard/touch input; house door and blue-lock collision; no page errors. Route controllers use invulnerability to isolate geometry from damage. They do not claim human difficulty balance.
- Chromium early routes: seven courses completed at both viewports with 14 captures each.
- Chromium house: real attic-key/map clicks, continuous stairs, keyboard exploration, blue-lock collision and bedroom reload; all 55 embedded SVGs decoded.
- Chromium Chapter 4: full normal-physics auto-bounce ascent; full BSOD course/button, airship/helm, collision-free city flight, four-floor stealth, ME crash and rooftop continuation, at both viewports.
- The screenshot atlas also pans cameras for visual inspection. Camera-pan audit images are not represented as movement tests.
- The unchanged recording and chart have existing timing caveats. No new musical-accuracy certification is implied by a route overhaul.

## Editable sources

- `assets/story/world-routes.json`: generated from the hand-authored layouts in `tools/author-world-routes.py`.
- `src/world-routes.js`: compiles explicit rooms, connections, solid architecture and mechanisms.
- `src/world-methods.js`: movement, door transitions, ladders and world rendering.
- `src/bespoke-routes.js`: story-preserving early route changes.
- `tools/embed-world.cjs`: updates the inline standalone runtime from these sources.
- `tests/world-controller.cjs`: ordinary-input navigation controller shared by headless/browser checks.
- `downloads/Route-Review.html`: compact, offline screenshot review.
