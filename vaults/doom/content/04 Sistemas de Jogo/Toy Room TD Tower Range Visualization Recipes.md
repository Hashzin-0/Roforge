---
tags: [roblox, tower-defense, toy-room, ui, range, visual-recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/CylinderHandleAdornment
  - https://create.roblox.com/docs/reference/engine/classes/HandleAdornment
  - https://create.roblox.com/docs/reference/engine/classes/GuiBase3d
  - https://create.roblox.com/docs/reference/engine/classes/PVAdornment
  - https://create.roblox.com/docs/reference/engine/enums/AdornShading
  - https://create.roblox.com/docs/reference/engine/classes/Camera
  - https://create.roblox.com/docs/reference/engine/classes/GuiObject
  - https://create.roblox.com/docs/reference/engine/classes/ScreenGui
  - https://create.roblox.com/docs/reference/engine/classes/BasePart
  - https://create.roblox.com/docs/reference/engine/classes/MeshPart
  - https://create.roblox.com/docs/production/publishing/accessibility
---
# Toy Room TD Tower Range Visualization Recipes

Test 003 did not check tower range rings from the actual gameplay camera. [[Tower Defense Placement and Targeting]] calls for a visible range preview, but it does not set a target-specific visual recipe. This note adds exact proposed values and options for ordinary attacking-tower range. The Toy Train support aura and the Block Lobber's impact splash are separate visuals; use [[Toy Room TD Toy Train Aura Membership and Feedback]] and [[Toy Room Block Lobber Projectile and Splash Readability]] for those effects.

The target's Version A attack ranges are 18 studs for the Button Popper, 20 for the Block Lobber, and 18 for the Bubble Blower. They remain balance hypotheses, not measured values. Use the latest server-accepted tower level/range when a placed tower is selected. A placement ghost may display only the server-provided catalog candidate; the preview never authorizes placement or changes the accepted range.

## Option A — thin world-space outline

Use one local `CylinderHandleAdornment` on the selected tower model. `Radius`, `InnerRadius`, `Height`, and `Angle` are documented properties; `CFrame` is relative to its Adornee, and `Color3`/`Transparency` come from `GuiBase3d`. [CylinderHandleAdornment](https://create.roblox.com/docs/reference/engine/classes/CylinderHandleAdornment) · [HandleAdornment](https://create.roblox.com/docs/reference/engine/classes/HandleAdornment) · [GuiBase3d](https://create.roblox.com/docs/reference/engine/classes/GuiBase3d) · [PVAdornment](https://create.roblox.com/docs/reference/engine/classes/PVAdornment)

| Property | Proposed value |
|---|---:|
| `Radius` | The accepted tower range `R` in studs; Version A is `18` or `20` |
| `InnerRadius` | `R - 0.35` studs, giving a proposed 0.35-stud radial band |
| `Height` | `0.06` studs |
| `Angle` | `360` degrees |
| `CFrame` offset | `CFrame.new(0, 0.06, 0)` from a bottom-center tower pivot |
| `Transparency` | `0.22` |
| `Shading` | `Enum.AdornShading.Default` |
| `AlwaysOnTop` | `false` |
| `Visible` | `true` only while the owning client's selection/preview state needs this ring |

Parent the adornment to a local player presentation container and set `Adornee` to the selected tower's `Model`. The table's `Visible` row is an example for the selected-only policy; an all-towers policy would instead keep one local adornment per placed tower. Those policies have different readability costs and neither is selected below.

**Orientation caveat:** the current public class reference documents cylinder radius, inner radius, height, and angle, but does not describe the cylinder's local axis in the material opened for this recipe. Treat the `CFrame` offset above as an origin offset only. First inspect a single test adornment in Studio and apply the measured 90-degree orientation if needed to put its circular plane on the board's X/Z plane; do not assume it matches a Part Cylinder's axis. Its thickness and visibility still need a target capture.

### Color choices

The Test 003 board uses a green `#8FCB7A` mat, slate `#5A5F6B` road, cream `#FFF6E5` pad inset, and ink `#51445E` pad rim. The following choices have different failure modes; neither is selected.

| Color option | Proposed transparency | Likely benefit | Tradeoff to inspect |
|---|---:|---|---|
| Cream `#FFF6E5` | `0.22` | Clear over the dark slate road and echoes the pad inset | Can merge with cream pads and lose sections on bright surfaces |
| Ink `#51445E` | `0.12` | Clear over the green mat and echoes existing pad borders | Can disappear where the ring crosses ink pads or a darkened area |

Pair the circle with a selected-tower name and numeric `Range: 18 studs` / `Range: 20 studs` value in the inspector. Roblox accessibility guidance says not to communicate meaning with color alone; preserve that text/selection cue if color settings or visual effects are reduced. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

## Other implementation options

| Option | Concrete starting form | Benefit | Tradeoff |
|---|---|---|---|
| **Outline adornment** | Option A, `0.35`-stud band and one selected tower | No custom mesh upload; tracks its Adornee | Physical thickness changes in screen pixels with zoom; public docs do not settle the needed local-axis rotation; needs occlusion review |
| **Low-opacity filled adornment** | Same adornment with `Radius = R`, `InnerRadius = 0`, `Height = 0.04`, `CFrame` Y offset `0.06`, and `Transparency = 0.90` | Shows the entire covered area without a custom asset | Covers the lane and pads inside the radius; large transparent surfaces may compete visually |
| **Flat annulus MeshPart** | Outer radius `R`; inner radius `R - 0.35`; vertical thickness `0.04`; bottom at board `Y + 0.04`; `Transparency = 0.22`; `CanCollide = false`, `CanTouch = false`, `CanQuery = false` | Explicit flat plane and band width; can share the Train's reusable ring asset if its color/state treatment is different | Requires a mesh/import or multi-part construction; physical line width changes with zoom and transparency layering needs device review |

The MeshPart is visual-only. Set `CanCollide = false` before `CanQuery = false`; Roblox documents that `CanQuery` filtering only takes effect when collision is disabled. [BasePart](https://create.roblox.com/docs/reference/engine/classes/BasePart) · [MeshPart](https://create.roblox.com/docs/reference/engine/classes/MeshPart)
| **Projected UI ellipse** | Convert 64 points on a world-space circle at radius `R` to screen coordinates; connect adjacent points with `2 px` `Frame` strokes, no fill | Constant screen line weight and straightforward contrast against the board | Uses 64 line Frames for one ring; must reproject through the camera, clip segments at viewport edges, and handle oblique perspective. It needs profiling and careful camera/resize synchronization. |

For the projected option, define the 64 circle points as `P(i) = (cx + R·cos(2πi/64), boardY + 0.06, cz + R·sin(2πi/64))`, for `i = 0..63`, then connect each point to `(i + 1) mod 64`. Project each with `Workspace.CurrentCamera:WorldToScreenPoint()` and skip or clip edges whose endpoints are behind the camera. This method accounts for the GUI inset; pair it with `ScreenGui.IgnoreGuiInset = false`. If the ScreenGui ignores the inset, use `WorldToViewportPoint()` instead. The projection method does not report whether a point is hidden behind a BasePart, so this path is a constant-width overlay and can draw through walls/towers by design. For each visible segment, place a `Frame` at the projected midpoint, set `Size = UDim2.fromOffset(segmentLength, 2)`, and set `Rotation` to the segment angle in degrees. [Camera](https://create.roblox.com/docs/reference/engine/classes/Camera) · [GuiObject.Rotation](https://create.roblox.com/docs/reference/engine/classes/GuiObject) · [ScreenGui](https://create.roblox.com/docs/reference/engine/classes/ScreenGui)

The flat-ring option is not the same as the Train's support radius: use distinct outline patterns or a labeled panel so attack range, support range, and a brief splash impact do not look interchangeable. Keep the visible radius tied to the current accepted stat revision. Do not use the ring as a client hit test or placement rule; the server still validates the target's canonical range and action.

## Visibility policy choices

`CylinderHandleAdornment.Shading` controls whether the adornment uses the default unlit/depth-tested pass, a lit pass, or an X-ray pass; the inherited `AlwaysOnTop` behavior only applies with Default shading. [AdornShading](https://create.roblox.com/docs/reference/engine/enums/AdornShading) · [HandleAdornment](https://create.roblox.com/docs/reference/engine/classes/HandleAdornment)

- **Depth-tested:** `Shading = Default`, `AlwaysOnTop = false`. Parts and towers can occlude the circle naturally; the line can be hidden beneath the selected model or crossing props.
- **X-ray:** use an X-ray shading mode. The full circle stays visible through towers and decor; it may draw over enemies and make a busy board harder to parse.
- **Always on top:** keep Default shading and set `AlwaysOnTop = true`. It is the most persistent read but may cover the enemy route and other 3D cues.

## When to show the range

| Visibility option | Benefit | Tradeoff |
|---|---|---|
| **Selected tower only** | One ring at a time limits overlapping circles and follows the inspected tower | The player cannot compare coverage before selecting a tower |
| **All placed attacking towers** | Shows coverage and gaps across the board at once | Many overlapping 18/20-stud circles can obscure the lane, enemies, pads, and aura boundary |
| **Placement preview only** | Gives immediate candidate coverage while moving a local ghost | Shows only one candidate at a time and must remain clearly provisional until the server accepts placement |

These are visualization policies, not a selected target rule. Compare visibility and depth options from the fixed gameplay camera and closest permitted zoom; Vanta chooses the presentation policy during design.

## Later capture checklist

1. Select each attacking tower at Level 1 and show its accepted `R`; then inspect every approved range-changing level. **Done when:** the drawn boundary equals the current server-reported radius and the inspector text agrees.
2. Capture the ring over the playmat, road, pads, turns, enemy models, and tower bodies at the default camera and closest zoom. **Done when:** the complete circumference and route remain legible without hiding enemy count or selected tower identity.
3. Compare both color choices and depth policies, including low/high graphics quality, portrait/landscape, and grayscale. **Done when:** there is a recorded visual choice with camera, viewport, device, selected tower/range, and any occlusion failures.
4. Change camera, select another tower, accept an upgrade, then reject a stale placement/upgrade. **Done when:** the local ring follows the current selection and accepted revision, and no preview is presented as server authorization.

These checklist items are future verification steps, not new executed tests. No range ring, MeshPart, UI drawing, or Studio scene was created. Use [[Toy Room Tower Defense Target]], [[Toy Room TD Asset Cutlist]], [[Toy Room TD HUD and Tower Panel Layout]], and [[Toy Room TD Test Matrix]]; existing `TD-CAM` and `TD-HUD` cases remain planned and unrun.

**Back:** [[Game Systems Index]]
