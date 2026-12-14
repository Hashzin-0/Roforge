---
title: Learnings (scripting and animation)
date: 2026-10-13
tags: [learnings, roblox, animation, scripting]
---

# Learnings

Lessons from building this game. Read before animation or movement work.

## Animation

- Roblox moves the character at WalkSpeed whatever the legs do. With short R15 legs, any stride that does not match the speed causes foot sliding. Generate gaits so the stance foot is pinned: stride = 2 * sqrt(L^2 - h^2) * 0.93, cycle time = stride / speed.
- Build poses with two-bone leg IK (hip and foot targets) instead of raw joint angles. Feet then land exactly on the ground and the same code fits any leg length.
- Swing feet on a Hermite curve with a little retraction before contact (0.85). Add toe roll, and hip yaw and roll compensation, so it does not look robotic.
- For starts and pivots, use upper-body-only clips (Pose weight 0 on the legs) layered over the gait. The legs stay in sync and the upper body adds the motion.
- Priority: loops on Movement, one-shot transitions on Action, so a transition always beats its loop.
- Jump readability: anticipation crouch, stretch on takeoff, tuck at the apex, legs reach before landing, absorb with a deep knee bend. Running jumps use a split stride instead of a tuck.
- Only use a Fall pose for real drops. Pick the threshold from measured landing speeds (a normal jump lands at about -53 studs/s).
- Code-built KeyframeSequences (`AnimationClipProvider:RegisterAnimationClip`) only work in Studio. Keep copies in ServerStorage and publish them for the live game.
- **Check a capture's playback speed before timing it (2026-10-24).** A slowed YouTube video repeats each frame: in the 60 fps capture the picture changed only every 4th frame (= 0.25×), and the timing matched an earlier 1× capture. Ours was slowed with `./slowanim 4`. Per-frame difference (`energy.py` idea: mean abs diff of the crop) also shows frozen holds as runs of zeros.

## Blender to Roblox

- Build the Blender rig from the joint pivots measured in game; then a pose in Blender equals the Roblox pose exactly (Pose.CFrame = joint Transform = (Part0 * C0)^-1 * (Part1 * C1)).
- Blender IK cannot bend a perfectly straight leg (singular start). Give the knee a small resting bend in the pose.
- Bake every frame (60 fps for gaits and transitions, 30 for slow loops) with linear easing; Roblox then plays Blender's curves exactly.
- Send big data through files: Blender writes JSON, a script turns it into .rbxmx, the robloxstudio import tool loads it. Never paste animation data through tool calls.
- The user's MCP for Blender add-on (port 9876) needs the `uvx blender-mcp` server; the other Blender MCP does not talk to it.
- Real proportions: the character is 5 studs tall, so 1 stud is about 0.35 m. A heel-to-toe walk only fits 5-6 studs/s; 16 studs/s is a jog. The user keeps 16 for dodging, so Walk is a combat jog.

## User taste (2026-10-13)

- The user judges cadence in real-world time: legs and arms must move at human speed even when the game speed is fast. Roblox gravity (196) makes physically correct cadence about 3x human, which reads as frantic. Prefer slow legs with a little foot slide over fast legs.
- Ask before trading sliding against speed; the user picked speed 14 with slow legs and crouch 8 with slow legs.
- Client-side WalkSpeed changes (jump boost, heavy landing, crouch) must restore to the server's current speed (`BaseWalkSpeed` attribute set by StatsService), never to a cached value. Restoring a cached sprint speed after the server ended the sprint gave free sprinting with no stamina drain.
- Don't add input cooldowns to fix animation spam: the user feels them as lag. Skip or shorten the transition instead.
- In-stride landing clips (RunLand, WalkLand) start on a fixed gait phase: restart the matching loop at that same phase when the landing starts, or the legs jump when the clip fades out. Pick the landing from what the player does at touchdown (Shift may have been released in the air), not from how the jump started.
- Never Play() a looping track that is still fading out: it restarts from frame 0 and looks like a freeze. Keep ground loops running and AdjustWeight.

## Dodges

