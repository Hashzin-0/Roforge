---
tags: [roblox, tower-defense, enemy-animation, npc, movement, replication]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/Animator
  - https://create.roblox.com/docs/reference/engine/classes/AnimationTrack
  - https://create.roblox.com/docs/reference/engine/classes/AnimationController
  - https://create.roblox.com/docs/reference/engine/enums/AnimationPriority
  - https://create.roblox.com/docs/animation/editor
  - https://create.roblox.com/docs/animation/events
  - https://create.roblox.com/docs/performance-optimization/improve
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
---
> [!tip] Updated guide: [[Animation Guide (2026)]]
# Toy Room TD Enemy Animation and Movement Sync

This is proposed animation direction for the enemy roster in [[Toy Room Tower Defense Target]] and [[Toy Room TD Asset Cutlist]]. It connects the fixed-lane state in [[Toy Room TD Fixed-Lane Enemy Movement]] to client-visible animation. The vault contains no target animation assets or measured playback. Rig, clip, priority, blend, and speed settings below are untested art and implementation choices.

## Rig and clip proposal by enemy

Pick rig complexity to fit the silhouette and role, not a uniform Humanoid assumption. Roblox supports Motor6D rigs, skinned meshes/Bones, and an AnimationController/Animator for a model; Studio's Animation Editor authors clips on supported rigs. [Custom character and creature rigs](https://create.roblox.com/docs/animation/editor) · [AnimationController](https://create.roblox.com/docs/reference/engine/classes/AnimationController)

| Target enemy | Proposed rig approach | Minimum useful clips/cues | Motion and readability checks |
|---|---|---|---|
| Wind-up beetle | Compact custom creature rig with a few body/leg joints | Spawn/settle, looping crawl, optional bend turn, hit, defeated, leaked | Leg cycle reads at the smallest enemy size; feet stay near the playmat; the shell keeps a clear silhouette during a turn. |
| Toy race car | Lightweight body model with only wheel/body joints that materially improve motion | Spawn/roll-in, looping roll, optional wheel/lean turn, hit, defeated, leaked | Wheel cycle follows the selected speed policy; body remains readable at corners; do not add a Humanoid solely to animate the car. |
| Tin soldier | Simple Motor6D creature rig or compatible humanoid, chosen after the model blockout | Spawn, looping march, turn, hit/stagger, defeated, leaked | Boots contact the floor; march does not look faster than route speed; hit reaction does not hide its larger health role. |
| Jack swarm unit | Minimal small rig or procedural visual, depending on the final model | Spawn/pop, loop/roll/bounce, defeat | Units remain countable and separated; avoid per-unit rig complexity that makes the densest wave unreadable or costly. |
| Plush boss | Custom larger rig with a restrained number of joints | Spawn/arrival, slow locomotion, turn, hit, defeated, leaked, optional authored telegraph | The boss health/status remains visible; body motion and any telegraph do not cover the objective or lane. A telegraph is presentation, not its gameplay outcome. |

These are asset plans, not a reference match. The target cutlist's enemy IDs and modeled shapes should be finalized before detailed clips are authored. For rig options and Studio checks, see [[Custom Character and Creature Rigs]] and [[Workflow - Prepare a Roblox Character Animation Rig]].

## State-to-animation contract

The server movement/combat record owns the semantic state. Each client may present that state with local animation tracks, but no local track or marker decides speed, damage, defeat, leak, reward, or wave completion. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

| Server state or modifier | Proposed visual response | Track guidance (starting point; untested) | Exit/interruption rule |
|---|---|---|---|
| `Spawning` | Short enter/settle pose while the wave director releases the enemy | One-shot `Action` or `Movement` priority based on which joints it uses | Begin route locomotion only when the server movement state says `Moving`; skipped animation cannot delay or authorize spawn. |
| `Moving` | Enemy-specific continuous walk/crawl/march/roll loop | Looping `Movement` priority; drive playback speed from the server's effective route speed on each client | Continue until the server state changes; do not reset route distance when animation loops. |
| `Turning` | Blend facing/body motion toward the next route segment; use a custom turn pose only if the silhouette needs it | Short `Action` overlay or authored locomotion blend; map's polyline/corner behavior remains a separate movement choice | New heading comes from the server route segment; the clip cannot change waypoint or progress. |
| Slow modifier while `Moving` | Keep the locomotion loop active at a reduced cycle speed; optional small bubble/status cue | Derive a proposed track rate from effective speed divided by the clip's authored reference speed; visually cap/tune it after tests | Expiry restores the normal locomotion rate from base movement state. Slow state does not replace or freeze the route state unless the server policy is an explicit stun. |
| `Hit` | Brief recoil/flinch without stopping the lane | Blend a short `Action` track over `Movement`; avoid a long full-body override for routine damage | Return to the current movement loop when the hit track ends or is interrupted; health remains server-owned. |
| `Defeated` | Distinct defeat response | One-shot terminal track above locomotion priority; client may play particles/sound | Stop locomotion and remove the enemy from targets using server state. A local animation end does not grant a reward. |
| `Leaked` | Distinct goal/contact cue or shared terminal pose with a distinct UI/VFX event | One-shot terminal track; may be visually shared with defeat only if the state/event stays distinguishable | Stop movement and process objective loss once on the server. A marker cannot apply the loss. |
| `Idle` | Only for staged spawn, menu, or waiting states where the enemy truly stops | Looping `Idle` priority | Do not play idle over live route motion; cross-fade back when server movement resumes. |

