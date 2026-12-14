> [!tip] Updated guide: [[Animation Guide (2026)]]
# Roblox animation engine and API (create.roblox.com docs, read 2026-10-19)

Each docs page also has a Markdown copy at its URL + `.md`. The index is https://create.roblox.com/docs/llms.txt.

## Contents
1. Playing animations (Animator, AnimationTrack)
2. How tracks blend: priority and weight
3. Replication and ownership
4. Replacing the default character animations
5. Animation Graph Editor: state machines, blend spaces, layers
6. IKControl
7. Joints: AnimationConstraint, Motor6D, Bone
8. Clip formats: KeyframeSequence, CurveAnimation, AnimationClipProvider
9. The built-in Animation Editor, in brief
10. Production code patterns

---

## 1. Playing animations
```lua
local animator = humanoid:WaitForChild("Animator") -- or AnimationController > Animator for non-humanoids
local anim = Instance.new("Animation"); anim.AnimationId = "rbxassetid://<id>"
local track = animator:LoadAnimation(anim)       -- load ONCE and cache; every call makes a new track
track.Priority = Enum.AnimationPriority.Action
track:Play(0.1, 1, 1)                             -- fadeTime, weight, speed
```
- **The Animator must be in Workspace before `LoadAnimation`**, or it errors.
- **AnimationTrack methods:**
  - `Play(fade=0.1, weight=1, speed=1)`
  - `Stop(fade=0.1)`
  - `AdjustWeight(w, fade=0.1)`
  - `AdjustSpeed(s)`: 0 pauses and a negative value plays in reverse.
- **Freezing on a frame:** you can only set `TimePosition` while the track is playing. Freeze with `AdjustSpeed(0)` plus `TimePosition`.
- **Load timing:** `Length` is 0 until the clip has loaded. Check `Length > 0` before calling `GetTimeOfKeyframe`.
- **Events:**
  - `GetMarkerReachedSignal(name)` passes the marker's parameter string.
  - `KeyframeReached(name)` fires for keyframes not named "Keyframe".
  - `Stopped`
  - `Ended`: fires after the fade-out.
  - `DidLoop`: unreliable on non-looped tracks.
- **Looping:** `Looped` overrides the clip setting; a change while playing applies after the current cycle.
- **Weights:** `WeightCurrent` / `WeightTarget` are floats, so compare with a tolerance.
- **Animator helpers:** `GetPlayingAnimationTracks()` (includes tracks that are fading out), `GetTrackByAnimationId(id)` and `AnimationPlayed`.
- **LOD throttling:** `Animator.EvaluationThrottled` means this frame reused the last pose, so skip procedural offsets. `PreferLodEnabled` (default true) lets distant characters update less often.
- **Stop fade of 0:** don't `Stop(0)` on Motor6Ds with `MaxVelocity` 0, because the joints freeze.

## 2. Blending: priority and weight
- **Priority order (highest first):** Action4 > Action3 > Action2 > Action > Movement > Idle > **Core**. Core is the lowest, and the default character animations and catalog bundles play at Core.
- **Evaluation is per joint**, from high priority to low, while the summed weight stays under 1. Once a joint's weight reaches 1, lower priorities are ignored *for that joint*.
  - So a sword slash that keys only the arms and torso, played at Action, lets the walk's legs show through.
  - **Only key the joints you want to own.**
- **Same priority:** tracks blend in proportion to their weights, normalised when the sum is over 1. This is how you crossfade walk and run:
  ```lua
  local a = math.clamp((speed - 8) / 8, 0, 1)
  walk:AdjustWeight(1 - a, 0.15)
  run:AdjustWeight(a, 0.15)
  ```
  Also set each speed: `walk:AdjustSpeed(speed / walkAuthoredSpeed)`.
- **Fades:**
  - A fade-in on `Play(fade)` and a fade-out on `Stop(fade)` give you a crossfade for free.
  - Typical values: 0.1–0.2 s for locomotion, 0.05–0.1 for attacks, 0 for hit reactions that must read instantly.

## 3. Replication and ownership
- **Own character:** an Animator under the player's own character (Humanoid or AnimationController) **replicates animations played on that client** to everyone. Play local-player animations on the client.
- **NPCs and everything else:** play them on the **server**.
- **Where the Animator comes from:** the Animator must be created by the server. One made on the client does not replicate.
- **Ownership:**
  - Publish animations under the experience's owner, using **Creator = the group** for group games.
  - Share them through Creator Dashboard → Development Items → Animations → **Permissions**: collaborators or experience IDs (game grants are permanent).
  - Asset Privacy does not affect animations.
  - Never invent IDs.

