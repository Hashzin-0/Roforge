---
tags: [roblox, workflow, obby, course-design, checkpoint, testing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/resources/templates
  - https://create.roblox.com/docs/tutorials/curriculums/building
  - https://create.roblox.com/docs/reference/engine/classes/SpawnLocation
  - https://create.roblox.com/docs/scripting/security/security-tactics
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/production/game-design/onboarding
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/production/analytics/custom-events
  - https://create.roblox.com/docs/studio/testing-modes
---
# Workflow - Build and Verify a Roblox Obby

## Goal

Build one readable obstacle course and verify movement learning, checkpoints, retries, route fairness, completion, and cross-device play. Use [[Obbies]] and [[Obby Test Matrix]]. Stage, timing, and checkpoint values remain hypotheses until playtested.

## Tools

- Roblox Studio server/client, multi-client, device, and controller testing modes
- [[Obbies]], [[Obby Test Matrix]], [[Obby Difficulty Curves and Checkpoint Spacing]]
- [[Roblox Scale Collision and Interaction Readability]], [[Workflow - Greybox and Validate a Roblox Map]]
- [[Workflow - Verify Gamepad UI Navigation]], [[Workflow - Self-Check a Roblox Build]]
- Output, screenshots, attempt/checkpoint log, build revision, and target decision register

## Steps

1. **Choose the course format.** Select linear, branching, tower, time trial, or co-op and define the first-session goal. **Done when:** the route objective, control set, and open choices are recorded.
2. **Greybox the route.** Mark safe landings, hazard edges, moving parts, landmarks, start, checkpoints, finish, and fall recovery. **Done when:** the whole course is navigable from the intended avatar/camera before decoration.
3. **Teach and vary skills.** Introduce one movement demand, repeat with a small variation, then combine familiar demands. **Done when:** every obstacle can be explained by the skill it tests and the cue is visible before the jump.
4. **Set checkpoint state.** Define stable CourseId/revision, StageIds, ordered gates, accepted progress, respawn transform, and reset result. **Done when:** each valid, missed, duplicate, stale, and skipped gate has one expected server response.
5. **Validate completion and records.** Define finish eligibility, time source, branch credit, skip policy, and reward identity. **Done when:** client time/stage claims cannot create a leaderboard result or reward.
6. **Tune collision and retry cost.** Play the course with the actual avatar scale and camera on each device; record attempts, falls, respawn position, and replay time. **Done when:** hard sections teach a skill and failure returns to fair progress without hidden geometry.
7. **Build the screen path.** Add course select, controls, stage/checkpoint HUD, fall/retry, pause/exit, finish/results, and co-op or spectator rules. **Done when:** the next action, saved progress, and outcome stay readable without audio or color alone.
8. **Check device and accessibility behavior.** Test touch, desktop, controller focus, safe areas, text scale, contrast, reduced motion, and muted audio. **Done when:** each input profile can finish the first section and operate menus without an inaccessible action.
9. **Run OBBY cases and inspect analytics.** Execute checkpoint, route-skip, retry, finish, and device cases; inspect custom events only in a supported published test. **Done when:** every case records build revision, mode, evidence, result, and unrun status accurately.
10. **Tune the next course iteration.** Compare player feedback and funnel/retry/completion data by course revision. **Done when:** one changed variable has a measured reason and the next playtest question is recorded.

## Quality checks

- Course, stage, checkpoint, attempt, completion, and reward share stable identities.
- Every hazard and landing can be read from the intended camera and the intended device.
- The checkpoint saves only validated progress and respawns on a safe platform.
- Optional branches rejoin intentionally and do not create a false completion.
- Result and leaderboard time use server-accepted completion evidence.
- Retry, exit, skip, co-op, disconnect, and late-join policies are visible and tested.
- The course introduces skills before combining them and varies replay cost deliberately.
- Cases remain planned/unrun until recorded evidence exists.

## Pitfalls

- Treating the Classic Obby template as a complete progression or per-player checkpoint system.
- Making a jump depend on an invisible collision edge, camera trick, or single pixel-sized landing.
- Moving checkpoints based only on creator intuition instead of repeat/fall evidence.
- Letting a touch event or client timer award a stage that the player skipped.
- Allowing a paid skip to count as an earned time trial or completion result without disclosure.
- Hiding the next landing behind decoration or camera motion.
- Tuning on keyboard and assuming the same jump works on touch and controller.
- Adding more stages before measuring whether players understand the current route.

## Lessons from tests

**Back:** [[Workflow Index]]

