---
name: dimensions-machine-stage
description: "Slot machine entrances per machine (Mk I Assembly, Mk II triple crates, Mk III red lightning) + spin climax (2026-10-27): UI/MachineStage + VFX/MachineVFX, freeze-frame capture recipe, layout gotchas"
metadata:
  node_type: memory
  type: project
  originSessionId: b9b2d9b2-088c-43c0-9450-b7c9ad5151b6
  modified: 2026-11-01T05:36:19.459Z
---

Built 2026-10-27. The user: the 6 s fall was "long, boring", plus "the spinning needs juice too, the reels, more climax and vfx".

**Picked (same day):** one entrance per machine, set in GachaData `Presentation.Entrance` (+ `EntrancePalette`):
- Mk I and Melee: Assembly.
- Mk II: Crate. This is the user's idea of three crates. The left and right burst open on gold "?" decoys, and the middle one holds the machine.
- Mk III: Lightning, palette "Red". The user asked for it to be "more satisfying".
- `MachineStage.StyleFor(machineId)` resolves the style; the Studio `DevMachineEntrance` attribute overrides it.
- switchMachine plays the new machine's entrance.
- Still to do: remove the DevEntranceChips once the user has seen them.
- Volume: set per entrance in `ENTRANCE_VOLUME` (Assembly 0.5, Crate 0.6). It scales every playSound plus a copy of the ImpactSound during that entrance. Lightning and the spin stay at 1. Tune it there, not in SOUNDS, because the sounds are shared.
  - The user called the crates "ear rape" at 0.7. The cause was WoodCrash, the loudest sustained sound with a long tail, and it was pitched up shrill.
  - The fix: WoodCrash is now quieter and cut short (`cutTail`), with softer thuds.
  - The user still found the breaking noise harsh. WoodCrash now also goes through `soften`, an EqualizerSoundEffect with High -18 dB and Mid -7 dB. It plays at about half the volume (0.4 big, 0.2 small), isn't pitched up, and cuts out at 0.35 s / 0.22 s.
  - For harsh SFX, muffle the highs with an EQ before cutting volume again. PlaybackLoudness doesn't show harshness.
  - Assembly was called "loud as fuck and ear rape". The cause was one Clank per chunk: a group's chunks land at the same instant, so they stacked.
  - The fix: `clankDue` allows one clank per group, plus at most `TRIM_CLANKS`=4 trim clanks spaced at least 0.1 s apart.
  - Every clank goes through `soften(s, -12, -4)` and `cutTail`. Trim pitch is 1.04. The slam goes through `soften(-10, -3)`.
  - Measured: Assembly 258/34, Crate 220/38.
- The crates' "?"s keep spinning at `MARK_SPIN` (0.9 turns/s). They spin in opposite directions via `crate.Side`.
  - Measured mix, peak / mean: Assembly 477/97, Crate 223/56, Lightning 697/115.
- **Measuring loudness:** `Sound.PlaybackLoudness` ignores Volume and reads 0 in Edit mode. In Play, measure each sound at Volume 0.03 so it stays silent for the user. Effective level = PlaybackLoudness × Volume; sum it over the stage's MachineStageSounds folder every frame.

**Files:**
- `StarterPlayerScripts/UI/MachineStage.luau` holds all the staging: the entrances, the spin reel plan, the ladder frame and the hit.
- `ReplicatedStorage/VFX/MachineVFX.luau` holds the templates. They include `Strike:/Crackle:/Shock:` + Blue/Red, plus Poof and CrateBurst.
- MachineController finds the stage through `stageModule()` on every use, so it can be hot-swapped in Play. The ctx carries:
  - RigidMove and SetCam;
  - CamScale (divide studs by it);
  - Shake, Punch, Flash, Window and Skipped.

**Design rules kept:**
- The ladder only climbs to the real rarity.
- Every entrance ends with all parts exactly at `resting * rel`.
- Chunks are measured once in `Entrance`, so the error path can restore them.
- Lightning's ColorCorrection "MachineStormGrade" is destroyed on finish, on skip and on error.

**Freeze-frame capture recipe (works well):**
1. Set `DevStageSpeed` to 0.001.
2. Click REPLAY (`MachineOverlay.Root.DevEntranceChips.EntranceREPLAY`) or a `Switch1Hit`.
3. Advance the stage: set 0.25, `task.wait(dt/0.25)`, set 0.001.
4. Run screen_capture.

Notes:
- screen_capture times out while the stage is moving.
- A replay is ignored while a frozen one is still running. Run it at speed 1 for 3 s first.
- Hot-swap the module in Play like this: the server does an HttpGet from 127.0.0.1:8765, then fills ReplicatedStorage.HotStageSource. The client builds a new ModuleScript in PlayerScripts.UI.

**Gotchas found:**
- Textures keep drawing on a part with Transparency 1, so use `fadePart`.
- The cabinets' glass hides particles behind it.
- Pin the aim with `aimPin` while parts fly.
- Big crate walls (16 studs) falling flat swept the whole screen at the entrance's camera distance. They now smash into plank debris (`smashSides`).
- The side crates sink away before the big burst so nothing crosses them.
- Side lids fly outward so the "?" stays clear.
- The "?" needs a dark offset shadow copy to read against bloom.
- On the Roll screen's black Neon floor, any filled disc reads as a plate (the scorch was removed). Thin glowing cracks read well.
- Red bolts need a pink-red core (255,150,128) plus a stronger halo (Glow 0.62). A white-hot core reads pink.
- Keep the Highlight glare soft (`GLARE_FILL` 0.5); players found the machines blinding.
- Starting Play too soon after stopping it gets the player kicked by the save lock. After that, a Server execute_luau shows 0 players. Wait out 150 s or more.