- A dash is a LinearVelocity (plane mode) with a velocity profile, plus an animation timed to the same profile. If the body still travels about as far after the lead foot plants as that foot is ahead in the clip, the foot does not skate.
- A landing foot must arrive moving with the ground: follow the ground-locked track plus an offset that fades with zero slope. Easing to a fixed spot skids on touchdown.
- Set the dash velocity one physics step ahead (t + 1/60), or the body lags the clip by a frame.
- The user wants big, readable poses: about 20-30% of body height for a dodge dip, and each arm doing its own job. Small offsets read as nothing on a blocky rig.
- Choose the dodge animation from the dash direction relative to the body's facing, and keep the facing locked during the dash.
- Test rays for foot height can hit nearby props (the spawn pad); check what the ray hit before calling it a bug.

## Lock-on

- Keep lock state in a shared ModuleScript that the client scripts require. Note: Studio's execute_luau runs in a different VM, so tests must check visible results (the marker, attributes), not the module table.
- Angles in the camera are not wrapped. Always turn toward the nearest equivalent angle ((want - cur + pi) % 2pi - pi), or the camera spins the long way round.
- Studio's CaptureService screenshots do not draw BillboardGuis; check 3D markers in play.
- Flick detection should be distance-based (sum of movement in one direction, re-armed by rest or turnaround), not speed-based: players flick at very different speeds.
- Attribute changed signals are deferred: setting a value and clearing it in the same frame delivers only the final value. Give test values a unique jitter instead.
- Add Studio-only attribute hooks (DebugLockOn, DebugLockSwitch, DebugDodge, DebugJump, DebugMoveDir) so every input path can be tested without a keyboard.

## Audio

- Sync sounds to animations by watching track time (crossing event times, handling loop wrap) and gating on `WeightTarget`, not `WeightCurrent`: fading-in tracks must count from their first frame, parked loops must not.
- AudioPlayer -> Wire -> AudioAnalyzer (PeakLevel each frame) measures any audio asset's onsets and loudness without listening; use it to set start offsets and gains.
- AudioAnalyzer:GetSpectrum() centroid tells the material apart without listening: hard boots on stone 0.04-0.07, gritty dirt/grass steps about 0.17. The user wants stone/concrete boots ("grass" was rejected).
- Build each sound moment from layers (boot + chance of chain tick + cloth) with small left/right pitch differences. The user's brief asks for exactly this.
- The shell can't download from the web, so outside audio (Pixabay) has to be uploaded by the user. Free Creator Store audio (the Pro Sound Effects "(SFX)" uploads) works right away.

## Physics

- On landing, the HumanoidRootPart sinks about 0.37 studs for about 0.05 s. Compensate visually by lifting the lower body, not by changing physics, and drop the lift back fast or the feet hover.
- R15 joints can be `AnimationConstraint` instead of `Motor6D`. Check `ClassName` before writing C0; for constraints, move `Attachment0`.
- A slide feels good when it follows the player's own sprint stop. Cap a landing skid at sprint speed so air bonuses do not stretch it.

## Scripting

