---
tags: [roblox, maps, fps, port, props, rope, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/RopeConstraint
  - https://create.roblox.com/docs/reference/engine/classes/Constraint
  - https://create.roblox.com/docs/reference/engine/classes/Attachment
  - https://create.roblox.com/docs/physics/mover-constraints
  - https://create.roblox.com/docs/performance-optimization/improve
---
# FPS Port Mooring Line Recipes

Test 004 v7–v8 records mooring lines sagging from ship bitts to quay bollards, but it gives no rope thickness, slack, material, curve points, or collision settings. The recipes below are proposed static and dynamic options; they do not reconstruct the Blender asset or decide whether the ship is playable. See [[FPS Port Container Ship Silhouette Recipe]] and [[FPS Port Water Surface and Quay Recipe]] for the related hull and water envelopes.

## Option A — static mesh for background rope

Choose this option for a fixed ship silhouette. It gives a predictable curve, has no simulated joints, and can be exported with a rope prop mesh. All numbers below are proposals.

### Curve profile

Use a local line frame with the ship bitt at `A = (0, 5.5, 0)` and quay bollard at `B = (22, 1.7, 0)` studs. The horizontal separation is 22 studs; endpoint height falls by 3.8 studs. Let `s` range from 0 to 1:

```text
x(s) = 22s
y(s) = 5.5 - 3.8s - 4(1.4)s(1-s)
z(s) = 0
```

The additional sag is 1.4 studs at the midpoint and zero at both fittings. The curve reaches `Y = 2.2` at `s = 0.5`, so the proposed midpoint remains 0.5 studs above the bollard-top reference of `Y = 1.7`; confirm clearance against the actual ship and quay transforms.

1. Sample the curve at 17 evenly spaced points (`s = 0, 1/16, ... 1`) and form one continuous tube mesh. Use an 8-sided cross-section and `0.09`-stud radius (0.18-stud diameter).
2. Use rope tan `RGB(112,91,63)` with a darker end collar `RGB(68,58,46)` at each fitting. Make collars `0.45` studs long and `0.28` studs in diameter; keep the main line visible beyond both collars.
3. As a close-view option, add three narrow spiral strands around the core: each `0.025`-stud radius with `0.7`-stud pitch. Omit this strand detail in the distant LOD.
4. Export the rope as one static visual MeshPart. Set `Anchored = true`, `CanCollide = false`, `CanTouch = false`, and `CanQuery = false` if the line never participates in a raycast. Use a separate simple object only if the rope itself must block gameplay.
5. Duplicate the same mesh for each mooring pair and change only the endpoint transform; do not regenerate near-identical mesh assets for every line.

The parabolic curve is an art approximation for a hanging line, not a cable-tension simulation. If the two endpoints change height, recompute the linear endpoint term and then inspect the lowest point against deck, water, fenders, and playable space.

## Option B — RopeConstraint for a moving or tensioned line

Use a constraint only when an endpoint moves, the rope must become taut, or a later mechanic needs a physical tether. Roblox documents `RopeConstraint` with `Length`, `Thickness`, `CurrentDistance`, and winch controls. Its base `Constraint` uses `Attachment0` and `Attachment1`; Creator Hub's mover-constraint lesson demonstrates that a connected rope constrains the parts as they move. These docs establish a length-limited connection, not the exact sag silhouette of this port rope. [RopeConstraint API](https://create.roblox.com/docs/reference/engine/classes/RopeConstraint) · [Constraint API](https://create.roblox.com/docs/reference/engine/classes/Constraint) · [Mover constraints](https://create.roblox.com/docs/physics/mover-constraints)

Proposed starting setup:

- Place one Attachment at each physical bitt/bollard connection point; set `Visible = false` on the Attachments after positioning them. Attachment `WorldPosition` is available for checking where each point landed.
- Set the RopeConstraint's `Attachment0` and `Attachment1` to those two Attachments, `Visible = true`, `Thickness = 0.18`, `Restitution = 0`, and `Length = direct endpoint distance + 1.4` studs. Keep `WinchEnabled = false` unless the design explicitly requires reeling.
- Keep line visual and collision expectations separate. A physics constraint does not make the visual line a safe climbable or cover object; test physical collision and line visibility as separate behaviors.
- Do not use this option for dozens of decorative, fixed ship lines without profiling. Roblox recommends anchoring static parts and minimizing unnecessary constraint assemblies. [Attachment API](https://create.roblox.com/docs/reference/engine/classes/Attachment) · [Performance optimization](https://create.roblox.com/docs/performance-optimization/improve)

**Tradeoff:** a static curve is stable, cheap to inspect, and easy to keep outside player movement. A RopeConstraint responds to endpoint motion and tension, but its rendered slack needs a live Studio check and the simulation adds mechanism work. The target has not chosen between these options.

## Placement and review order

1. Add two reference fittings only: one ship bitt and one quay bollard. **Done when:** both fittings use the intended transforms from the target hull and quay recipe, and the rope endpoints meet their attachment points without offset.
2. Make one middle-length static line and one longer line. **Done when:** neither dips through the deck or quay, intersects the waterline unexpectedly, or crosses a player route.
3. Compare the `1.0`, `1.4`, and `1.8`-stud proposed sag values from the same first-person and spawn cameras. **Done when:** both attachment points and the full silhouette stay readable at the intended distance; no value is claimed as tested until a capture exists.
4. Duplicate only after choosing a visual variant for the later build. **Done when:** each line is anchored, non-colliding decoration and repeated meshes reuse the same asset content.
5. If the ship or bollard moves, replace the static line with a constrained test. **Done when:** the line becomes taut at its intended maximum span, stays clear of routes and geometry, and behaves consistently in the chosen test mode.

Use [[FPS Port Kit Geometry Recipes]] for the static crane/port prop collision boundary, [[FPS Port Apron and Quay Surface Recipes]] for apron details, and [[FPS Port Asset Cutlist]] to record the mooring-line asset and later inspection. This note adds no confirmed performance, water, or physics result.

**Back:** [[Maps and Level Design Index]]
