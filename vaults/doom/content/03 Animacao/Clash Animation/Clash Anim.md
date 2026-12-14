# Clash Anim

Back to Home

Studio place **Clash Anim** (placeId 124170825464817). Goal: a two-player R6 sword clash timed to Vanta's Rell Seas clash recording, made in Eclipse Animator and using Vanta's `c.vfx.rbxm`.

## What's in the place (2026-10-24)
| Path | What |
|---|---|
| `Workspace.ClashRigs.RigA` / `RigB` | Plain R6 dummies (A green = winner, B red = loser). The `Hilt` sits on a `Handle` Motor6D (Right Arm → Hilt, C0 = grip) and the `Blade` is welded to the Hilt, so clips can key the wrist |
| `RigA.AnimSaves.Clash_A`, `RigB.AnimSaves.Clash_B` | KeyframeSequences, 2.5 s / 2.7 s at 60 fps, priority Action4, not looped, with Hilt poses under Right Arm |
| `ServerStorage.ClashAnim` | `Builder` module (pose library + timeline → KeyframeSequence) and master copies of both clips |
| `ReplicatedStorage.ClashVFX` | Vanta's VFX rebuilt from the rbxm: `!!.CLASH` (impact) and `!!.endemit` (smoke/shockwave/dirt), with EmitCount/EmitDelay/EmitDuration attributes |
| `ServerScriptService.ClashPreview` | Playtest preview: plays both clips together and fires the VFX on RigA's markers, looping every ~10 s |

## Timeline (Dokkodo version, 2026-10-24)
Vanta asked for the clash to be replaced 1:1 with the one in Dokkodo's final duel: https://www.youtube.com/watch?v=v70JsoqVMNo at 12:18.3–12:20.4 (clip 0.0 s = 12:18.3). There is no run-up; it starts instantly.

| Clip s | Beat | Marker |
|---|---|---|
| 0.00–0.42 | B takes one step in and lifts the blade overhead. A raises a high flat guard: blade horizontal over the head, both hands up | |
| 0.50 | B chops onto A's guard. Blades meet at head height (about 4.3 studs), crossing near the middle of both blades | **Clash** |
| 0.62–1.53 | High upright bind. A sinks and recovers, B presses and eases, with the blades in contact (0.14–0.18 studs) the whole time | **Pulse** at 0.75, 0.92, 1.12, 1.29, 1.45 |
| 1.58 | A heaves upward (big flash) | **Clash** |
| 1.67 | The break: A sweeps flat and across, B is thrown with his blade flung back | **Win** (CLASH + endemit) |
| 1.80–2.70 | B skids about 6 studs back on his feet, gets up and returns to guard. A follows through and settles. Clash_A ends at 2.5, Clash_B at 2.7 | |

Blade contact was solved numerically in Studio: closest distance between the two blade segments, searched over B's arm raise, wrist angle and reach.

**Side-on hit (Vanta: "not one on top of another, one hitting the side of the other"):** A holds the blade upright at his right front (arm raise 80, wrist neutral). B cuts in flat from his right (windup yaw −70 → cut yaw 40, arm 165, wrist −150), so his edge strikes the side of A's blade at 88–90°. Contact is about a third of the way up A's blade at head height (4.1–4.7 studs), on the middle-to-tip of B's edge. The pose search uses forward kinematics over the real joint C0/C1s, so no clones are needed.

**Smoothing:** `toKS` runs a cubic Hermite spline through every pose value and bakes a key every 1/30 s (Clash_A 90 keys, Clash_B 97 keys).
- A `const` key holds; a key with a marker arrives fast and stops dead, so the hits stay sharp.
- The head and off arm trail by one frame for overlap.
- The lead foot is interpolated (`fr`) instead of snapping.
- Across the bind the baked frames keep the blades 0.01–0.14 apart (0.13 on average), with a two-frame 0.85 bounce right after impact.