- PlayerModule may be missing. Never block on `WaitForChild` for it; look it up without blocking and read WASD/arrows/gamepad yourself as a fallback.
- `humanoid.Jump = true` from test code is not reliable; use `humanoid:ChangeState(Enum.HumanoidStateType.Jumping)`.
- Test hooks: Studio-only humanoid attributes (`DebugMoveDir`, `DebugJump`) drive movement and jumps without keys.
- Jump anticipation needs gameplay support: disable the Jumping state, catch `JumpRequest`, play the crouch, then trigger the jump.
- Test harness: run tests in `task.spawn`, store results in a player attribute, and read it in a later call. Tool calls time out at 60 s.
- Timing is quantized to frames (about 16 ms). Do not tune below that.
- When replacing code by text, check the anchor appears exactly once before writing. Otherwise a failed edit can leave half a change.
- Rojo: a `Script` with `$path` to a file can import empty. Use an `init.server.lua` folder instead.
- Welding a cloned model: a `WeldConstraint` made before the model is parented can capture the wrong offset. Use `Weld` with an explicit `C0 = part0.CFrame:ToObjectSpace(part1.CFrame)`.
- Weapon scale: the blocky R15 hand is about 1 stud deep, so sword grips must be about 1.1 studs or the guard sinks into the fist.
- `upload_asset` (robloxstudio MCP) needs `ROBLOX_OPEN_CLOUD_API_KEY` (Assets read and write) in the server env, plus `userId` 11788463044 (or `ROBLOX_CREATOR_USER_ID`). It then returns an asset id, and `insert_asset` brings it in.
- A Blender FBX export with axis_up Y, axis_forward -Z and FBX_SCALE_UNITS imports 1 Blender unit = 1 stud, and each object becomes its own MeshPart.
- Roblox blocks the word "Claude" in API key names.
- Weapon animation: put the weapon on a Motor6D (RightHand → Grip) and give clips a "Grip" pose under "RightHand". The Animator picks up the Motor6D even when the weapon is added after the tracks load.
- Aim held weapons relative to the chest, not the hand. Blending hand-relative rotations between two holds swung the blade through the body and into the floor (down to -2 studs). Chest-relative blending sweeps it cleanly.
- Keyed clips only key the body at a few times, and the hand turns a lot between keys. Bake the weapon aim on every frame.
- Blender 5 actions have no `.fcurves` (layered actions). To clear a test action, delete and recreate it.
- YouTube videos: the timedtext API and the transcript panel return nothing without sign-in, but the on-screen captions work. In the built-in browser, seek the `<video>` every 1.5–3 s and read `.ytp-caption-segment`. Chapters and the description come from `ytInitialPlayerResponse` and the chapter list.
- Combat tests: wait about 1 s after teleporting the character before attacking. The server's root position lags, and the first hit fails the reach check.
- Attack lunges must stop short of a target close in front, or the step pushes the attacker into it and the blade passes behind the target.
- `capture_screenshot` does not draw BillboardGuis. Check health bars from their properties (Enabled, GroupTransparency, Fill size, damage text).
- One bad assignment in a setup function kills everything after it. `track.Priority = nil` threw an error in `LocomotionController`, and crouch and dodge silently stopped working. Always give table lookups a fallback (`or Enum.AnimationPriority.Action`), and read the output log after adding clips.
- YouTube frames in the built-in browser: draw the `<video>` into a canvas overlay at chosen times (seek, wait for `seeked`), then take one screenshot of the grid. Skip ads first: check `.ad-showing`, then jump the ad's currentTime to its end.
- `foot_contact(g_f, side_l, ...)` takes **forward first, then side**. Swapping them crosses the legs and makes the IK miss. Run the IK-miss check on every new clip, not just the blade audit.
- A held weapon looks wrong when its grip is rotated freely relative to the fist. For relaxed holds use the weld's own orientation (`natural=True` hold) and pose the arm to aim it; for swings the blade can be aimed.
- YouTube at 1080p in the built-in browser: call `movie_player.setPlaybackQualityRange('hd1080','hd1080')`, then check `video.videoWidth == 1920`. The pane is small, so draw cropped regions of the 1080p frame into a canvas grid (for near-native detail) and zoom-screenshot it. Emulating a 1920×1080 viewport only shrinks the page.
- `device_commit_files` can write an older upload when a staging folder name was used before. Use a fresh, unique folder each time, and verify on the device (size or a grep) before building.
- Opening a .blend inside `execute_blender_code` leaves `bpy.context.window` as None for the rest of that call. Open the file in a separate call.
- A paused animation track still reports `IsPlaying = true`. Any "wait until not playing" end condition must also handle a track paused at speed 0, or the attack never ends. Add a time-based safety net to every special state.
- Humanoid-on-humanoid collisions (landing on a head, overlapping when teleported) can launch a character 25+ studs. Use collision groups (players vs enemies off) plus a scripted soft separation, as many Roblox action games do.
- Audio: our own synthesized sounds upload fine through Open Cloud (`upload_asset`, Audio) and were playable in Studio right away while still under moderation review.

## Combat sound and VFX (2026-10-15)