## 4. Replacing the default animations (documented method)
A server Script in ServerScriptService handles this on `player.CharacterAppearanceLoaded`:
1. Stop every playing track (`Stop(0)`).
2. Set the `AnimationId` on these children of `character.Animate`:
   - `run.RunAnim`, `walk.WalkAnim`, `jump.JumpAnim`
   - `idle.Animation1/2`
   - `fall.FallAnim`, `swim.Swim`, `swimidle.SwimIdle`, `climb.ClimbAnim`
3. If a state has several animations, set the idle variants' `Weight.Value` to control random choice.

If a clip replaces a default, name its final keyframe `End`.

For full control, make your own Animate script, or use the Graph Editor's generated one (§5).

## 5. Animation Graph Editor (official, node-based)
Open it from Avatar tab → **Graph Editor**. Graph → New creates an `AnimationGraphDefinition`. You publish it to get an ID, then `LoadAnimation` it like a normal clip and drive it from code:
```lua
graphTrack:SetParameter("MoveSpeed", speed)
graphTrack:SetParameter("Attack", true) -- Trigger params auto-reset after one frame
```

**Nodes** (`Enum.AnimationNodeType`):
| Node | Use |
|---|---|
| **ClipNode** | One animation. PlayMode: Loop, PingPong, OnceAndHold, OnceAndReset. Also Speed, Trim |
| **Blend1DNode** | 1D blend space, e.g. idle→walk→run by speed. Each input has a `Position`. **PhaseSync = Synced** keeps the feet in step. Extrapolates outside the input range |
| **Blend2DNode** | 2D blend space, e.g. strafe by direction and speed. Cartesian, or Polar (X = angle in radians, Y = magnitude) |
| **StateMachineNode** | States: clips, blends or nested machines. Transitions have From (empty = Any), To, Expression, WaitFor (Finished/Trigger), When (Finished/BeforeFinished), Priority 0–65535, Duration (default 0.15 s) and Curve (Linear or CubicV2) |
| **OneShotNode** | Attacks and emotes over the locomotion. Trigger fires on a false→true edge. Also Cancel, Interruptible, BlendMode (Over/Add/Subtract), TransitionIn/Out (0.15) |
| **MaskNode** | Per-joint weights for upper/lower body layering. Has Invert |
| **AddNode / SubtractNode** | Additive layers. Subtract makes the additive pose (A − w·B), Add applies it (lean, breathing, recoil) |
| **OverNode** | Override layer |
| **PrioritySelectNode, SelectNode, RandomSequenceNode, SequenceNode, SpeedNode** | Selection, random idles, sequences and time scale |

- **Expressions** use Luau-like syntax, e.g. `math.clamp(MoveSpeed / MaxSpeed, 0, 1)`, `if Grounded then 1 else 0`.
- **Replication:** with `Workspace.AuthorityMode` set to Automatic, the owning client drives the player graph and the server drives NPCs, and `SetParameter` replicates. In Server mode, the server simulates and the client predicts.
- **Generated script:** Graph → **Create Animate script** generates an Animate ModuleScript with RunClient and RunServer.
- **Status:** the docs give no ship or beta date. Check that it's available in Studio before you rely on it.

## 6. IKControl (runtime IK)
- **Setup:**
  - Parent it to a Humanoid or AnimationController that has an Animator.
  - Set `Type`, `ChainRoot`, `EndEffector` and `Target`.
  - It overrides the animation from ChainRoot to EndEffector.
- **Types:**
  - `Transform` (6-DoF)
  - `Position`
  - `Rotation`
  - `LookAt`: head or turret aiming.
- **Properties:**
  - `Pole` sets the bend direction. When it's nil, R15 arms and legs bend automatically.
  - `Weight` goes from 0 to 1. Turn the control off with `Enabled`, not with weight 0.
  - `SmoothTime` defaults to 0.05 s and uses a critically damped spring.
  - `Priority`: higher values solve later.
  - `Offset` and `EndEffectorOffset`.
