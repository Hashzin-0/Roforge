---
name: dimensions-knife-tuner
description: "Studio-only live tuning panel for any melee weapon (L key, DevKnifeTuner): rows, A/B, reset, COPY block; needs tools/tune_server.cmd to save; additive override layer; no reference clip player, by decision"
metadata:
  node_type: memory
  type: project
  originSessionId: 97596c4a-1874-4245-ba72-a806fc989b6f
  modified: 2026-11-01T00:26:50.809Z
---

Built 2026-10-31 at the user's request, to tune knives by eye. They said it "stays useful for every knife after this one", so it's kept, not scaffolding. It's Studio-only, so it never reaches a live game.

**Files (all on disk):**
- `StarterPlayerScripts/DevKnifeTuner.client.luau`: the panel. Rows are one `SECTIONS` table; adding a dial means a row there, a line each in `seedValues` and the builder.
- `ServerScriptService/DevKnifeTuneServer.server.luau`: carries saves to the writer, moves the server's copy of a hold, sets `DevMelee`.
- `Dimensions_handoff/tools/tune_server.js` + `tune_server.cmd`: the file writer, port 8753, loopback. It refuses requests with an `Origin`, a foreign `Host`, or no `X-Knife-Tuner` header, because any web page can post to localhost; COPY also writes the clipboard.
- Values: `Dimensions_handoff/tuning/<NAME>.json`, `<NAME>.prev.json` (reset's backup), `last.txt` (COPY), `_panel.json` (pick, open sections). Outside the sync folder on purpose.

**How it stays additive:** `Melee_Animator` reads spins and moves through `drawSpin()` / `knifeMoves()`, which check a `tuned` table only `MeleeAnimator.Tuner` can fill, and that exists only in Studio. New optional table fields (`WindEnd`, `WindHold`, `Snap`, `FlickBack`, `Knock`, `CatchKick`, `Land`, `Rise`, `Over`; idle `BreathHand`, `FidgetRise`, `FidgetDamp`, `FidgetRate`, `FidgetLength`) default to the old constants when absent. The INSPECT section is just spin speed and turns, since the inspect became one spin. `Weapon_Data.Tune_Hold` swaps this session's `Offsets.Base`; client and server each call it, so a re-equip keeps the hold. Knife-in-fist is written to the view-model copy's Blade joint C0 (`bladeHome` keeps the original); the third-person Tool doesn't follow it.

**Why the units look as they do:** the user demanded fine steps: frames for holds and wind-up, hundredths for spin speed. A bar moves from where it is and never jumps to the mouse; one pixel is at most one step (`PxPerStep`), so long ranges just take more mouse travel. Shipped values off the grid (WIND-UP 7.87 f) stay exact until moved; the first step lands on the grid.

**Testing it (what worked, 2026-10-31):**
- Regression: an injected LocalScript steps `MeleeDrawPreview` / `InspectPreview` and reads the Handle and Blade joints' Transform in a `First + 1` render step. 281 frames from the OLD code before restarting Play, then compared with the new code: exact except frames 0-3 of the inspect, which are the `idleLeftover` fade and depend on when sampling starts. Send recordings out via an injected server Script and the writer, so they don't pass through tool output.
- A camera-relative knife (KNIFE, no ring) shows about 0.0003 between identical runs, so measure SHIPPED vs SHIPPED before calling a difference real.
- A joint the server sent comes back a hair rounded (4.8e-5), so `Tuner.Set` leaves C0 alone unless the hold really moved (`FuzzyEq`).
- MCP `user_mouse_input` x/y are in GUI `AbsolutePosition` space, not screen space (screen y is 58 more); `instance_path` also works. A step list with no prior position errors. `MeleeAnimator` from the MCP thread is a separate copy: read `Tuner` from an injected LocalScript.
- The title screen covers everything at DisplayOrder 1000, and its PLAY **ignores clicks until loading is Ready**. Wait a few seconds after the character exists, click `LocalPlayer.PlayerGui.LoadingScreen.Backdrop.Style.Armory.Stage.Play`, and confirm `PlayerGui.LoadingScreen` is gone before testing any UI. Clicked too early, it stays up until auto-play and silently eats every click: that looked like a first-click focus bug in the panel, and cost a patch that had to be reverted. To see what a click really hit, log `PlayerGui:GetGuiObjectsAtPosition(input.Position.X, input.Position.Y)[1]`.
- A real COPY overwrites the user's clipboard. To test it, hold the text in a background PowerShell (`Get-Clipboard`, sleep, `Set-Clipboard`), printing nothing.
- **Typing bug found by retesting:** selecting a TextBox's text on focus races with the click (2 typed over 1.25 made 12; an earlier test passed by luck of timing). `ClearTextOnFocus` plus a placeholder is what's reliable.
- A click sent to catch something mid-animation can land anywhere: to test a swing mid-spin, slow the spin through `Tuner.Set` from an injected LocalScript rather than guessing the timing.

**Traps:**
- The place's `DevMelee = FIRE-AXE` fills the melee slot in every fresh session, so the panel re-sends its saved pick on load. An Arsenal pick in the same session beats it (`devPicks` in InventoryService); the status line says so.
- Nothing is written until the file has been read, so a restart with the writer off can't overwrite values; session edits merge over the file when it comes up.

**The clip player was left out deliberately.** The user asked for a frame-steppable clip beside the panel; the clip is Valorant's Reaver karambit footage, and measuring it is the same copy declined in [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_premium_weapons|dimensions-premium-weapons]]. The panel scrubs our own knife instead. Don't add a reference player or read timing from that clip. A licensed animation pack is still the offer.

**Not tested:** Hold-section rows on a two-handed weapon by eye; BAT/AXE-class weapons were not played. They use the KNIFE row template, and their SHIPPED is no spin at all.
Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_knife_spins|dimensions-knife-spins]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_fps_gotchas|dimensions-fps-gotchas]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_edit_mode_verification|dimensions-edit-mode-verification]].