- A swing sound must peak when the blade is fastest, not when it starts. The old file peaked 0.20 s in, so it sounded late even though it started on time. Put the sound's peak at Impact − SwingStart (35–60 ms) and play it on the SwingStart marker.
- Measure markers from the blade-tip speed in Blender (30 % of peak), not from the hit window. The windows are padded for gameplay; the blade's fast part is only about 0.1 s.
- Connect `GetMarkerReachedSignal` once per track (tracks are reused), never per attack, or the handlers pile up. Markers follow hit-stop and paused holds by themselves.
- A fallback timer must never fire before the real marker, or it double-fires. Gate it on "not held" for the jump attack.
- Client-predicted hit effects + the server sending `HitFX` to everyone **except** the attacker means no duplicate sounds and no round-trip delay.
- Blood must leave the wound towards the attacker's side and along the cut. Spraying it along the attack direction puts it inside the target's body, so it's invisible.
- ParticleEmitter `TimeScale` (and a module-wide `timeScale` for Beams, Trails and timers) is the clean way to slow effects for screenshots. Tool calls are much slower than a 0.1 s effect.
- Synthetic noise hits are too bright: a high-shelf cut (about −7 dB above 4.5 kHz) moves the weight down without losing the crack.
- Roblox audio uploads accept WAV, so ffmpeg isn't needed. `upload_asset` (Decal) returns both a `decalId` and an `imageId`; textures need the **imageId**.
- A custom camera that rebuilds `camera.CFrame` from its own state every frame lets a shake be added at a later RenderPriority with no drift.

- Never validate a hit by its world position on a moving target: the attacker sees the target 0.1-0.2 s in the past. Send the point in the struck part's own space and rebuild it on the server's copy of the part (lag-safe), and log every rejection in Studio with its reason.
- Preload combat sounds (`ContentProvider:PreloadAsync`) and clone them from templates; a sound's first play otherwise waits for its download and feels late.
- A wind-up sound that swells into the swing makes the swing feel on time; the ear needs the build-up, not just the onset.
- A longer weapon needs the whole clip set re-audited: with the old 30° rest tilt the +18 % blade dipped 0.17 into the floor. The blade audit must read the tip from the model (`longsword.TIP`), never a hard-coded length.
- Small pose searches (a grid over the blade-aim vector, scored by `audit_weapon`) find clipping fixes in seconds and keep the pose close to the original.
- PBR in Roblox: SurfaceAppearance with colour / metalness / normal / roughness maps (normal = OpenGL, data maps rendered with the Raw view transform). `SurfaceAppearance.Color` tints the whole set; it toned the too-white polished steel down without new textures.
- Blender: after rendering in another scene, switch back to the model's scene before exporting, or the FBX comes out empty (4 KB).

- Client and server must use the **same** rule for starting an attack (stamina, cooldowns). Any difference becomes "the hit shows but deals no damage". Log every server refusal in Studio.
- A synthesized swing sounds like a whip when it has a fast, narrow, high band and a tonal ring. A natural swing is broad air noise driven by the real blade speed: loudness about v^2–v^6 and pitch ∝ v, a low body, and no ring.

- Animations can be published without the Animation Editor: put one KeyframeSequence per `.rbxm`/`.rbxmx` file and upload it with Open Cloud (`upload_asset`, Animation). KeyframeMarkers survive publishing. The owner must match the experience's owner.

- Never let a leg IK target come near the hip: with the ankle almost on the hip joint the knee has no defined bend direction and the leg spins (sprint-jump landing bug 2026-10-15: sprint heel kick passed 0.13 studs from the hip; RunLand flipped the thigh 21 deg -> -127 deg -> 176 deg in 3 frames). `soulsanim` now enforces `MIN_LEG_REACH` 0.6 and `HEEL_KICK_DROP` 0.45 when keying feet. Find such bugs by measuring frame-to-frame thigh rotation per clip (> ~2500 deg/s = a flip).
- Rule out the obvious suspect by test, not assumption: Roblox's default Animate leaking into blends looked likely, but runs with it on/off were identical.

## Obsidian + Graphify

- Clicking a dot in the graph view for a page Obsidian hasn't indexed yet creates an **empty note at the vault root**. That empty copy then wins the link (Obsidian prefers the shortest path), and the dot shows grey and empty. After a Graphify export, wait for Obsidian to finish loading (or reload it) before clicking. To fix it, move the 0-byte root notes to `.trash`.
- Graphify tags every page (`#graphify/code`, `#community/...`). With "Tags" on in the graph view, each tag becomes a grey hub dot. Keep tags off in the graph view (`showTags: false`) and existing-files-only on (`hideUnresolved: true`).

## Process

