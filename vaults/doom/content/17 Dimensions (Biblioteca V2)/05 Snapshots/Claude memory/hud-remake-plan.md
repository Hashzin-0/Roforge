---
name: hud-remake-plan
description: Checklist of everything the developer asked for in the 1:1 retro HUD remake; read before implementing any of it in Roblox
metadata:
  node_type: memory
  type: project
  originSessionId: 6f86ea1b-75c1-443a-802b-90d5f4776364
  modified: 2026-11-04T18:51:57.102Z
---

The HUD is being remade 1:1 after a reference game (decided 2026-10-21). Mockup canvas:
https://claude.ai/artifact/TaSKqxRoHSzwmaE2SYHYCo. Measured spec: `ui/hud-remake/REFERENCE_SPEC.md` (Arcade font: in
Roblox TextSize = 1.75 × measured advance). Element mapping: `ui/hud-remake/DIMENSIONS_HUD_INVENTORY.md`.

Build status:
- 2026-10-22: **phase 2, the left grid, is DONE in-game** (`UI/RetroHUD`, art in `ReplicatedStorage/UI/RetroHudArt`).
- Next: phase 3, the top (location plate + banner, Daily by Roblox's buttons, Invite + Settings round buttons; ROLL has
  no slot since the Scrap Machine offer was removed, so ask before hiding it). Then the bottom strips,
  Start/Continue + hints + hotbar, the wave HUD and phones.

When implementing in Roblox, do not forget:
- **Ray beams behind the x2 Cash offer** (developer, 2026-10-22): a slowly rotating sunburst behind the rainbow tile
  (use a ui-resources.com Sunbursts texture as a rotating ImageLabel). Offers stay hidden until sales go live.
- **Notification badge = pixel-stepped circle**, not a smooth one: 11×11 art grid (5 px per art px at reference
  scale), black stepped outline, flat #FF4C4C, white Arcade digit with a black stroke and no shadow. Same art for small
  badges (Daily "1").