Roblox uses priorities from `Action4` down to `Core`; locomotion is commonly assigned `Movement`, idle `Idle`, and action clips a higher priority. Priorities blend per joint, so a full-body hit clip can hide the legs if it keys every joint. Choose the minimum priority and affected joints that fit each target rig, then test overlap. Looping must be authored to join its end pose to its start pose; changing a runtime loop flag alone does not fix a visible seam. [Animation priority](https://create.roblox.com/docs/reference/engine/enums/AnimationPriority) · [Animation Editor](https://create.roblox.com/docs/animation/editor) · [AnimationTrack](https://create.roblox.com/docs/reference/engine/classes/AnimationTrack)

For a looping movement clip, Roblox's `AnimationTrack:AdjustSpeed()` changes playback speed; `AnimationTrack.Speed` is read-only. A proposed first comparison is `trackRate = effectiveMoveSpeed / authoredReferenceSpeed`, clamped to a visually reviewed range. The ratio and clamp have not been selected. Animation speed is a visual cue and must not feed back into canonical route progress. Reuse/preload tracks instead of calling `Animator:LoadAnimation()` on every transition; Roblox notes each call creates a new track. [AnimationTrack](https://create.roblox.com/docs/reference/engine/classes/AnimationTrack) · [Animator](https://create.roblox.com/docs/reference/engine/classes/Animator)

## Choose where NPC tracks run

Use one of two explicit presentation modes; do not mix them accidentally:

1. **Server-played replicated tracks:** the `Animator` must be created on the server and replicated. For an NPC (an Animator outside a player's character), animation tracks must be loaded and started on the server to replicate to clients. This gives a shared engine-playback path, but server-simulated NPC animations are extra server/replication work.
2. **Client-local visual tracks:** the server replicates enemy identity, movement, speed modifier, and terminal state; each client starts its own visual tracks from those states. A locally created Animator/track does not replicate, which is intentional in this mode. It can reduce server animation work and allow distance/visibility-based animation culling, as Roblox's performance guide suggests for large NPC counts. Every client must derive the same semantic state while being allowed to render different animation detail.

For the proposed TD roster, compare both modes under the densest configured wave. Do not assert a universal NPC or animation threshold. The server route state remains canonical in either mode; clients may interpolate animation, sound, and particles but cannot report the authoritative end of a clip as proof of a hit or leak. [Animator replication](https://create.roblox.com/docs/reference/engine/classes/Animator) · [Improve performance](https://create.roblox.com/docs/performance-optimization/improve)

## Animation markers and cleanup

Use marker names such as `Footstep`, `WheelTick`, `Impact`, or `DefeatCue` only for local cosmetic timing. `AnimationTrack:GetMarkerReachedSignal()` exposes a marker and optional string parameter during playback; the event marker is a timeline cue, not a server gameplay transaction. For an authoritative hit, leak, or reward, consume the server event/state and let each client play its corresponding effect. [Animation events](https://create.roblox.com/docs/animation/events) · [[Animation Events for VFX and Sound]]

Cache clips by enemy rig and animation ID. On a transition, cross-fade the outgoing loop, play the new track once, and keep its callbacks tied to the current enemy generation/state. On `Defeated`, `Leaked`, model despawn, round reset, or streamed-out presentation, stop tracks and disconnect marker listeners. Re-entry uses the latest server state, not a replayed stale marker. `AnimationTrack:Stop(fadeTime)` provides a fade-out; `Stopped` and `Ended` differ when a fade is still affecting the rig. [AnimationTrack](https://create.roblox.com/docs/reference/engine/classes/AnimationTrack)

## Planned verification

Add planned, unrun cases to [[Toy Room TD Test Matrix]] before authoring or importing target animations:

- Review each proposed enemy rig and key silhouette at the normal gameplay camera, close inspection, and smallest screen size.
- Play every state transition in the table, including slow-in/slow-out, turn, hit interruption, defeat, and leak; verify no stale loop resumes.
- Compare locomotion at each proposed effective speed and corner; route distance and leak state must remain unchanged by animation speed/markers.
- Compare server-replicated and client-local playback under the busiest wave, two clients, late load, and nearby/far visual culling; profile `stepAnimation`, server work, and visual quality.
- Verify marker sounds/VFX fire once for presentation and never cause damage, reward, leak, or wave state.
- Confirm defeat and leak look distinct in the objective/health HUD context and remain readable at low graphics quality.

All target rigs, clips, animation IDs, performance figures, and TD-ANIM test results remain unbuilt/unmeasured. Follow [[Workflow - Author and Verify Toy Room TD Enemy Animations]] in a later authorized asset/Studio phase.

**Back:** [[Game Systems Index]]