- Measure before and after every change: foot slip per second, foot gap to ground, slide distance, jump height and distance.
- Read the output log after every playtest. One error inside a RenderStep can repeat every frame and hide everything else.
- Quickstep v3 (2026-10-15): pose arms by a target **world** direction, not by guessing joint angles. With the chest rolled ~40°, a "level" 84° arm pointed at the sky; a short search over (fwd, out) at the key time fixed it. A skimming toe must clear the floor by about 0.05 while the body is still fast: at 0.03 it counts as contact and reads as a 28 studs/s skid. Reference tip: lock-on dodge videos with a plain, unarmoured character are the only ones where the legs are readable; cinematic boss videos hide them under FX.
- R15 ankle gap (2026-10-15): the foot and shin are rigid blocks, so every degree between them shows as a wedge, even in the idle stance (12°/27°). Fix it per clip by turning the foot toward the shin after the IK solve (`P["ankle"]`). Limit the ankle lift: when a foot needed a big lift, turning it less was safer than raising the ankle, because a big raise flipped a knee. Measure the gap as the angle between the shin's and the foot's up axes, not their full rotation difference: twist about the shin opens no gap.
- Leg-driven attacks (2026-10-15): with a root lunge, a "planted" back foot can't stay put. A 1.3-stud lunge carries it past the leg's reach, so let it pivot and drag on its toe (`drag`), the way lunging games do, instead of lifting it, which reads as a hop. Watch the front leg too: once the hips rotate, the front hip moves back and a long stride overstretches the braced leg (the IK misses and the foot floats). Check `ikMiss` after every footwork change.
- Reading a user's screen recording without ffmpeg: load it as a VSE movie strip in a spare Blender scene and render single frames (`SoulslikeAnim/video_frames.py`). The scene must be the window's scene, or render() keeps returning the same frame.

Related: [[Jump-and-Landing|Jump and landing]], [[Movement-Animations|Movement animations]]

