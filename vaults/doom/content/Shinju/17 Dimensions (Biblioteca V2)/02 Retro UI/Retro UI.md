# Retro UI

The HUD remade 1:1 after a reference game you picked, in its retro pixel look: chunky plates with black stepped
outlines and studs, the Arcade pixel font, and pixel-art icons made from studio-grade renders. Started 2026-10-21.

| The reference | Dimensions (2026-10-22) |
|---|---|
| ![[ui-reference-hud.png]] | ![[ui-built-lobby.jpg]] |

The grid's icons changed on 2026-10-23 (phoenix, clipboard, alien, scale, island):

![[ui-built-grid-icons.png|260]]

## What's built
- The left grid of studded tiles (Store, Arsenal, Rebirth, Quests, Mobs, Trade, Maps) with studio-grade icons, and the
  reference's own basket, brighter, on the Store tile (A++).
- The ROLL plate with its sparks, and the checkpoint banner.
- Round buttons: Daily, Invite, Settings.
- The cash, health and boost strips.
- Key hints, the hotbar and the ammo readout.
- The Start / Continue / Skip / Cancel plates.
- The Downed screen.
- The Roll screen (design A): odds, machine switches, wins, the blur and glow, orbiting ammo, duplicate stars and the
  max-star payback.
- The Pack-a-Punch world prompt.
- The Maps screen: map plates, buffs, Load / Buy.
- The new look in Studio's Edit viewport (baked into the templates).

## Being built now
- Nothing in progress. The next candidates are in [[Dimensions/03 Roadmap/Dimensions Roadmap|Roadmap]].

The Store tile since 2026-10-24:

![[ui-built-store-A3.png]]

## Still to do
A phone layout for the Roll and Maps screens, and the offers once sales go live. Details in [[Dimensions/03 Roadmap/Dimensions Roadmap|Roadmap]].

## How it's put together
- **Restyled in place.** The HUD's existing buttons keep their instances and names. The old look is hidden, not
  destroyed, and Retro modules started from `UI/Init` lay the new look over it. Other code (controllers, HUDButtonFX,
  Onboarding) still finds every button by name.
- **One plate for every colour.** A white 9-slice pixel plate, tinted by a UIGradient, with a tiled stud overlay.
  Lettering is Arcade with a black stroke and a drop.
- **The reference's own pixels.** Everything is authored at the reference screenshot's size (1438 px tall), scaled by
  the screen's height, and snapped to whole screen pixels so it stays crisp.
- **Full screens only draw.** RetroRoll and RetroMaps draw; their controllers (MachineController, ShopController) keep
  every state, timer and request, and hand them a context on each render.

## Where things are
| Thing | Where |
|---|---|
| The modules | `StarterPlayerScripts/UI/Retro*.luau`: RetroHUD, RetroTop, RetroStrips, RetroHints, RetroPrompt, RetroRoll, RetroMaps, RetroParts, RetroPixel |
| Art ids and palette | `ReplicatedStorage/UI/RetroHudArt.luau` |
| The measured spec | `ui/hud-remake/REFERENCE_SPEC.md` (copy: [[Reference HUD spec]]) |
| What our HUD has, and its contracts | `ui/hud-remake/DIMENSIONS_HUD_INVENTORY.md` (copy: [[HUD inventory]]) |
| The tools | `ui/hud-remake/tools/` ([[Art and icons]]) |
| Icon sources and outputs | `ui/hud-remake/icons*`, `portraits/`, `tex/`, `upload/` |
| The canvas | https://claude.ai/artifact/TaSKqxRoHSzwmaE2SYHYCo; its board sources are in `ui/hud-remake/canvas/` |
| The Edit-viewport bake | `.ai/bake-retro-hud.luau` |
| The reference screenshot | `ui/reference-hud.png` |

## Read next
1. [[Step by step]]: the whole story, phase by phase, and the method for the next screen.
2. [[Art and icons]]: every tool, where icons come from, how to upload.
3. [[Screens and modules]]: what each module draws and what it must keep working.
4. [[Scaling and crispness]]: sizes, scaling and the blur traps.
5. [[Canvas and options]]: how the canvas is kept, and the A/B/C rule.
6. [[Testing and captures]]: playtests, Edit-mode captures, what to check.
7. [[Asset ids]]: every uploaded image.
