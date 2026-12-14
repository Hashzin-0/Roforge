---
name: dimensions-dragon-rift
description: "Ender Dragon boss intro: breaks out of a ViewportStencil rift in the sky (FPS/DragonRift, Entrance \"Rift\") - small tear, 2 rams, suck-in, burst (2026-10-15 rework); hard-won ViewportFrame/stencil lessons; preview harness rules; the first Play test (2026-10-15) found a streaming bug, fixed but not re-tested"
metadata:
  node_type: memory
  type: project
  originSessionId: 97596c4a-1874-4245-ba72-a806fc989b6f
  modified: 2026-10-15T19:11:38.262Z
---

User (2026-10-14): "im ready for the ender dragon tearing out of a rift in the sky". Built on the Warden intro system ([[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_boss_cutscene|dimensions-boss-cutscene]]) and the shared StencilHoles helper ([[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_stencil_holes|dimensions-stencil-holes]]).

**Break-out rework (2026-10-14/15).** The user asked to "make the stencil rift small to big like the dragon is trying to break out, cinematic", using skills and subagents. An art-director subagent (roblox-animation-vfx + create-game-vfx) set the beats; a code-review subagent found 9 issues, all fixed. The timeline lives in `BossIntroConfig.Rift`:
- 0.4: split to 0.14.
- 0.95: muffled growl.
- Ram 1 at 1.6 snaps the tear to 0.30, settling 0.28, sag 0.25. Ram 2 at 2.75 snaps to 0.56 / 0.52 / 0.48.
  - Each ram's head is pressed 0.5 studs behind the plane for Hold 0.22, and the tear lurches to its Side.
- 3.45: charge.
- 4.08 SuckIn: no shake, light dipped, riser cut, a glass tink, the reverse swell 9120747429 from 1.6.
- 4.4: burst to 1.06 → 1.
- 4.95: the wings snap open, with a dust ring.
- Sky chunks (blue studded cubes, each with one purple face) fall at 40 studs/s².
- The cutscene shots cut on the beats. They're hand-timed to the rams, so move them together.
- `KickAt`/`FlashAt` drive the cutscene; FOV punches in on the rams and out on the burst. The cutscene shake is scaled by fov/60.

**Hard-won ViewportFrame / stencil facts**
- The crack mesh's cavity walls hide anything more than ~7 studs down from any normal camera angle. The old "deep tunnel with islands" never showed.
  - What does show: a Neon glow wall at `Rift.Glow` (6) × 0.5–1, moved closer while the tear is small, with the head silhouetted in front of it.
- Neon renders black in a ViewportFrame. The walls are SmoothPlastic violet.
- Front lighting washed the near-black dragon pale lavender. The light must shine OUT of the tunnel (LightFrom = out) to backlight it into a silhouette; ambient is (190,165,220).
- A high SurfaceGui Brightness also washes darks out. Keep it ~1.2 and blow it out only on the burst.
- A part's LocalTransparencyModifier does NOT hide its Textures/Decals. The dragon's whole look is Textures, so DragonRift hides `handle.Skins` too.
  - MobSpawnFX's `setVisible` hides parts only: probably the same bug for Hidden spawn styles. Unverified.
- `StencilHoles.SetScale` grows the mesh with the window, keeping the jagged edge. `SetOpen` crops a rectangle.
- `SetFrame` (lurch) restores the world CFrames of the parts in the model; `SetBrightness`.
- Emit world FX at least 2 studs in front of the plane. Rim (Cylinder-surface, Outward) emitters fling bits across the sky, not at the camera.

**Robustness (from the code review)**
- `once()` skips beats more than 0.25 s stale, for late joiners and hitches.
- Motes are a function of t.
- If the dragon dies or vanishes, the rift aborts, heals over, and runs `Finish` once (`handle.Finished`).
- The floor comes from `StencilHoles.FloorBelow`.
- The step is pcall-guarded, and an error calls Stop.
- Crack stages are derived from the number of rams (`CrackSplit`).
- The cutscene's fallback Crack frame = at − flat·Exit, and it follows `DragonRift.For`.

**Preview harness rules**
- Sandbox-load with fake `os.clock`, a fake LocalPlayer (`CinematicCamera = true` so the world shake leaves the camera alone), fake RunService `IsClient`, and the real Workspace (a proxy breaks `.Parent`).
- Bake `MobPoses.Evaluate("Dragon", input, out)` first, then `DragonRift.Pose`. Without it the clone is a stiff bind pose: the user saw that and asked "why are u using this stiff ass dragon".
- Show hidden parts via Transparency, skins included.
- Set every preview instance's `Archivable = false`. A Studio restart once saved `__RiftPreviewDragon`, a stale `CombatGunVFX/DragonRift` folder, `ViewportStencils` and a StarterGui SurfaceGui into the place. Deleted on 2026-10-15; the user needs to save.

**Server:** BossIntroService `moveIntoRift` anchors the dragon at the exit with `EmergeFrom`/`Emerging` until FlyAt and the hold ends. DragonFlight idles while `Emerging`.

**Test:** in Play, from the server command bar: `game.ServerScriptService:SetAttribute("DevBossIntro", "Ender Dragon")`. It appears naturally at wave 10.

**Status:** Edit-previewed at every beat, plus the normal-end and death-abort paths with no errors. It was play-tested once since (below); still check the hide, the sounds and the DragonFlight hand-off after the streaming fix.

**First Play test (2026-10-15): stiff and visible dragon. Root cause: streaming.**
- What happened: Workspace.StreamingEnabled is on, and mob models were ModelStreamingMode Default, so the ~500-piece dragon arrived over several packets. MobAnimator only takes the Motor6Ds present when it attaches, so the late ones were never animated (bind pose). DragonRift only hid the parts present at Begin, so the late ones showed in the sky.
- Fixes:
  - MobFactory.Create sets `ModelStreamingMode = Atomic` before parenting, for ALL mobs.
  - MobAnimator adds late Motor6Ds via DescendantAdded and now warns when MobSpawnFX.Pose errors (it used to swallow them and silently un-hide the body).
  - DragonRift `handle.Arrivals` hides and mirrors late parts and skins.
- Lesson: any client code that grabs a big model's parts/joints at "added" time must handle streaming (Atomic, or listen for DescendantAdded).
- DescendantAdded is DEFERRED (SignalBehavior): check its effect a frame later, not right after parenting.
- The user's "resynced everything" kept STUDIO's copies, wiping my latest disk edits to MobAnimator/DragonRift (re-applied). After a resync, grep for the newest markers before trusting the files.
