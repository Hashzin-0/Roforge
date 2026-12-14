---
tags: [roblox, workflow, tower-defense, animation, enemy-ai]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/Animator
  - https://create.roblox.com/docs/reference/engine/classes/AnimationTrack
  - https://create.roblox.com/docs/reference/engine/classes/AnimationController
  - https://create.roblox.com/docs/reference/engine/enums/AnimationPriority
  - https://create.roblox.com/docs/animation/editor
  - https://create.roblox.com/docs/animation/events
  - https://create.roblox.com/docs/performance-optimization/improve
---
# Workflow - Author and Verify Toy Room TD Enemy Animations

## Goal

Plan, author or import, and verify a readable animation set tied to server movement states for all five Toy Room TD enemy roles. This workflow is for a later authorized asset and Studio phase; it was not run during the research pass.

## Tools

- Roblox Studio Animation Editor and the versioned target place
- Blender only if the confirmed rig/clip workflow needs it
- [[Toy Room TD Enemy Animation and Movement Sync]], [[Custom Character and Creature Rigs]], and [[Toy Room TD Fixed-Lane Enemy Movement]]
- [[Toy Room TD Enemy Silhouette and Geometry Recipes]] for proposed bounds, pivots, and part/MeshPart tradeoffs
- [[Toy Room TD Test Matrix]] and [[Roblox Playtest and Tuning Run Log Template]]
- MicroProfiler, multi-client testing, and named target devices/graphics settings

## Steps

1. Confirm enemy model revisions, visual bounds/silhouette candidate, rig decisions, movement-state names, movement speeds, server/client animation mode, and asset ownership requirements.
   - **Done when:** each of the five enemy IDs has a named source model/rig, recorded outer dimensions and bottom-center pivot, movement contract, and approved animation mode before detailed clips are created.
2. Build and verify each root, visible model, separate collision proxy if needed, Motor6D/Bone hierarchy, pivot, facing direction, and `Animator` or `AnimationController` structure.
   - **Done when:** Studio recognizes the intended rig, the root and visual bounds match the selected candidate, and the locomotion pose deforms without clipping or floor penetration.
3. Create a concise clip list for spawn, locomotion, turn, hit, terminal defeat/leak, and any optional idle or telegraph; mark shared clips and target-only clips.
   - **Done when:** every planned clip maps to one state-table row, with one-shot/loop behavior, affected joints, priority, and interruption policy recorded.
4. Author or import loopable locomotion and terminal clips; verify loop seam, foot/wheel/body contact, facing, and silhouette at target camera scale.
   - **Done when:** each clip plays on its actual target rig with clean joins and clear action at gameplay distance, and all mismatches are resolved or recorded.
5. Implement one state-driven animation controller and cache `AnimationTrack`s rather than loading a new track for every state update.
   - **Done when:** repeated state transitions reuse expected tracks, stop/fade outgoing tracks, and never leave two conflicting full-body loops playing.
6. Connect `Moving`, `Turning`, slow, hit, defeated, leaked, and idle state to local presentation; derive locomotion rate from current server speed and the authored clip reference.
   - **Done when:** recorded server movement states consistently select the right visual response, and animation timing changes do not affect route distance or combat outcomes.
7. Implement the chosen server-replicated or client-local NPC animation mode; ensure a local animation marker is used only for sound/VFX and clean marker listeners on every terminal/despawn path.
   - **Done when:** two clients observe the intended state with no stale track, duplicated callback, or marker-authorized gameplay action after transitions and cleanup.
8. Compare the animation modes at the densest wave and measure server animation work, client `stepAnimation`, network replication, and visible quality at near/far distances.
   - **Done when:** captures record the same build, enemy count, device/graphics level, profile evidence, and an explicit mode decision without assuming a universal threshold.
9. Run TD-ANIM cases across all enemy roles, speed modifiers, route turns, hit interruptions, terminal outcomes, and multi-client/low-quality presentation.
   - **Done when:** each executed case has a reproducible animation/model revision, state transition, speed, client/server mode, expected/actual result, and capture.
10. Update the asset manifest, target cutlist, decision register, and test matrix; leave unexecuted cases planned/unrun.
   - **Done when:** animation IDs, rig compatibility, ownership/provenance, measured results, remaining failures, and unrun cases are all recorded accurately.

## Quality checks

- Every locomotion track follows current server movement state and does not own route progress.
- Every terminal state stops motion loops and cannot resume through a late track callback.
- Slow changes adjust only visual cycle according to the chosen animation mode; speed/route data still come from server state.
- Priority/blending preserves the role silhouette and avoids hit/turn clips masking important movement or HUD cues.
- Animation markers can play only presentation effects; hit damage, leak loss, and reward transitions remain server decisions.
- Peak-wave frame and replication cost are measured on named clients, with distant/low-quality behavior included.

## Pitfalls

- Expecting a locally created NPC Animator or a client-started NPC track to replicate to the server and other clients.
- Starting every NPC track on the server without measuring `stepAnimation` and replication cost.
- Using a marker at the end of a defeat/leak clip to decide whether the gameplay terminal state occurred.
- Loading fresh tracks on every state/speed update instead of caching and reusing the expected animation tracks.
- Treating a lower playback speed as a server movement speed change, or letting playback markers advance the waypoint.
- Letting a full-body hit track hide locomotion for a long time or allowing a stopped terminal track to resume after despawn.
- Importing a clip to a different rig revision or trusting Blender playback as proof of Studio timing/deformation.

## Lessons from tests

**Back:** [[Workflow Index]]
