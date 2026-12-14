---
tags: [workflow, roblox, vfx, particles, effect]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/effects/particle-emitters
  - https://create.roblox.com/docs/effects/beams
  - https://create.roblox.com/docs/effects/trails
  - https://create.roblox.com/docs/reference/engine/classes/Attachment
  - https://create.roblox.com/docs/environment/lighting
  - https://create.roblox.com/docs/reference/engine/enums/QualityLevel
---
# Workflow - Build a Layered Roblox VFX Asset

## Goal

Create a readable, reusable effect from Roblox-native emitters, beams, and trails, then verify it at gameplay size and supported graphics quality.

## Tools

- Roblox Studio
- Particle texture PNG, optional flipbook sheet
- Attachments placed on the relevant weapon, character, projectile, or world object
- Target camera and a low-graphics/mobile test setup
- [[VFX Preview Stage and Capture Recipes]] for fixed stage/camera and evidence labels

## Steps

1. Write the event, effect duration, camera distance, and gameplay meaning. **Done when:** the effect has one clear job and a known start/end trigger.
2. Choose a visual stack: flash or core, shape layer, particles, and optional beam/trail. **Done when:** every layer has a separate purpose and removal order.
3. Add and name Attachments at the exact spawn or path points. **Done when:** their positions and orientations are visible and correct with Show Constraint Details.
4. Build each layer with the smallest suitable object type: ParticleEmitter for billboards, Beam for a connection between two points, Trail for a moving path. **Done when:** all layers render at the right positions while the parent moves.
5. Tune lifetime, rate/burst count, size, transparency, width, color, and motion. **Done when:** the effect has a clear first frame, peak, and fade without obscuring gameplay.
6. Trigger it through the actual gameplay event and stop or clear it according to the intended visual. **Done when:** the effect does not appear early, repeat accidentally, or linger after cleanup.
7. Use [[VFX Preview Stage and Capture Recipes]] to capture a fixed-camera edit preview against light and dark backgrounds, then inspect front, side, and gameplay angles. **Done when:** the image is labeled as a static preview and the effect's placement, direction, and silhouette can be compared to the saved camera values.
8. Trigger the real event in Play mode and inspect first appearance, peak, fade, repeated use, and cleanup. **Done when:** a timing capture or time-stamped sequence covers the event and the attachment/effect returns to its intended idle state without stale segments.
9. Inspect low and high graphics quality and supported mobile hardware, including the busiest expected repeated-effect moment. **Done when:** captures include build/device/quality and measured frame or memory observations; an emulated viewport is labeled as layout-only evidence.
10. Record values, asset IDs, source event, camera, quality, evidence label, and unresolved issues in the effect note or manifest. **Done when:** another builder can reproduce the effect and distinguish proposals, static screenshots, Play timing, and device results.

## Quality checks

- Attachment anchors are placed on the correct instance and follow it.
- `ParticleEmitter` bursts use `Emit()` or a short enabled window; continuous effects use a measured Rate.
- `Beam` has two distinct workspace Attachments; `Trail` has two width-defining Attachments.
- Color, transparency, and texture still read against both light and dark environments.
- Every capture identifies Edit vs Play, camera view, build, quality level, and actual device when applicable.
- Static captures are not described as timing, authority, cleanup, or performance evidence.
- Visual feedback does not hide targets, UI, or interaction points.

## Pitfalls

- `Enabled = false` does not clear already-emitted particles; use `Clear()` only for immediate removal.
- Particle size and overlapping transparent layers increase GPU fill cost.
- A Beam is a 2D projection and may disappear from edge-on angles unless `FaceCamera` is set.
- Trail width follows Attachment spacing, not the parent part's full width.
- Flipbook frames can bleed into adjacent cells without transparent gutters.

## Lessons from tests
From Test 006 - Sky Dive Ultimate VFX (3 rounds; rounds 1 and 2 rejected as "low quality" / "low AI quality"):
- **Use real layers:** use ParticleEmitters, Beams and Trails, not Parts moved by code. Round 1 had zero emitters.
- **Textures are the look.**
  - Built-in rbxasset particle textures and procedural numpy shapes (gaussian dots, perfect rings, symmetric stars, single frames) read as cheap or AI-made.
  - Draw the key shapes as toon art with `codex-ui-image` DESIGN mode (white and grey on black, hard cel edges).
  - Then script 1024 Grid4x4 flipbooks with grow → tear → specks.
- **Pair every glow with a black ink twin** (same sheet, LightEmission 0, ZOffset −0.3, Lifetime +0.05).
- **Never leave a Beam untextured;** it renders as a flat paper strip.
- **Use a bolt sheet on one billboard** for lightning, not chained segments.
- **Use low-poly rock meshes** reused at several sizes, not boxes.
- **Keep value contrast:** no flat screen or floor tint. Use local light pools, a vignetted backdrop, and multiply-tint plus contrast.
- **Drive everything from one clock with `setTimeScale(0)`.** Capture frozen frames at the reference video's timestamps from the scripted camera and the player camera, side by side. This check found every round's problems.
- **Sample the palette from the video.**


**Back:** [[Workflow Index]]
