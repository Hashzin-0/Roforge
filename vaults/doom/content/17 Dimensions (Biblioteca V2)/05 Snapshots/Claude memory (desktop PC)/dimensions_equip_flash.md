---
name: dimensions-equip-flash
description: "The first-person 'something instantly flashes' bugs (fixed 2026-10-30): View_Toggle showed the view model a frame early (empty arms in the old grip) and Weapon_Handler.Swap's client C0 tween dropped the old gun for one frame; how they were measured (ffmpeg 60fps + per-frame loggers)"
metadata:
  node_type: memory
  type: project
  originSessionId: 97596c4a-1874-4245-ba72-a806fc989b6f
  modified: 2026-10-31T01:15:04.481Z
---

The user, 2026-10-30: "before there was a bug with like a previous animation, like something instantly flashes ... it happens with regular guns too ... it happens when you first equip a gun." Two separate one-frame glitches were found, both now fixed and verified (not yet seen by the user).

**1. First equip, empty arms in the previous weapon's grip (View_Toggle):**
- `StarterPlayer.StarterCharacterScripts.View_Model.View_Toggle` is PLACE-ONLY, not on disk. It showed the view model the first frame a Tool was held.
- The animators' Transform writes only land after PreSimulation, and VMH solves the arms at PostSimulation. So that first frame drew the arms at the previous weapon's rest grip, with the old gun already hidden. Video: an arm at rest with no gun for one frame, then gone, then the pull-out.
- Fix: coming from hidden, the view model is shown only after it has been wanted for `SHOW_AFTER_FRAMES` (3) frames in a row. It reshows at once if it was on screen within `RESHOW_WITHIN` (0.2 s), so swaps never blink.
- The original is backed up at `ServerStorage.__ScriptBackups.View_Toggle_original_2026-10-30`. The patch helper is `Dimensions_handoff/flash_fix/patch_view_toggle.luau`.
- **The user must save the place to keep this one.**

**2. Every gun swap, the old gun drops to the bottom of the screen for one frame (Weapon_Handler):**
- `Weapon_Handler.Swap` fired `Tween_Remote` / `Instant_Remote` to the OWNER, and `StarterCharacterScripts.Tween.Tween` (place-only) ran it as a Base → Holster C0 TweenService tween with Back/Out easing.
- TweenService steps after the animators' render-step write and before their PreSimulation correction, and that frame is drawn.
- Measured: C0.Y went 1.59 → 0.42 in one frame (Back/Out's first step is its biggest), and the gun was drawn at y −2.09 instead of −0.92.
- Fix: Swap sends nothing (the animators already draw the put-away from Base). The equip's Holster→Base raise was removed too, since Connect_Model already joins at Base.
- This is a synced file (`ReplicatedStorage/Weapons/Modules/Server/Weapon_Handler.luau`). The server's own C0 was never touched by these remotes.

**Verified:**
- Empty-arms frames: 2 before, 0 after, over 1,009 frames of first equips and swaps (gun and FIRE-AXE).
- During a swap C0 stays at Base and the gun lowers monotonically.
- 60 fps video shows clean swaps. No errors in the client or server log.

**Method (reuse it):**
- `winget install Gyan.FFmpeg`, then record the Studio region with `gdigrab` at 60 fps (Studio on the left portrait monitor: offset −1080,790 size 1080x720).
- Extract unique frames with `mpdecimate`. Contact sheets: `drawtext` with fontfile=font.ttf (a local copy of arial; fontconfig has no default). Run these from bash: PowerShell mangles the filter quoting.
- Pair the video with an injected LocalScript logging, per RenderStepped/PreSimulation, the view-model joint C0, Transform and camera-space position. The gap between those writes is where these bugs live.
- Remote/tween C0 changes on view-model joints the animators correct will always show for one frame. Never drive the owner's view-model joints from server-sent tweens.

Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_fps_gotchas|dimensions-fps-gotchas]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_live_play_hotswap|dimensions-live-play-hotswap]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_knife_spins|dimensions-knife-spins]].