- **MOB ROSTER stays exactly as it was** (developer, 2026-10-22: "keep the old mob roster how it was, i liked it, i
  said only change the exterior UI"). The remake is the HUD around the run only; the roster keeps its own look, header
  and place at the top centre during a run (RetroTop steps aside then). The mock's wave plate + run banner are dropped.
  The kill moment WAS wanted on the old roster (developer, same day): the head spins and a red "-1" pops, in the
  roster's own font - added as MobRoster:_killMoment, nothing else about it changed.
- The Downed stack (UI/DownedHUD) was remade in the retro look on request (2026-10-22).
- **No bottom-centre counter box** (the reference's "0 / 5" box is removed; developer, 2026-10-22). The mid-wave
  challenge is a strip at the **top right** under the round buttons ("Challenge" orange label, skull, "Headshots",
  "2 / 5"). The top banner shows timers in the "X Starts In: 2m 33s" pattern (power-up ends, next wave in).
- **Removed for now:** the "Scrap Machine! ONLY 500" offer (developer).
- **ROLL takes the top-centre plate** (2026-10-22): the reference's "Center" spot. Picked design: offer layout (icon
  through the plate, "Roll!" over it, lime "$500" on the bottom edge), PINK plate #FF8FE0→#E0168C, a drawn pixel
  capsule-toy machine icon (`ui/hud-remake/tools/pixelicons.js` → `icons-drawn/capsule_machine.png`), a breathing pink
  glow behind it plus gold/pink square sparks rising off it. During a wave the plate becomes the gold "Wave N" plate.
  The developer dislikes repeated colours and repeated effects (no rainbow, no rays: those are x2 Cash's), and disliked
  the retrofied chest icon. Icons too (2026-10-23: "use different icons for the buffs, a lot of the icons are
  reused" - the map buffs had borrowed the pickups' coins/sword/heart/arrows): draw a new icon for a new thing
  (`pixelicons.js`) instead of borrowing one the game already shows somewhere else.
- Icons: the game's own icons run through `ui/hud-remake/tools/retrofy.ps1`, the 44 px grid set. Mob portraits:
  `ui/hud-remake/portraits/all/` (difference matte, `tools/diffmatte.ps1`).
- Defaults the developer did not change: health is a strip under cash at the bottom-left; on phones the strips move to
  the top-right; START / CONTINUE sit at the bottom centre.
- **No CanvasGroups in retro HUD pieces** (2026-10-22: they render at logical resolution and blurred the HUD on the
  developer's 175% laptop; HUDGroup became a Frame, menus use `HUDController.SetHidden`). Still CanvasGroups, to
  replace when their phase comes: HealthHUD's HealthCanvas, WaveGui WaveBar.Track, ChallengeHUD Card, PartyHUD rows.
- Keep every existing button name (`StoreButton`, `InventoryButton`, ...); other modules and Onboarding find them by name.
- **Roll screen remake: A picked and BUILT** (2026-10-22, `UI/RetroRoll`, drawn for MachineController). The developer
  asked what a repeat pull does: duplicates star the gun up (+6%/star, 5 max) and at max pay half the pull back - both
  mocked (boards RollScreenADupe/AMax) and built. Verified in a playtest with DevMachinePreview: idle, odds, new,
  duplicate, max, machine switch, leave. Not yet seen: a refused spin's message, gamepad, touch/phones. Option B
  (console) was not picked.
- Pack-a-Punch world prompt done (UI/RetroPrompt); offer the same for the gacha machine and defense prompts.
- **Maps screen remade** (2026-10-23, developer: "remake the ui for this map selection too"): `UI/RetroMaps` in the Roll
  screen's A layout (map plate + banner + wave bar, buffs list with NO box, maps column, play arrows round Load/Buy,
  Buy asks Confirm?). Built straight from the A grammar without mocks; verified in a playtest (step, column pick,
  Confirm? disarm, locked notice, Esc). Shared pieces moved to `UI/RetroParts`. Not yet seen: gamepad, phones.
- The developer wants the new HUD visible in Studio's Edit viewport, not just in play (2026-10-22: "get rid of all this
  ugly UI ... in edit mode"). After a look change, re-run `.ai/bake-retro-hud.luau` and remind them to save the place.
- **Store tile icon: options on the canvas, waiting for the pick** (2026-10-23). A = the reference's Shop basket rebuilt
  1:1 (`tools/depixel.ps1`), A+ / A++ = brighter (`tools/vibrance.ps1`; the developer found A duller than the reference,
  "if you have to make it more vibrant/brighter ... do so"), B-F = Noto renders. Ids: vault `Asset ids.md`. After the
  pick: `Art.Icons.Store` = it, a separate `Art.Icons.Cash` (the coins) for the cash strips (RetroStrips/RetroRoll/
  RetroMaps use Icons.Store today), a bigger wide-tile icon if it's a basket, bake, canvas, CLAUDE.md, vault Roadmap.
- DONE 2026-10-24: the Maps column's state glyphs (`RetroMaps` `GLYPHS`): Active A pin, Owned B check box, For sale B
  price tag, Locked A padlock (Noto, retrofied grid 24; candidates in `ui/hud-remake/icons-src-noto/maps-glyphs/`).
- DONE 2026-10-25: the tutorial (Onboarding) in the retro look with a spotlight on every click; the developer picked
  Set A (banner strip + blur and dim). Built and playtested; CLAUDE.md has the how. Options that were offered: Words A banner strip / B floating /
  C key-hint row; Background A blur 14 + dim 55% / B dim 55% / C dim 70%. Shared: old gold pixel arrow (9x9 cells,
  11 px), stepped 5/10/5 black-gold-black frame, pips, white Arcade titles, SKIP fixed top-right. Build notes: dim =
  ONE UIStroke (Thickness 4000) on a hole-sized Frame (four blocks seam at 150%); hole tracks the target every frame
  (Start Wave pulses); PAD 6; never dim during Fight/Pack-a-Punch walk; no Active layers (RunRecap/lever); add finders
  for SPIN/lever, weapon tile + EQUIP, Bestiary claim tiles (`ui/hud-remake/TUTORIAL_INVENTORY.md`).

- DONE 2026-11-04: the challenge strip (`UI/ChallengeHUD`), the timer banners under the roster (`UI/RetroTimers`), retro
  prompts on the gacha machines and defense nodes, and the last visible CanvasGroups (`UI/GroupFade`).
- DONE 2026-11-05: boss bars (A for bosses; B for mini bosses, which are the Warden and SCP-096, never the Verity Monster:
  the developer's call) and perk chips (A). Options page: https://claude.ai/artifact/78CSWE8EornGwYTFxE24hX. Builder:
  `.ai/hud-options/board.luau`.
- 2026-11-06: the developer turned the timer banners off (`UI/RetroTimers` not started: "Ends In" overlapped callouts,
  and "we dont need" "Next Wave In" either) and wanted the perk chips stacked vertically up the side (done; phones keep
  the row). Don't bring banner timers back without asking.

**Why:** the developer gives these details mid-conversation and expects them to survive until the build.
**How to apply:** tick through this list when building each HUD piece; add new requests here as they come. Related:
[[ui-redesign-feedback]], [[ui-resource-sites]].
