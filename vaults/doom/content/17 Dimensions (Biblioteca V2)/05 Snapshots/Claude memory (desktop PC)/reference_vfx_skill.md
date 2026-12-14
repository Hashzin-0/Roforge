---
name: reference-vfx-skill
description: "The OLD VFX skill (roblox-vfx-animation), superseded 2026-11-02 by the VFX Assistant kit; its Dimensions lessons (bright floor, Capture.aim sign bug, in-code templates) still hold"
metadata:
  node_type: memory
  type: reference
  originSessionId: b9b2d9b2-088c-43c0-9450-b7c9ad5151b6
  modified: 2026-11-02T23:41:23.920Z
---

**Superseded 2026-11-02:** the user's pipeline is now the VFX Assistant kit, [[Dimensions/05 Snapshots/Claude memory (desktop PC)/reference_vfx_kit|reference-vfx-kit]] ("follow everything it does"). The lessons below about Dimensions itself still apply.

The user (2026-10-19): "use this vfx skill to polish up everything, this skill is rly important and you need to use it" - https://github.com/adnvli/vfxskill.
- Installed by copying (no installer) to `C:\Users\<you>\.claude\skills\roblox-vfx-animation`; the clone is in `Downloads\skill_src\vfxskill`.
- **Use it for EVERY effect or animation in Dimensions.** Read `references/tools.md`, `vfx-design.md` and `vfx-craft.md` first, plus motion / camera-world as needed.
- The loop: design (name the move, ~5-colour palette, dark layers, intensity curve) > build > capture frozen at 4-6 moments > fix > repeat.

**In Dimensions:**
- `ReplicatedStorage/VFX/Emit.luau` and `Capture.luau` are copies of the skill's templates.
- Effect templates are built IN CODE: `ReplicatedStorage/VFX/ScarletKingVFX.luau` uses `layer` / `stream` / `hitStack` / `smoke` / `bloodUp` helpers, `Get(name)` builds on first use, and they're played with `VFX.play`. They live in git and need no saved place.
- In Edit, `require` caches the first result, so test new template source with `loadstring(module.Source)()`.

**Capture.aim bug:** its `angleY` puts the camera BELOW the target. Pass a NEGATIVE angleY, e.g. `Capture.aim(part, 34, -24)`.

**Test stage:**
- The plates' walls block the edit camera. Build a temporary white floor at (4000, 300, 4000) and remove it afterwards.
- `StarterGui.ShowDevelopmentGui = false` hides the HUD in edit; set it back to true when done.

**Bright-floor lessons (verified):** the game's floor is overexposed white (bloom threshold 1.6), so additive (LightEmission 1) and white layers VANISH on it.
- Make flashes, implosions and rings cel (LightEmission 0) in the palette colour at Brightness 3-10.
- Put black backing / black twins at the flash's own moment.
- Use dark maroon smoke at LightInfluence ~0.25.
- A charge reads against a dark body behind it.

**Ring + puff lessons (2026-10-21, boss screams, verified on stage and live):**
- The built-in soft ring alone reads as a pink wash on the sky. A crisp ring = `rbxassetid://6900421398` (GunVFXConfig.Library.ArcRing, jagged thin) at Brightness ~10 over the soft ring, with a BLACK copy of the edge slightly bigger behind it. GunVFXConfig's "light ring" 8271495905 is even softer: useless.
- PUFF / core puffs out of a head read as a solid red ball, not a breath. For a scream, let rings + wind streaks + droplets carry the mass.
- Multi-template timelines: `Dimensions/__scream_stage.txt` builds a composite handle (`time` + `setTimeScale` over several VFX.play handles) so Capture can hold a whole sequence; the same trick works in a live Client playtest to freeze a moment from the real player camera.
- Live screen_capture lags 1-2 s behind an injected trigger, so freeze with Capture instead of trying to time a screenshot.