- **Joint limits:** add a `HingeConstraint` (elbow, knee) or a `BallSocketConstraint` with `LimitsEnabled` and `UpperAngle` (wrist, about 80°). Put them on the same attachments and parts as the joint, inside the same Model.
- **Foot planting recipe:**
  1. Each frame, raycast down from each foot.
  2. Point an IKControl (Type Position, ChainRoot UpperLeg, EndEffector Foot) at `hit.Position + Vector3.yAxis * footHeight`.
  3. Lower the root (HipHeight or a pelvis offset) by the larger foot drop.
  4. Blend `Weight` to 0 while airborne.
- **Look-at:** use `LookAt` on the Head with ChainRoot UpperTorso, and clamp it with `BallSocket` limits.

## 7. Joints
- **AnimationConstraint:**
  - It is the default R15 character joint when `StarterPlayer.AvatarJointUpgrade` is on, which is the default for new places.
  - **`IsA("Motor6D")` returns false.** Find joints with `FindFirstChildWhichIsA("AnimationConstraint")`.
  - Its C0/C1/Part0/Part1 are **read-only** aliases.
  - Procedural layering:
    1. Multiply into `Transform` in `RunService.PreSimulation`.
    2. Guard it with `if not animator.EvaluationThrottled`.
    3. Run it on the client, and sync through attributes or an UnreliableRemoteEvent, not server-side C0 edits.
  - Setting `IsKinematic=false` makes the joint force-driven (ragdoll, "arm strength"), with `LinearStrength`/`AngularStrength` and damping.
- **Motor6D:**
  - It is still the joint for **R6**, custom rigs, weapons, doors and turrets.
  - Use `Transform` for animation offsets, and C0/C1 for the rest offsets.
  - Pose channels match by **part names** (`Part1.Name`), so animations only play on rigs with the same names.
- **Bone:** used for skinned meshes. Its `Transform` works like Motor6D's. Animated offsets are **not replicated**.

## 8. Clip formats
- **KeyframeSequence:** Keyframe(Time) → Pose tree. The Animation Editor saves it in ServerStorage as **AnimSaves**, which does not replicate.
- **CurveAnimation:**
  - Per-joint folders with a `Position` Vector3Curve and a Rotation curve. FaceControls use FloatCurves.
  - Interpolation: Linear, Constant, or Cubic with tangents.
  - Opening the Curve Editor converts a KeyframeSequence into a CurveAnimation. Choose the rotation type first, because Euler conversion can't be undone.
- **AnimationClipProvider** (yields, so wrap in pcall):
  - `GetAnimationClipAsync(id)`
  - `GetClipEvaluatorAsync(id)`: samples poses without an Animator. Use it for hitbox previews.

## 9. Built-in Animation Editor (for comparison with Eclipse)
- **Opening it:** Avatar tab. Works on rigs only (Rig Builder). Custom rigs need the correct `AssemblyRootPart`.
- **Timeline and posing:** 30 fps, seconds:frames. R toggles move/rotate.
- **Easing:** Linear, Constant, CubicV2, Elastic, Bounce, with In/Out/InOut.
- **Looping:** the loop does **not** interpolate from the last key back to the first, so duplicate the first key at the end.
- **Events:** Show Animation Events → add an event with a name and an optional parameter.
- **Priority:** ⋯ → Set Animation Priority.
- **Publishing:** ⋯ → Publish to Roblox.
- **Related tools:**
  - Adaptive Animation makes custom humanoids play R15 clips.
  - Animation Capture covers face (webcam) and body (video, R15, under 15 s).

## 10. Production patterns
- **Animation registry:** a ModuleScript that maps names to IDs and default priority, fade and looped settings. Combat code calls `Anim.play(char, "Slash1")`, never raw IDs.
- **Track cache:** cache tracks per Animator, `cache[animator][name] = track`. Clear it on `CharacterRemoving`.
- **Combat timing from markers:**
  - `track:GetMarkerReachedSignal("Hit")` opens the hitbox, and `"Recover"` / `"CancelOpen"` opens the combo window.
  - The server still owns damage: it validates timing with its own clock, and the client marker only *requests*.
- **Stopping cleanly:**
  - Stop movement tracks during heavy actions *only if* the action keys the legs. Otherwise let them layer.
  - On death or ragdoll, stop all tracks with fade 0 and then hand over to physics.
- **Testing:**
  - Test with **two clients** in Studio (Test → Clients and Servers) to confirm replication.
  - Test on the **mobile emulator** with a 30 fps cap to catch frame-dependent logic.