- **Vault upkeep (2026-10-17):** archive instead of delete (`_archive/`, hidden via Excluded files). Auto-generated pages (Graphify) clutter the graph view fast; keep them out of the main folders. Clicking an unresolved link in Obsidian creates an empty note in the root; check the root for 0-byte notes now and then.
- **Code graph (2026-10-17):** rebuild with a full code-only run (free, no AI reading), not `--update`, after big edits. Keep backups like `soulsanim_before_*.py` out via `SoulslikeAnim/.graphifyignore`, or every function shows up twice. The raw graph is noisy; the hand-written `graph/_START Animation Map.md` (task → function → line → check) is what makes it useful.
- **Measuring YouTube audio (2026-10-17):** in the built-in browser, record with `MediaRecorder` on `video.captureStream()`, then `decodeAudioData` and analyse in the page (`SoulslikeAnim/sounds/yt_audio_analyze.js`). A WebAudio ScriptProcessor tap silently drops audio while the pane is hidden (it got 21 s of a 48 s video), AudioWorklet and `eval` are blocked by YouTube's CSP, and a `createMediaElementSource` binds the video for good (reload to reset). Keep each tool call under 45 s: start playback, poll in short calls, decode without awaiting. YouTube audio is cut off at ~16 kHz.
- **Sound design by numbers:** the material is in the tail (metal = tonal ring 4–8 kHz lasting ~1 s; flesh = noisy, short, low thump + 4–8 kHz hiss; block = brightest, no lows). Measure ours with `sounds/analyze_sounds.py` and compare with [[Sword-Sound-References|Sword sound references]] before asking the user to listen.
- **Sound ids (2026-10-17):** the ids written in the notes went stale after a quick re-upload round; the live truth is `CombatConfig.Sounds`. Read it before replacing ids, and back it up to `ServerStorage.Backups` first.
- **"It sounds the same" (2026-10-17):** a few-dB change to one layer is inaudible once the swing plays over the hit. Make the next change big (2× or more on the layer that matters) and measure it. Also tell the user to start a **new** playtest after the config changes.
- **Whip vs steel swing (2026-10-17):** "whip" = a short, peaky swell plus high hiss or crack. A steel swing = a round swell (smooth the speed curve about 90 ms), no 4–8 kHz hiss, and faint tonal blade partials at about 3.1–3.8 kHz with a room tail to about 0.55 s. "Quiet" short sounds need soft saturation (tanh), not only a higher peak.
- **Screen captures and BillboardGuis (2026-10-20):** the Roblox Studio MCP `screen_capture` does not draw BillboardGuis. To check one, clone its contents into a temporary ScreenGui with a UIScale, capture, and let it delete itself.
- **A lunge must end at the hit key (2026-10-20):** if the root step runs past the key where a foot plants, the planted foot slides at 10 studs/s (Heavy2 v1). The step must also start at a key, not between keys. A charge-hold marker must come before the measured SwingStart, or the swing sound fires during the hold.
- **Fading tracks still fire markers (2026-10-20):** a track fading out with `Stop(0.12)` keeps playing and fires its KeyframeMarkers. Guard marker handlers with `current.track == track`, and switch clips a couple of frames before the marker.
- **Never freeze a pose to hold a charge:** the user saw it as "the sword stops". Use a charged variant of the clip that keeps moving (crossfade at the hold point).
- **Luau upvalue order (2026-10-20):** a closure only sees locals declared above it. Handlers created inside `loadWeapon` that mention `current` (declared later) read a nil global. Forward-declare the handler (`local onFoot`) and assign it below `current`.
- **A sword "sitting badly" = the grip rotating in the palm.** Measure the Grip bone's rotation angle (keep it under about 70°). Fix it with arm twist and wrist flex, not by spinning the grip.
- **Self-collision in the solvers (2026-10-20):** a wrist or arm search that only minimises the grip angle will happily push the hand or blade into the torso. `_arm_in_body` (the hand and forearm against the torso and head, the blade against every part) is part of every search cost now. A pose copied from another clip (RunAttack's cock) can still clip once the legs and torso around it change, so search the blade direction against `audit_weapon`.
- **Beam textures (2026-10-20):** a Beam maps the image's X axis *across* the ribbon and Y *along* it. A line texture with its core running along X drew dashes. A Trail in the swing plane disappears when the cut is edge-on to the camera, so use a camera-facing Beam chain along the tip path for the readable edge. Interpolate the grip CFrame in root space between frames to keep the arc round ([[VFX Systems|VFX hub]]).
- **Slow-motion VFX tests:** slowing the player's own attack doesn't work, because the controller ends the swing on real time and cuts the trail. Play the clip yourself (`RegisterKeyframeSequence`, speed 0.05), call `FX.swing`/`swingEnd` from its markers, and freeze it at the marker time.
- **Beam orientation (measured 2026-10-20):** with `FaceCamera` off, a Beam's width runs along its attachments' **Y axis** (`CFrame.fromMatrix(pos, tangent, widthDir)`), and `CurveSize` pushes along their X axis. Which image side lands on +Y has to be checked once per texture (our slash needed `flip = -1`).
- **A rejected effect means re-reading the references, not tuning numbers.** The user's packs were the target look; v2 (a thin line) ignored them. Build the reference's *shape* (here the crescent), then restyle it.
- **Roblox moderates gore (2026-10-20):** an uploaded blood-on-a-sword texture got the user's account a Terms of Use warning. Never upload blood or gore images. Hit feedback for this game must stay non-gore (mist, sparks, dust), or reuse already-approved assets.
- **Slash sprites (2026-10-20):** a sword swing needs a *rendered* smear (Blender flipbook) to look like one; Beam/Trail ribbons only make lines. To place a flat sprite on a swing, measure the clip's tip arc in root space (plane + circle fit), put a thin part on that plane with SurfaceGuis on the Back face (atlas) and the Front face (mirrored atlas), turn it each frame so the head follows the blade, and choose the frame from the angle swept so far. Particle `Rotation` on a FacingCamera flipbook can align an impact to the slash tangent via `WorldToViewportPoint`.
- **Two MCP bridges, two VMs (2026-10-20):** the official Roblox_Studio `execute_luau` on Client runs in its own VM, so `require` gives a separate copy of a module: wrapping or calling `FX` there doesn't touch the copy `CombatController` uses. Test controller-driven effects with real input (`user_mouse_input`) and watch instances (DescendantAdded), which are shared.
- **`CFrame.lookAt(p, p + Vector3.yAxis)` is degenerate** with the default up vector. Pass another up vector when the direction can be vertical.
- **Beam texture direction (2026-10-20):** the image's top row lands at **Attachment1**, not Attachment0 (the thrust arrowhead first drew backwards). Check once per new directional texture.

- **Textured Beams with unequal widths need `Segments` > 1 (2026-10-20).** With `Segments = 1` a wedge (Width0 0.15, Width1 2) drew its texture almost invisibly while a plain colour showed fine; `Segments = 10` fixed it.
- **Beam texture direction, measured again (2026-10-20):** with a UV test pattern, X ran across, Y along, and the image's **top row landed at Attachment0** (the opposite of the earlier arrowhead note). Prefer textures symmetric along the length and put the shape in Width0/Width1 and the fade in `Beam.Transparency` (time 0 = Attachment0, reliable).
- **Streak particles (2026-10-20):** with `VelocityParallel`, the image's horizontal axis lay along the motion here; a 4:1 streak on a square particle reads as a blob, so give it `Squash` ≈ -1.6 (negative stretches it along the motion; +2 stood it upright). Wide `SpreadAngle` on curved wisps forms a ring around the point.
- **VFX Forge:** the emit module needs `init()` on the client; `emit(scale, root)` walks the tree (attributes on each emitter/beam). It has no global time scale: for slow-motion tests stretch `EmitDelay`/`EmitDuration`/`Duration` and set `TimeScale_Start/End`. Beams are cloned to Terrain with their original attachments.
- **Trail texture (measured 2026-10-20):** X runs along the trail (left column = newest, at the blade), Y across it (top row = Attachment0). A Forge-emitted Trail is only switched on (`Enabled = true`); the code must switch it off and clean up.
- **Copying a reference effect:** step through it at 1080p in 0.04 s frames before building. Thrust v3 added a flash, jet and sparks the reference never had; the real Elden Ring thrust is only a swept blade trail. How big a trail reads depends on the animation's blade path, not the VFX.

- **2026-10-20, running heavy:** a cosmetic key (the swing *sound* name) was reused as the VFX arc key, so a borrowed sound drew another attack's arc. Key visuals by the clip. And when the game moves the root on a curve (slide), key the planted feet every frame along that curve: sparse keys ease away from it and the feet skate.
- **2026-10-20, explosive cuts vs hit detection:** the hit sweep interpolates the grip between frames (`CFrame:Lerp`); a blade turning >100° in one frame gets interpolated the short way round and skips the target. Keep peak blade turn ≲75°/frame (spread a "2–3 frame" cut over ~5 frames with an intermediate key), and test hits at close range (gap 2.5) as well as at reach.
- **Hit-stop on animations (2026-10-21):** only pause tracks your machine owns (the local player on the client, NPCs on the server). A client pausing a server-run NPC track races the server's own speed changes; it stored speed 0 and "restored" 0, freezing the enemy.

- **Hand-published ids come back in Explorer order (2026-10-21).** The user publishes clips from Explorer top to bottom (alphabetical), not in the order of our list, so 4 of 7 ids were swapped. Always match each id to its clip by loading it and comparing `AnimationTrack.Length` with the KeyframeSequence length before trusting the mapping.

- **Check face normals before uploading a mesh (2026-10-22).** Blender (and our Cycles renders) draw both sides of a face, so a mesh with inward normals looks perfect there; Roblox culls back faces and it looks transparent. Every generated mesh: count faces pointing away from the part's axis (or signed volume per piece) before export.

- **Never let Roblox's default Animate fill animation gaps (2026-10-22).** Crossfades can drop the total weight under 1 for a frame; the remainder comes from lower-priority tracks (default Animate). Keep an always-on Core-priority base track of the weapon's idle, and disable the character's Animate. Reproduce input bugs with the Studio keyboard tool (`user_keyboard_input`): the DebugMoveDir hook did not reproduce this one.

- Reference videos can be edited: the ER colossal 2H R1 section cuts between hits (~0.08 s jumps of lighting/position). Sample at 0.02-0.05 s around a suspicious jump before reading it as a fast move (2026-10-22).
- A grip search that uses `hand_miss` must force the left IK influence to 1 first: on a fresh action the influence isn't keyed yet, `hand_miss` skips a 'released' fist, and the search silently ignores the left arm (2026-10-22).
- Before calling a move a 'loop' or a wind-up, find the take that shows the whole chain. Showcase videos repeat hit 1 / hits 1+2 as separate takes, and a cut can fake a motion. The ER colossal 2H R1 is 3 real hits (user correction, 2026-10-22).
- Two-handed attack holds are chest-relative: on a 40-50 deg forward lean a 'slightly down' blade dives into the ground (up to 3.7 studs). Put low/ground blades in the root frame (`_gh(..., world=True)`) (2026-10-23).
- Moveset showcase videos label each section on screen; sample a thin top-left strip every ~2.5 s to find '2H R1' before analysing (2026-10-23).
- A new weapon that borrows another weapon's attack config also borrows its cosmetics (wind-up sound + glint, swing sounds, trail, smear arcs measured for the OTHER weapon's clips). Turn them off per attack (`noFX = true`) until the weapon has its own (2026-10-23).
- The user's own Radeon screen captures (60 fps) are the best reference: continuous, no edits. Pull frames with `video_frames.frames` in background Blender (no ffmpeg on this PC) (2026-10-23).
- Two-handed clearance must test the WHOLE hilt (2 studs behind the right fist on the greatsword) and the left arm, not just the blade: v4 passed audit_weapon with the pommel through the head. Use `_hilt_in_body` (2026-10-23).
- Before hand-tuning a hard pose, probe it: sweep blade directions x body variants with a grip search (`bg_probe7`) to find what is physically possible on our short-armed rig (2026-10-23).
- Check a linked video's content before analysing it: the user's 'physics laws' link pointed at relativity/particle physics (2026-10-23).
- The user's attack photos 10-14 came from the colossal video 10:45 (golden-leaf gate arena), not the 2H R1 section: match the background to find the source before measuring timing (2026-10-23).
- Make the ground stop an attack: put the ground-contact key 3 frames before a stop key with an almost identical pose; the monotone cubic then keeps full speed into the ground and stops in 3 frames, instead of easing in early (2026-10-23).
- Mesh R15 hands: hold weapons at the hand's RightGripAttachment, and the handle must run along the fist's hole axis; any tilt baked into the hand->grip offset makes the handle poke out of the fist. The grip offset is shared by Blender (HAND_GRIP) and WeaponService, so changing it means re-exporting the weapon's clips (2026-10-23).
- To check a weapon/hand fit in Studio without playing: clone StarterCharacter, forward-kinematics the parts from a KeyframeSequence frame (part1 = part0 * a0 * pose * a1^-1 for AnimationConstraint rigs), attach the weapon, screen_capture with camera_position (it only works in Edit mode) (2026-10-23).
- The R15 Man body has much shorter arms to the wrist (1.26 vs ~2.2 blocky) with a long hand: two-handed keys from the blocky rig don't transfer, so re-author them. One-handed rests transfer fine (2026-10-23).
- The blender-launcher prints nothing to the console now: wrap build scripts in try/except and write the result or traceback to a file (2026-10-23).
- Emptying a weapon's PublishedAnims set made it silently play the Base (unarmed) clips: the id lookup falls back to Base. Fixed to prefer the set's local clip in Studio, but always check what actually plays after changing ids (2026-10-23).

