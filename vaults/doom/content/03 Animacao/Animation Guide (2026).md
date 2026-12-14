---
tags: [guide, animation]
updated: 2026-11-07
sources:
  - https://create.roblox.com/docs/reference/engine/classes/AnimationTrack
  - https://create.roblox.com/docs/reference/engine/classes/IKControl
  - https://create.roblox.com/docs/animation/editor
  - https://create.roblox.com/docs/animation/events
  - https://create.roblox.com/docs/art/modeling/specifications
  - https://create.roblox.com/docs/animation/graph-editor-state-machine
  - https://create.roblox.com/docs/characters/adaptive-animation
  - https://create.roblox.com/docs/reference/engine/classes/AnimationClipProvider
  - https://create.roblox.com/docs/projects/server-authority
  - https://devforum.roblox.com/t/full-release-animation-graphs-create-complex-character-motion-visually/4739840
  - https://devforum.roblox.com/t/avatar-joint-upgrade-for-physically-simulated-character-movement-is-now-live/4298561
  - https://devforum.roblox.com/t/full-release-ship-fair-and-competitive-games-with-server-authority/4727993
  - https://devforum.roblox.com/t/studio-beta-adaptive-animation-seamlessly-play-animations-across-various-rigs/4116008
  - https://devforum.roblox.com/t/avatar-auto-setup-production-release/3294214
  - https://create.roblox.com/docs/avatar-setup
  - "[[Procedural Animation with IKControl]]"
  - "[[Posing Anticipation and Timing]]"
  - "[[Custom Character and Creature Rigs]]"
  - "[[11-Movement-and-Animation]]"
  - "[[roblox-animation-api]]"
  - "[[animation-craft]]"
  - "[[Eclipse Animation Prompt]]"
  - "[[Toy Room TD Enemy Animation and Movement Sync]]"
---
# Animation Guide (2026)

This guide covers character animation in Roblox as of November 2026. It merges eight older vault notes into one place. It covers playing and blending tracks, priorities, timing in frames, IK, rigs and joints, Animation Graphs, publishing, and what works under Server Authority. Each researched claim links its source. Values marked "starting point" are craft defaults, not engine rules. Read this first, then use the "Go deeper" notes for full detail.

## 1. Playing a track

```lua
local animator = humanoid:WaitForChild("Animator") -- AnimationController > Animator for non-humanoids
local track = animator:LoadAnimation(anim)          -- load once per Animator, then cache
track.Priority = Enum.AnimationPriority.Action
track:Play(0.1, 1, 1)                                -- fadeTime, weight, speed
```