**Roll-screen glow and Mk I camera (user's picks, 2026-11-01; "i can barely even screen the words scrap machine"):**
- `applyCinematicLighting` makes `Look_RollBloom` (`ROLL_BLOOM`, 13 / 0.8 / 2.4) and sets `HeldOff` on `Look_Bloom`; `FPS/GraphicsQuality` reads `HeldOff` and stays the only writer of those switches. Don't overwrite and restore Look_Bloom's numbers: FPS/DayNight tweens them while the screen can be open. It's rebuilt from the constant on every open and every machine switch, so a live test value must be set again after a switch.
- **Glow without losing readability = raise the Threshold, not lower the Size.** 8 / 0.4 / 1.6 was sharp but flat ("some lighting/bloom is required... just dont make the text/symbols... not readable"). At threshold 2.4 only the hottest neon blooms, so intensity can stay at 0.8. Past size 13, Mk III's red letters go soft.
- Rejected: dimming only the sign's tubes (fine on Mk II at 0.75, a solid red blob on Mk III); an additive halo particle behind the letters (washes them out, draws over them); extra PointLights on the sign and reels (barely visible).
- Mk I `CameraScale` 2. On every machine the camera moves in on a spin to `CAM_SPIN_SCALE` (0.85) of its own distance: the user loved it on Mk I ("very satisfying and immersive") and asked for it everywhere. They remembered Mk I as 2.0 to 1.5, but what they liked is 2.0 to 1.7, so 0.85 was kept. `camSpinIn` eases per frame in updateCameraFrame; set on the click in requestSpin, cleared at the reveal or a failed spin.

**Testing spins for free:** set `DevMachinePreview` = "AK47,new" on the local player; nothing goes to the server. Read it back first and clear it afterwards, since with it unset SPIN is a real paid pull. The hit and the reward card land together, so a frozen frame can miss the hit: at `DevStageSpeed` 0.25, freeze about 10 s after clicking. An injected LocalScript can pre-empt the camera to preview a framing (CFrame property-changed + RenderStepped).

**After any freeze test, clean up (2026-11-01, the user caught this: "what the fuck are these"):** effects take `stageSpeed()` when they play and keep it. `Hit:<rarity>:Big` fires 0.8 s after the hit, so at `DevStageSpeed` 0.001 it plays at 0.001 and hangs for minutes, and the Hit and Pillar stick the same way. Clearing the attribute doesn't rescue them. Scan Workspace for ParticleEmitters with TimeScale under 0.5 and destroy their roots (`Hit:*`, `Pillar:*`, ...) before handing Studio back. Mk II, Mk III and Melee stand about 15 studs apart in AuxScene, so one machine's leftovers show up in the next one's Roll screen, off to the side.

Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_reel_symbols|dimensions-reel-symbols]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_live_play_hotswap|dimensions-live-play-hotswap]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/reference_vfx_skill|reference-vfx-skill]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/feedback_vary_vfx|feedback-vary-vfx]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_machine_parking|dimensions-machine-parking]].

**2026-11-14 Roll look restored (saved v3319), after a long wrong trail.** The user's reference = an older video (Mk I CameraScale 1.5, HUD badge over SCRAP). What actually fixed it:
- **Zoom:** GachaData Mk I `CameraScale` 2 -> 1.5 (it was raised 11-01 "so the HUD stops covering SCRAP"; backup `ServerStorage.IntroBackups.GachaData_before_camscale_2026-11-14`). MACHINE_FOV fixed at 70 (62 was "angle changed").
- **The game's look layer off for the Roll only** (MachineController ROLL_HELD_EFFECTS): Look_ColorCorrection, Look_SunRays, Blur, camera weather CCs disabled and Look_Atmosphere unparented while open, all restored on close. User: "yes this is what it looked like".
- **Front lights:** the old key light sat INSIDE lower_shell, lighting nothing visible. Now 3 SpotLights on invisible parts in front of the cabinet's bbox centre (FRONT_LIGHTS: two sides angled across, one soft wide top), kept off the cabinet so MachineArmory's `tame` range cap ignores them. User: "less in the middle, more the side and top".
- Key 1.1 / fill 0.7 (pre-10-16), cabinet lamps = their OriginalBrightness, ScrapMachine room OnBrightness x1.5.
- REJECTED: a warm saturated ColorCorrection + exposure 0.3 ("too shiny, can't see the blue gun"); repainting the cabinet orange plastic. NOT causes (measured live): DayCycle/midday values, distance char->room, Camera.Focus, texture loading, GlobalShadows, EnvironmentSpecularScale, RenderFidelity.
- Armory rooms studified (MCS_ variants in MaterialService.ArmoryStudify; backup `ServerStorage.__StudifyBackup.Armories`; tools `Dimensions_handoff/armory_studify/`, restore mode in the converter).
- Lesson: when the user says "it looked fine a week ago", ask for or find the reference date and diff the config (GachaData etc.) before tuning lights.