- **Two-handed reach on short arms (2026-10-23):** author two-handed grips relative to the root (`gworld`), not the chest. A chest-relative grip turns with the shoulders, so twisting the torso never brings the far shoulder to it. With root grips, an ~80° torso twist is what lets the Man's 1.26-stud arms reach a right-hip charge. Check clipping on the real mesh (`mesh_clip`), not the boxes.
- **Wrists in two-handed IK (2026-10-23):** IK places the wrist, and COPY_ROTATION gives the hand the sword's rotation, so nothing stops a 150° wrist kink. Always measure `hand_comfort` (forearm-to-hand angle), and let the solver pick the sword's roll about its own axis. For short arms, keep the sword across the chest and let the torso turn make the arc. This supersedes the "root-relative grips" note above: root grips reach, but they put the hands beside the chest.

- **The user's Animation Editor fixes must survive rebuilds (2026-10-24):** put them in `SoulslikeAnim/user_poses.json` ("Folder/Clip": drop key times, set pose CFrames as [x,y,z,qw,qx,qy,qz]); `to_rbxmx.py` applies them on export. Diff the editor save against the game clip to find exactly what the user changed. The editor's "Automatic Save" can be newer than the named save.

- **Resizing an R15 StarterCharacter (2026-10-25):** changing part Sizes/attachments isn't enough. With `Humanoid.AutomaticScalingEnabled` on, Roblox rebuilds the body at spawn from each part's `OriginalSize` and each attachment's `OriginalPosition` Vector3Values. Turn it off and update those values, then check the live character, not the StarterCharacter.
