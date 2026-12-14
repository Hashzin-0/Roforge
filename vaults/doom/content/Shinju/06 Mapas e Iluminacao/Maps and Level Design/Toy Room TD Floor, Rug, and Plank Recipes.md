---
tags: [roblox, tower-defense, maps, materials, toy-room, visual-recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/parts/materials
  - https://create.roblox.com/docs/reference/engine/classes/MaterialVariant
  - https://create.roblox.com/docs/reference/engine/classes/BasePart
  - https://create.roblox.com/docs/reference/engine/classes/Camera
---
# Toy Room TD Floor, Rug, and Plank Recipes

Use these as three testable floor treatments for [[Toy Room Tower Defense Target]]. They respond to Test 003 - Toy Room TD Board and Lighting: `Wood` and `WoodPlanks` produced a distracting checker at the high camera, while the `100 × 100` playmat and its tested green/ink/road colors stayed readable. Every new size and color below is a proposed next-test value, not a captured result.

Keep the board at `100 × 100 studs`, the route at the proposed `212-stud` centerline, and the room floor at the tested `400 × 400` footprint. The 55° camera value in [[Toy Room TD Playmat Dimensions and Route Blockout]] is only a framing start; compare floors from the same camera, distance, viewport, and lighting.

## Recipe A — SmoothPlastic with broad plank bands

This is the simplest no-upload floor. Roblox documents `SmoothPlastic` as having no texture, so it avoids the repeating Wood texture that caused the checker. [BasePart.Material](https://create.roblox.com/docs/reference/engine/classes/BasePart)

1. Keep one anchored `400 × 2 × 400` room floor part. Set `Material = SmoothPlastic`, `Color = #B97B4B`, and `CanCollide = true` only on this floor.
2. Define `F` as the top Y of that floor. Add twenty anchored, non-colliding top bands, each `19.85 × 0.08 × 400` studs, spaced every `20` studs across X. Their lower faces sit at `F + 0.02`, just above the floor without intersecting it.
3. Alternate band colors `#C99969` and `#C18B60`. Keep the contrast small; avoid a high-contrast checker or fine wood grain.
4. Leave the bands as long uninterrupted strips for the first capture. If the result looks too much like stripes, test a second revision with only six broad color changes instead of adding many cross-joints.
5. Keep the existing green playmat, ink border, road, curb, dashes, and pad colors from Test 003 unchanged during this comparison.

**Why this is the baseline:** the floor needs large calm color areas from the TD camera. SmoothPlastic has no tiling image. The strips create a stylized plank cue with about 20 extra parts, but part count and aliasing have not been measured in Studio.

## Recipe B — WoodPlanks MaterialVariant with published maps

This is a no-upload alternative using map asset IDs that Roblox currently publishes in its materials guide. A MaterialVariant can use the listed WoodPlanks ColorMap, NormalMap, and RoughnessMap; assigning a larger `StudsPerTile` makes the texture appear larger and repeat less often. The custom variant shader can differ from the built-in WoodPlanks shader, so it is not guaranteed to match the base material exactly. [Materials](https://create.roblox.com/docs/parts/materials) · [MaterialVariant.StudsPerTile](https://create.roblox.com/docs/reference/engine/classes/MaterialVariant)

1. Create `MaterialVariant` named `TD_RoomWood_LargeTile` under `MaterialService`; set `BaseMaterial = WoodPlanks`.
2. Use the currently published maps: `ColorMap = rbxassetid://9920626778`, `NormalMap = rbxassetid://9439650689`, and `RoughnessMap = rbxassetid://9439658127`. These are map references listed by Creator Hub, not new uploads. [Materials](https://create.roblox.com/docs/parts/materials)
3. Capture the same `400 × 400` room floor at three authored test values: `StudsPerTile = 32`, `48`, and `64`. Start with `48`; at that scale a 400-stud floor spans about 8.3 repeats on each axis. The repeat count is derived from floor size divided by tile scale.
4. Assign the variant only to the room floor during comparison. Keep the board and props on their current materials so the floor is the only changed variable.
5. Reject any value where grain/checker still pulls attention from the route or where the variant becomes muddy at low graphics quality.

**Limit:** the map IDs and tiling property are documented, but these values have not been checked in the target place. Roblox notes that MaterialVariant shaders do not reproduce base-material shaders exactly. [Materials](https://create.roblox.com/docs/parts/materials)

## Recipe C — Enlarge the playmat rug under the board

Use this if the exposed checker around the board is the main problem. Keep the tested `100 × 100` gameplay board and `104 × 104` ink edge. Add a decorative `144 × 144` Fabric underlay centered beneath them; the added rug leaves a proposed `20-stud` margin beyond the 104-stud ink edge on each side. Use warm `#D6B780` rather than another green so the tested `#8FCB7A` playmat remains the focal surface. `Fabric` is a built-in BasePart material. [Material enum](https://create.roblox.com/docs/reference/engine/enums/Material)

Place the underlay between the board and floor without changing the board top coordinate. Keep it anchored, `CanCollide = false`, and at least `0.1` stud below the board underside to avoid overlapping surfaces. Capture it with Recipe A or B as the room floor underneath. Its larger footprint hides more floor but does not remove the exposed floor beyond the rug.

## Camera comparison and pass/fail

Use the target's fixed high camera and current lighting; record `Camera.CFrame`, FOV mode/value, viewport, and graphics quality. Capture one image per recipe and one clean reference with no floor treatment. Compare the 100-stud board edges, every bend, all 13 pads, spawn and objective. Reject an option if floor pattern competes with the lane, if the rug border makes the mat edge hard to see, or if any treatment occludes gameplay. Roblox documents SmoothPlastic's texture behavior, MaterialVariant tiling, and camera FOV fields; the visual winner still needs a Studio capture. [BasePart](https://create.roblox.com/docs/reference/engine/classes/BasePart) · [MaterialVariant](https://create.roblox.com/docs/reference/engine/classes/MaterialVariant) · [Camera](https://create.roblox.com/docs/reference/engine/classes/Camera)

See [[Workflow - Greybox and Verify the Toy Room TD Board]], [[Toy Room TD Playmat Dimensions and Route Blockout]], and [[Toy Room TD Scale Landmark Recipes]].

**Back:** [[Maps and Level Design Index]]
