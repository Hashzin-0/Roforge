---
name: dimensions-knife-spins
description: "Knife spin pull-outs (2026-10-30): KNIFE flip-twirl, BOWIE toss-tumble, MACHETE wheel in FPS/Melee_Animator DRAW_SPINS; only the Blade joint turns so the hand stays still; tuned with MeleeDrawPreview + SpinTune_* + screen-space path probes; all 3 verified in real draws"
metadata:
  node_type: memory
  type: project
  originSessionId: 97596c4a-1874-4245-ba72-a806fc989b6f
  modified: 2026-10-31T23:55:56.516Z
---

The user asked (2026-10-30, while away): "make 3-4 knifes have a spin pull out animation when you pull it out". The game has 3 knives (KNIFE, BOWIE: Style Stab; MACHETE: Slash, one-handed), all done. User verdict pending.

**How it works** (`StarterPlayerScripts/FPS/Melee_Animator.luau`, `DRAW_SPINS`):
- Like the guns' draw Tricks (Reload_Animator): the knife turns IN the hand about a pivot on its own length. Only the **Blade** Motor6D moves (P0 = Handle; every visible piece is welded to the Blade). Transform = C0⁻¹ · M · C0, where M is the turn about the pivot in the Handle's frame (axis converted from camera space through the live Handle CFrame), plus a toss offset along camera-up (4s(1−s) arc).
- **Why not spin the Handle joint:** the hand IK (IK_Handler.Solve_Ik) copies the Handle's full rotation, so the hand spun like a propeller. The grip also rests just below the screen bottom, so the blade swept off-screen. An old comment in the file records the second problem.
- **Arms are huge blocks:** lifting the hand into view put the fist mid-screen and hid a knife turning about its guard. Final design: the hand only flicks up a little (Present ~0.12–0.2), and the knife **pops up out of the fist (Toss)** and turns about its MIDDLE above it, then drops back into the grip.
- Ease = smooth(s) (zero angular speed at both ends), +6° past on landing with the guns' `impact` knock and hand jolt. Trail on while 0.08 < s < 0.9. Sounds: the guns' trick Whoosh (133215732722481) once per turn, and the Grab_Pistol catch (18919537910) at End, both 2D in SoundService.
- **Face** (degrees): rolls the blade about its own length during the turn, so a thin blade (MACHETE, 0.03 studs thick) shows its flat instead of its edge.
- Final values: KNIFE 2 turns, Toss 0.5, Pivot 0.45, End 0.8. BOWIE 1 turn tumbling on a tilted axis (0.55, 0.15, 1), Toss 0.62 (0.75 hit the top HUD), End 0.92. MACHETE 1 turn, Toss 0.1, hand pushed out (Present z −0.45) so its handle stays on screen, Face 90, End 0.92. Draw durations are about 1.0–1.16 s.

**Tools (Studio):**
- The L panel, [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_knife_tuner|dimensions-knife-tuner]], is the way to tune these now; the attributes below still work.
- `MeleeDrawPreview` (0..1, LocalPlayer) freezes the draw.
- `SpinTune_<Start|End|Turns|Pivot|Toss|Face|Axis|Present>` override the held knife's spin live.
- Set these from an injected LocalScript: MCP-thread SetAttribute doesn't fire handlers, and setting the same value twice fires nothing.
- A probe LocalScript stepping the preview and logging tip/butt/grip `WorldToViewportPoint` (normalized) laid out the paths before screenshots.

**Verified 2026-10-30:** in real draws (watcher LocalScript), each knife turns, plays its whooshes and the catch at End, and ends with the Blade Transform back to identity. No Melee errors in the log. The full-speed look still needs the user's eye.
**A fourth, the KARAMBIT (2026-10-31):** turns round its ring (`Around`) with a wind-up and flick, not the toss above; it also has its own idle and inspect ([[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_premium_weapons|dimensions-premium-weapons]]).
Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_fps_gotchas|dimensions-fps-gotchas]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_live_play_hotswap|dimensions-live-play-hotswap]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_weapon_skins|dimensions-weapon-skins]].

**2026-11-14 holds + run hand (saved v3306):** Melee_Animator `BLADE_HOLDS` = shipped Blade C0 per weapon (tuner layers on top). KARAMBIT reverse grip (CS/Valorant underhand): ring half in the fist's top face near its left side, blade down the front, hook forward; C0 (-0.526, 0.029, -0.612) Euler(126.2, -20.7, -8.5), solved in Handle space (fist = 0.75 cube at Handle origin). Live tweak loop: set the live view-model joint C0 in the Client, user looks, then write the file. TRAP: a re-equip during that Play reruns the OLD script and resets the hold. Run hand: the fist follows the forearm (`straightWrist` re-runs IK_Handler's solve) at `RUN_STRAIGHT` 0.75; a plain roll split the fist off the arm.