| Member | Default / rule | Source |
|---|---|---|
| `Play(fade, weight, speed)` | 0.1, 1, 1. Calling it on a playing track restarts it | [AnimationTrack](https://create.roblox.com/docs/reference/engine/classes/AnimationTrack) |
| `Stop(fade)` | 0.1. Do not use 0 on Motor6Ds with `MaxVelocity` 0: joints can freeze | same |
| `AdjustWeight(w, fade)` | 1, 0.1. Only blends tracks at the same priority | same |
| `AdjustSpeed(s)` | 0 pauses, negative plays backwards. `Speed` itself is read-only | same |
| `TimePosition` | Settable only while playing. Freeze a pose with `AdjustSpeed(0)` + `TimePosition` | same |
| `Length` | 0 until loaded. Check `Length > 0` before `GetTimeOfKeyframe` | same |
| `Ended` vs `Stopped` | `Stopped` fires on stop; `Ended` fires after the fade-out finishes | same |
| `DidLoop` | Can also fire at the end of a non-looped track. Do not rely on it there | same |
| `Looped` | Change while playing applies after the current cycle | same |
| `SetParameter / GetParameter / GetParameterDefaults` | New members for Animation Graphs (section 6) | same |

Rules that hold everywhere:
- Every `LoadAnimation` call makes a new track. Cache per Animator, clear on `CharacterRemoving`.
- The Animator must be created by the server. A client-made Animator does not replicate.
- Play your own character's tracks on the client. They replicate. NPC tracks replicate only when played on the server.
- `Animator.EvaluationThrottled` true means the pose was reused this frame. Skip procedural offsets that frame.

## 2. Priority and blending

Seven levels, highest first: **Action4 > Action3 > Action2 > Action > Movement > Idle > Core**. Default character animations play at Core. [AnimationTrack](https://create.roblox.com/docs/reference/engine/classes/AnimationTrack) · [Animation Editor](https://create.roblox.com/docs/animation/editor)

Blending is per joint. A higher priority wins only on the joints it keys. So **key only the joints you want to own.** An arms-and-torso slash at Action lets the walk legs show through.

| Clip type | Priority (starting point) | Fade in / out |
|---|---|---|
| Idle loops | Idle | 0.2 s |
| Walk, run, crouch, fall | Movement | 0.1–0.2 s |
| Attacks, jumps, dashes, one-shots | Action | 0.05–0.1 s |
| Hit reacts that must sit over attacks | Action2 | 0 (must read at once) |
| Cutscenes, forced poses | Action4 | as needed |

Walk/run crossfade at the same priority, with speed matched to stop foot sliding:

```lua
local a = math.clamp((speed - 8) / 8, 0, 1)
walk:AdjustWeight(1 - a, 0.15); run:AdjustWeight(a, 0.15)
walk:AdjustSpeed(speed / WALK_AUTHORED_SPEED)
```

Authored speed = stride length (studs per cycle) / cycle time. Measure it from the clip.

## 3. Timing in frames

The Roblox Animation Editor runs at **30 fps** by default; frame rate is changeable from the timeline menu. [Animation Editor](https://create.roblox.com/docs/animation/editor) Eclipse projects in this vault use 60 fps. Divide 60 fps counts by 2 for 30 fps.

| Action | Frames @60 | Seconds | Note |
|---|---|---|---|
| Light attack startup (player) | 4–8 | 0.07–0.13 | Must feel instant |
| Readable melee windup (generic) | 8–14 | 0.13–0.23 | A measured soulslike one-hand swing winds up about 0.2 s |
| Heavy attack startup | 12–24 | 0.2–0.4 | Pay back with damage |
| Strike / active | 4–8 | 0.07–0.13 | Fast into contact, no ease-in |
| Contact hold | 2–4 | 0.03–0.07 | Put the `Hit` marker here |
| Hit-stop (both sides) | 3–6 | 0.05–0.1 | In code: `AdjustSpeed(0)`, then restore |
| Recovery | 10–30 | 0.17–0.5 | The punish window |
| Enemy telegraph | ≥ 15–20 + buffer | ≥ 0.25–0.33 | Reaction time + input time + difficulty buffer |
| Light flinch | 10–20 | 0.17–0.33 | Snap away on frame 1–2 |
| Knockdown | 40–90 | 0.7–1.5 | Get-up is a separate clip |
| Dodge / roll | 20–36 | 0.33–0.6 | i-frames live in design data, not the clip |
| Walk cycle (2 steps) | 48–72 | 0.8–1.2 | 60 is the normal pace |
| Run cycle (2 steps) | 32–40 | 0.53–0.67 | Sprint 28–32 |
| Idle breathing loop | 120–240 | 2–4 | Offset arms 2–4 frames |

Combo rules:
- Each hit ends in a pose the next hit can start from.
- Open the cancel window with a `CancelOpen` marker at about 60% of recovery.
- Later hits get slightly longer windups. The finisher gets the longest windup, hit-stop and recovery.
- Never hard-code `task.wait(0.2)` for hit timing. Use markers, and give every combo state a timeout.

## 4. Posing and polish

Workflow: reference, then **blocking** (Constant/stepped keys, every track keyed on each key pose), then breakdowns, then **spline**, then polish, then an in-engine pass. Fix timing while still stepped; it is cheap there.

- Easing in the Roblox editor: Linear (default), Constant, CubicV2, Elastic, Bounce, each with In/Out/InOut. [Animation Editor](https://create.roblox.com/docs/animation/editor)
- Loops do not interpolate from the last key back to the first. Copy key 0 onto the last frame. [Animation Editor](https://create.roblox.com/docs/animation/editor)
- Overlap: arms trail the torso 1–2 frames, the head 1 frame after the arms, a weapon 1–2 frames after the hand.
- Push poses about 20–30% past realistic. Blocky characters read small on phones.
- No twinning: left and right never match exactly.
- Weight: a heavy object needs a struggle beat before it moves. A strong character overcomes it fast, with wider spacing.
- Check every pose from the gameplay camera (about 12 studs back, third person), not a side view.
- R6 has no elbows or knees. Sell bends with shoulder and hip rotation, torso lean and clean arcs.
- Do not key the HumanoidRootPart up or down. It fights the Humanoid. Move the RootJoint/Torso.

## 5. Markers drive the code

`AnimationTrack:GetMarkerReachedSignal(name)` fires at a `KeyframeMarker` and passes its optional string value. Markers with the same name on one keyframe each fire once. [Animation events](https://create.roblox.com/docs/animation/events)

| Marker | Use |
|---|---|
| `Hit` | Client requests a hit; the server validates with its own clock |
| `Trail` on/off | Weapon trail during active frames only |
| `CancelOpen`, `Recover`, `End` | Combo and cancel windows |
| `FootL` / `FootR` / `Footstep` | Dust and footstep sounds |
| `Grab` | Climb hand plants |

A marker is a cosmetic timeline cue. It never decides damage, rewards, a leak or a defeat. The server owns those and each client plays the matching effect.

## 6. Animation Graphs (new in 2026)

Animation Graphs left beta on **15 July 2026** and now run in live games. [Full release post](https://devforum.roblox.com/t/full-release-animation-graphs-create-complex-character-motion-visually/4739840)

- Open from the Avatar tab with a rig that has an Animator selected.
- Load and play a graph with `LoadAnimation` like any clip. Clips and graphs share one asset definition, so they swap in code.
- Drive it with `track:SetParameter("WalkSpeed", 16)`. Parameter types: Number, String, Boolean, Enum. Non-finite numbers become 0 with a warning. [AnimationTrack](https://create.roblox.com/docs/reference/engine/classes/AnimationTrack)
- Released nodes: Clip, Sequence, Random Sequence, Blend1D, Blend2D (with phase sync), Select, Priority Select, Mask, Over, Add, Subtract.
- Graphs and parameters replicate in both normal and Server Authority modes.
- Saving updates the Animate script's graph reference. Graph assets auto-publish with the game.
- Existing `LoadAnimation` scripts keep working. Custom humanoid rigs work alongside Adaptive Animation.

**State machines and Luau expressions are a separate Studio beta.** The release post links a "[Studio Beta] Introducing State Machines and Luau Expressions" topic. A third-party blog dates it 8 October 2026 and says it is Studio-only during beta (unverified). Do not ship a game that depends on state machines until that beta ends. [State machine docs](https://create.roblox.com/docs/animation/graph-editor-state-machine)

State machine transition values from the docs:

| Property | Value |
|---|---|
| Duration | default 0.15 s |
| Curve | Linear (default) or CubicV2 |
| Priority | 0–65,535; highest true expression wins; ties pick randomly |
| Wait For | Expression or Finished |
| From unset | an (Any) transition |
| EntryState | the state active when the graph starts |

Still missing (requested on the release thread, not announced): nested graphs, inertialization, a mirror node, marker-driven logic, IK nodes.

## 7. IKControl

Parent an `IKControl` to a Humanoid or AnimationController that has an Animator. Set `Type`, `ChainRoot`, `EndEffector`, `Target`. It overrides the animation from ChainRoot to EndEffector. [IKControl](https://create.roblox.com/docs/reference/engine/classes/IKControl)

| Property | Default | Note |
|---|---|---|
| `Type` | Transform / Position / Rotation / LookAt | LookAt for heads and turrets |
| `Enabled` | true | Use this to switch IK off |
| `Weight` | 1 | Clamped 0–1; blend with the authored pose |
| `SmoothTime` | 0.05 s | 0 disables smoothing |
| `Priority` | 0 | Higher solves later, so it can override |
| `Pole` | nil | Auto-bend works only for Hand+UpperArm and Foot+UpperLeg chains |
| `Offset`, `EndEffectorOffset` | identity | Target offsets |

- ChainRoot is the first part above the end effector, for example LeftUpperArm for LeftHand. Never the character root.
- Joint limits: add a HingeConstraint (elbow, knee) or a BallSocketConstraint with `LimitsEnabled` and `UpperAngle` about 80° (wrist, neck) on the joint's attachments.
- Foot planting: raycast down from each foot each frame, target `hit.Position + Vector3.yAxis * footHeight`, lower the pelvis by the larger drop, blend `Weight` to 0 in the air.
- Use authored animation for intent and timing. Use IK only for the final contact: hand to grip, foot to ground, head to target.
- One community report describes IK flipping or jitter after a Studio update (unverified). Gate live foot IK behind a quality setting.

## 8. Rigs and joints

| Rig | Joint | Status (2026) |
|---|---|---|
| R15 player character | Motor6D now; AnimationConstraint when `StarterPlayer.AvatarJointUpgrade` is Enabled | Phase 1 (Jan 2026): default Disabled. Phase 2, target H2 2026: default Enabled (breaking). Phase 3: property removed. Check your place |
| R6 | Motor6D | Not affected by the joint upgrade; no announced end date |
| Custom / creature | Motor6D or skinned `Bone` | Supported; Bone offsets do not replicate |

Source: [Avatar Joint Upgrade post](https://devforum.roblox.com/t/avatar-joint-upgrade-for-physically-simulated-character-movement-is-now-live/4298561)

What breaks after the joint upgrade:
- `IsA("Motor6D")` returns false. Use `FindFirstChildWhichIsA("AnimationConstraint")`.
- Setting `C0`, `C1`, `Part0` or `Part1` errors. Use the attachments.
- Only characters from the player spawn flow and HumanoidDescription are upgraded. Existing NPC models are not.
- Joints default to `IsKinematic = true`. Set false for physics-driven joints (ragdoll).
- Motor6D will be marked deprecated.

Other rig rules:
- Pose channels match by part name. Renaming a limb breaks playback.
- Motor6D rigs: pick the stationary root and check it becomes `AssemblyRootPart`. `PrimaryPart` does not set it.
- Skinned meshes: frozen bone transforms, root at (0,0,0), at most 4 bone influences per vertex, no root-bone influence. [Mesh specs](https://create.roblox.com/docs/art/modeling/specifications)
- **Adaptive Animation** lets a custom humanoid play any R15 clip. It needs at least 15 joints mapped to the standard skeleton, a `HumanoidRigDescription`, a `DigitsRigDescription` per hand, and a T-pose baseline. [Adaptive Animation](https://create.roblox.com/docs/characters/adaptive-animation) The docs page does not say beta or released; a full release in July 2026 is reported but unverified.
- **Avatar Auto-Setup** rigs, skins, cages and partitions a body model with an R15 armature. It keeps an existing R15-compatible rig and replaces one that is not. [Avatar setup](https://create.roblox.com/docs/avatar-setup)
- Creatures: give them their own rig and clip set unless there is a clear reason to map to the humanoid skeleton.
- R6 games cannot use MeshPart heads and some newer accessories; only "R15 Only" games get them (third-party report, unverified).

## 9. Clip formats and publishing

- KeyframeSequence: the editor saves it under `AnimSaves` in ServerStorage. It does not replicate.
- CurveAnimation: per-joint Position and Rotation curves; FloatCurves for face controls. Opening the Curve Editor converts the clip. Pick the rotation type first; Euler conversion cannot be undone.
- `AnimationClipProvider:RegisterAnimationClip` IDs **work only in Studio**. Live, other players see defaults. Upload every clip. [AnimationClipProvider](https://create.roblox.com/docs/reference/engine/classes/AnimationClipProvider)
- `GetClipEvaluatorAsync(id)` samples poses without an Animator (hitbox previews). It yields; wrap in pcall. `GetAnimationClip` and `KeyframeSequenceProvider` are deprecated.
- Publish under the experience owner. For a group game, Creator = the group. Share with other experiences through the asset's Permissions. Never invent IDs.
- Replacing defaults: on `CharacterAppearanceLoaded`, stop all tracks and set the IDs under `character.Animate` (`run.RunAnim`, `walk.WalkAnim`, `jump.JumpAnim`, `idle.Animation1/2`, `fall.FallAnim`, `swim.Swim`, `swimidle.SwimIdle`, `climb.ClimbAnim`). Name the final keyframe `End` (case-sensitive).

## 10. Animation under Server Authority

Server Authority reached full release on 9 July 2026. It is opt-in: set `Workspace.AuthorityMode = Server`. [Release post](https://devforum.roblox.com/t/full-release-ship-fair-and-competitive-games-with-server-authority/4727993) · [Docs](https://create.roblox.com/docs/projects/server-authority)

- Limit: **8 actively playing tracks per Animator.**
- Do not cache `AnimationTrack` references across frames. Rollbacks can replace them. Look up with `GetTrackByAnimationId()` each frame.
- `Play`, `Stop` and `AdjustSpeed` have simulation access and can run in `BindToSimulation`.
- Play effects and sounds from `RenderStepped`, reading simulation results, so mispredicted effects can be hidden.
- The default Animate script does not support custom emotes, mood logic or strafing animations in this mode.

## 11. NPCs and crowds

Two valid modes. Pick one per game, never mix by accident:
1. **Server-played tracks.** One shared playback path. Costs server work and replication.
2. **Client-local tracks.** The server replicates state (moving, hit, defeated); each client plays its own tracks. Allows distance culling. Use for large crowds like tower defense waves.

Either way, the server state is the truth. Drive locomotion rate from server speed: `rate = effectiveSpeed / authoredSpeed`, clamped. Stop tracks and disconnect marker listeners on defeat, despawn, round reset and stream-out.

## 12. Self-check before export

- [ ] Every pose reads from the gameplay camera. Arcs are clean. No twinning.
- [ ] Only the needed joints are keyed; priority is set.
- [ ] Markers present and named; loops seamless (key 0 copied to the end).
- [ ] Feet do not slide; the weapon reaches the target on `Hit`.
- [ ] Tested with two clients (replication), on a phone, at 30 fps.
- [ ] Clip uploaded and its real ID is in the registry.

## What changed / what's new in 2025-2026

- **Animation Graphs full release (15 July 2026).** Blend spaces, masks and additive layers now run in live games and replicate. New `SetParameter` / `GetParameter` / `GetParameterDefaults` on AnimationTrack.
- **State machines and Luau expressions** are a separate Studio beta (late 2026, exact date unverified). Not safe to ship yet.
- **Avatar Joint Upgrade (Jan 2026 live, Phase 1).** R15 joints become AnimationConstraints when enabled. Default flips to Enabled in Phase 2 (target H2 2026). Motor6D code paths break.
- **Server Authority full release (9 July 2026).** 8 playing tracks per Animator; look tracks up each frame.
- **Adaptive Animation** for custom humanoids playing R15 clips (studio beta, then a reported July 2026 release; unverified).
- **Avatar Auto-Setup** is in production; docs updated mid-2026.
- `AnimationClipProvider` async methods replace the deprecated sync ones.

## Where the older notes disagreed

| Topic | Older claim | Which is right |
|---|---|---|
| AnimationConstraint default | "Default for new places" ([[roblox-animation-api]]) | Wrong as of the Jan 2026 post: Phase 1 default is Disabled. Phase 2 (target H2 2026) makes it default. Check the property in your place |
| Graph Editor status | "No ship or beta date" ([[roblox-animation-api]]) | Outdated. Graphs: full release 15 July 2026. State machines: still Studio beta |
| OneShotNode, StateMachineNode, generated Animate script | Listed as available ([[roblox-animation-api]]) | Not in the full-release node list. State machine is beta; OneShot and the "Create Animate script" generator are unverified |
| Windup length | 4–7 frames @30 ([[Posing Anticipation and Timing]]) vs 4–8 @60 ([[animation-craft]]) | Both. The first is a generic readable swing (0.13–0.23 s); the second is a snappy player light attack. Enemies need longer |
| Linear easing | "Never use Linear" ([[Eclipse Animation Prompt]]) vs "Linear for constant motion" ([[Posing Anticipation and Timing]]) | Avoid Linear on body keys after blocking. Linear is fine for mechanical, constant motion |
| Turning IK off | "Blend Weight down" vs "use Enabled, not weight 0" | Do both: fade Weight to 0, then set `Enabled = false` |
| Hit react priority | Action2 ([[animation-craft]]) vs Action ([[Toy Room TD Enemy Animation and Movement Sync]]) | Action2 when it must override attacks; Action is enough over plain locomotion |
| Eclipse resets clips to looped Action | Found in vault tests | Not documented by Roblox (unverified). Re-assert `Priority` and `Looped` in code each play anyway |

## Go deeper

- [[roblox-animation-api]] — full API notes, replacement of default animations, production patterns
- [[animation-craft]] — 12 principles, weight, cycles, learning path
- [[Posing Anticipation and Timing]] — attack pose recipe at 30 fps
- [[Eclipse Animation Prompt]] — R6 Eclipse workflow prompt
- [[Procedural Animation with IKControl]] — IK basics
- [[Custom Character and Creature Rigs]] — rig planning and import
- [[11-Movement-and-Animation]] — soulslike markers, IK gaits, publishing gap
- [[Toy Room TD Enemy Animation and Movement Sync]] — NPC state-to-animation contract
- [[Movement Systems Guide (2026)]] — movement physics that these clips sit on
