---
tags: [roblox, workflow, tower-defense, lighting, device-check]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/environment/lighting
  - https://create.roblox.com/docs/environment/atmosphere
  - https://create.roblox.com/docs/environment/skybox
  - https://create.roblox.com/docs/environment/post-processing-effects
  - https://create.roblox.com/docs/effects/light-sources
  - https://create.roblox.com/docs/reference/engine/enums/QualityLevel
  - https://create.roblox.com/docs/performance-optimization/improve
---
# Workflow - Build and Verify Toy Room TD Lighting

## Goal

Set up and evaluate the toy-room tower-defense lighting so players can read the path, towers, enemies, and HUD across the board and on lower graphics settings. This is a future-use workflow; the current phase does not edit Studio scenes.

## Tools

- [[Toy Room TD Lighting and Playmat Readability]]
- [[Sunny Cartoon Lighting Preset]] and [[Lighting Performance and Device Checks]]
- [[Toy Room TD Material Palette and PBR Transfer]]
- [[Toy Room Tower Defense Target]] and [[Toy Room TD Test Matrix]]
- A built target place and named mobile/device profiles, used only in a later authorized test pass

## Steps

1. **Fix the evaluation view.** Record the default camera and three comparison points: start, busiest lane turn, and objective. **Done when:** the exact camera transform, viewport, and gameplay area appear in the run notes.
2. **Set the global baseline.** Apply the target note's proposed `LightingStyle`, `ClockTime`, brightness, exposure, ambient, and shadow values. **Done when:** the base scene is captured with all Atmosphere, local lights, and post effects removed.
3. **Check the route and objective.** Inspect lane edges, build pads, tower bases, objective silhouette, and UI in the baseline capture. **Done when:** no core path or objective boundary depends on a dark/light gradient alone.
4. **Add atmosphere only if needed.** If distant room landmarks look flat, add the proposed low-strength Atmosphere and change one property at a time. **Done when:** distant depth improves without hiding any enemy, route marker, or placement pad; otherwise record that no Atmosphere is used.
5. **Add a sky or local lamp only for a visible scene reason.** Use a Sky only when the camera sees the window/sky; add a small number of local lights for authored lamp focal points. **Done when:** the source has a named role and the view stays readable with that source disabled.
6. **Compare post-processing.** Capture the ungraded baseline, then test only the optional low color-correction values. **Done when:** the change helps the proposed palette without reducing color separation or hiding the default/ungraded result.
7. **Test tower and enemy visibility.** Capture the four towers, smallest enemy, boss, health indicators, range ring, and wave controls at near/mid/far route points. **Done when:** all critical units and controls are readable in standard play without relying on color alone.
8. **Run graphics-quality and device checks.** Test the same high-overlap waves on high and low graphics settings and a named mobile device. **Done when:** the run log includes build revision, device, quality, frame observation/profile, screenshots, and any missing shadows/effects.
9. **Measure changes one at a time.** If shadow, light, or post-effect costs appear, change only one property group and recapture the same views. **Done when:** every accepted change has before/after evidence and a recorded reason.
10. **Update the target record.** Copy measured values and unresolved issues into the decision register, target note, test matrix, and build log. **Done when:** verified values are clearly separated from proposed defaults and all unrun cases remain marked unrun.

## Quality checks

- The lane, legal pads, enemy silhouettes, objective, health, currency, and next-wave controls remain visible in the default view.
- The scene is readable with no Atmosphere and no post effects.
- Optional lights and effects have a named purpose and are evaluated on the densest wave.
- High/low graphics and device-specific differences are captured rather than inferred from the Studio viewport.
- Every accepted value has a build revision and evidence; proposed seeds remain labeled until then.

## Pitfalls

- Using haze or color grading to conceal a weak palette or unclear lane.
- Assuming the Sky lights the room or that an Atmosphere improves every indoor map.
- Adding lamps/lights to many small toys and increasing overlap without measuring.
- Relying on soft shadows that may change at different graphics levels.
- Testing only the empty playmat instead of the busy wave with enemies, projectiles, and HUD effects.
- Calling proposed numeric settings a verified preset before testing mobile and low quality.

## Lessons from tests

**Back:** [[Workflow Index]]