## World pop-up UI
- **Images:** the pixel frames are uploaded as images (Count_3 116611087453047, Count_2 101018009517842, Count_1 129535828014454, Go 93585746043733, Clash 104096291282639, Winner 117960119034003, Loser 106347798413172). Transparent PNGs are in `UI/PNG/`.
- **World billboards, not a ScreenGui (Vanta's call):** `ReplicatedStorage.ClashUIEvent` (RemoteEvent) sends `(state, worldPosition)`. `StarterPlayerScripts.ClashUIClient` (`Source/ClashUI.luau`) builds an always-on-top BillboardGui at that spot. It pops in with a Back-ease overshoot to 1.25×, settles, then drifts up and fades.
- **Placement:**
  - 3/2/1 sit 5 studs to RigA's right of the middle, 4.5 up.
  - GO! sits above the middle.
  - CLASH! sits 1.5 above the blade contact, on both Clash markers.
  - WINNER sits over RigA's head; LOSER sits over RigB's head 0.3 s later, where he skids to.
- **Preview:** `ClashPreview` runs 3, 2, 1 at 0.6 s steps, then GO!, then the clash. In Studio it plays the local KeyframeSequences from `ServerStorage.ClashAnim`; live servers use the published IDs.
- **Real game:** `FireClient` WINNER and LOSER to the right players instead of `FireAllClients`.

## How it was built
- **VFX:** `rojo build` turns the rbxm into rbxmx, `Source/to_luau.py` turns that into Luau data, and a localhost relay plus a ModuleScript loads it into Studio. All 72 instances were set with no property failures.
- **Poses:** authored in torso space by `Source/ClashAnim.luau`. `legAngle(drop, lean)` solves the R6 legs so the feet stay on the ground in every crouch.
- **Rig gotcha:** `CreateHumanoidModelFromDescription` R6 puts the model pivot 1.5 studs above the HumanoidRootPart. Seat rigs by the HumanoidRootPart, not by `PivotTo` on the model.

## Published (2026-10-24)
- **Clash_A:** `rbxassetid://87603186453857`, exported through Eclipse (its export bakes keys per frame: 57 → 478).
- **Clash_B:** `rbxassetid://92703529721886`, via Studio's right-click → Save / Export → Save to Roblox, because Eclipse's export button wouldn't fire for it. The ending was republished with **Overwrite an existing asset** (filter by ID), so the ID didn't change.
- `ClashPreview` uses both IDs. In a playtest both play in sync, and RigB ends standing.

## Clash UI (pixel style, 2026-10-24)
- **Frames:** `UI/SVG/` holds 3, 2, 1, GO!, CLASH!, WINNER and LOSER, each a 480×270 transparent frame. The words are original 5×7 bitmap glyphs, made bold, with a dark outline, a 1-pixel drop shadow, a gradient running down the rows and a white highlight on the top-left pixel. The 3/2/1 are smoother, at Vanta's request ("less pixel"): Arial Black numerals rasterised on a fine 4 px grid, with the same outline, shadow and fire gradient. The starbursts behind GO! and CLASH! were removed at his request.
- **Colours:** the countdown uses a fire ramp, GO! and WINNER are green, CLASH! is white-hot yellow and LOSER is red.
- **Editing:** every pixel run is a `<rect>` in layer groups (Burst, Shadow, Outline, Fill), so the SVGs import into Figma as editable vectors. Previews are in `UI/Preview/`, and `UI/Source/pixel_ui.py` regenerates everything.
- **Timing (from Vanta's marks on the clip):** 3 at about 0:05 and 2 at about 0:06, shown to the right of the fire ring. Then 1, GO!, CLASH! across the blade lock, and WINNER or LOSER at the finish.
- **Figma file:** "Clash UI - Countdown" (https://www.figma.com/design/PSdnmpWD1f85u3rhAXJxRu). It holds the transparent 3600×270 frame "Clash UI", with one group per state (Count_3 to Loser). It was brought in by pasting `UI/SVG/All_States.svg` as SVG code from the clipboard, because the Figma MCP Starter-plan tool limit was hit.

## Eclipse gotchas found
- **Toolbar icons:** window = dock/float toggle, disk = Save Project, arrow = Export, door = Close. The arrow export is unreliable and its dialog can show up late.
- **Open animations move the rig:** while an animation is open, Eclipse poses the rig by writing every Motor6D C0, and the offsets stay after a playtest. Close the animation (or reset C0s from a clean rig) before previewing with clones.

## Not done
- **Screen-space effects** from the reference aren't included, because they weren't in the VFX file: the fire ring, darkened screen, CLASH/WINNER text, the ink impact frame and camera zoom.
- **Not in-engine tested yet:** the VFX scale/placement at the blade contact point, and how the clip looks to a player watching.
