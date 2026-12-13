---
tags: [roblox, tower-defense, toy-room, placement, visual-recipe, ui]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/Highlight
  - https://create.roblox.com/docs/reference/engine/enums/HighlightDepthMode
  - https://create.roblox.com/docs/reference/engine/classes/BasePart
  - https://create.roblox.com/docs/reference/engine/classes/Model
  - https://create.roblox.com/docs/workspace/collisions
  - https://create.roblox.com/docs/production/publishing/accessibility
---
# Toy Room TD Placement Preview Visual Recipes

The generic [[Tower Defense Placement and Targeting]] note calls for a local ghost with green/red validity but gives no visual values. This note adds options for the proposed 8×8-stud toy-room pads and towers with a draft footprint up to 6×6 studs. Test 003 recorded the cream inset and dark pad rim, but did not build a tower or compare placement previews. The colors and values below are proposed and untested; they do not choose placement rules or grant client authority.

## Render-only tower ghost

Use a local copy of the selected tower art as the preview. Align its named base pivot to the candidate pad's canonical preview transform with `Model:PivotTo()`. The game-specific transform must match the map contract; this recipe does not set or validate it. Roblox documents `PivotTo()` as the current model-pivot movement method. [Model](https://create.roblox.com/docs/reference/engine/classes/Model)

For every `BasePart` in the local preview model, start with:

| Property | Proposed value | Purpose |
|---|---:|---|
| `Anchored` | `true` | Keeps the local model fixed to its candidate transform |
| `CanCollide` | `false` | Prevents the preview from physically blocking the world |
| `CanQuery` | `false` | Prevents a non-collidable preview from appearing as a raycast hit |
| `CanTouch` | `false` | Prevents touch events from being generated for the visual copy |
| `CastShadow` | `false` | Avoids a second displaced tower shadow while the ghost follows the pointer |
| `Transparency` | `0.35` | Leaves the selected model recognizable beneath the validity treatment |

Set `CanCollide = false` as well as `CanQuery = false`: Roblox's collision docs explain that `CanQuery` filters spatial queries when collision is disabled. Also exclude the ghost instance explicitly from placement ray parameters; do not let preview art determine which pad is legal. [BasePart](https://create.roblox.com/docs/reference/engine/classes/BasePart) · [Collisions](https://create.roblox.com/docs/workspace/collisions)

If no art is loaded yet, use a single transparent footprint box `6 × 0.08 × 6` studs, centered at the pad surface, with a `0.1`-stud gap from each edge of an 8-stud pad. This is a temporary footprint visualization, not final model collision. Replace it with the actual tower silhouette when available.

## Validity treatment with Highlight

Add one local `Highlight` to the active ghost, with `Adornee = ghost`, `DepthMode = Enum.HighlightDepthMode.Occluded`, `FillTransparency = 0.78`, and `OutlineTransparency = 0.04`. Highlight exposes fill/outline colors, transparency, depth mode, and an `Adornee`; the API does not prescribe these visual values. [Highlight](https://create.roblox.com/docs/reference/engine/classes/Highlight) · [HighlightDepthMode](https://create.roblox.com/docs/reference/engine/enums/HighlightDepthMode)

| Preview state | Proposed fill | Proposed outline | Visible label/shape cue |
|---|---|---|---|
| Candidate, no legality result yet | `#58B9E8` | `#FFF6E5` | `CHECKING` with a small hollow-dot icon; do not call it placeable |
| Locally valid candidate | `#79C78C` | `#FFF6E5` | Check icon and `READY TO PLACE` in the status pill |
| Locally invalid candidate | `#E75252` | `#FFF6E5` | Cross icon and a named local reason, such as `PAD OCCUPIED` |
| Request pending | `#58B9E8` | `#FFF6E5` | `PLACING…`; keep the candidate state visibly provisional |
| Server rejected | `#E75252` | `#FFF6E5` | `NOT PLACED` plus the server's short rejection reason; keep the ghost so the player can correct it or cancel |
| Server accepted | Remove the local ghost | — | Show the accepted tower once; do not leave a green ghost beneath the real model |

The `AlwaysOnTop` depth option can preserve visibility through props, but can make a tower look valid through an obstruction. Compare it with `Occluded`; default to occlusion for the first visual review and explicitly show invalid reason text when a prop blocks the pad. The chosen depth behavior is not selected.

## Status pill and pad marker

Place one compact status pill just above the tower-card tray in the safe UI region, aligned to the currently selected catalog card. This keeps the explanation off the route and the enemy models. Proposed structure:

- Frame: `220 × 40 px`, `#FFF6E5` background, `UICorner` radius `10 px`, `UIStroke` thickness `2 px` in `#51445E`, 8 px horizontal padding, 8 px icon/text gap.
- State icon: `24 × 24 px`; use a check, cross, or hollow-dot shape, paired with a short label. Use dark-ink `#35313D` text at `14 px` medium weight.
- Valid label: `READY TO PLACE`; invalid label: `BLOCKED · [reason]`; pending: `PLACING…`; rejection: `NOT PLACED · [reason]`.
- Put the matching input prompt in a separate `14 px` label such as `Place · B Cancel`, and replace it when preferred input changes. Keep the cancel action visible while the ghost is active.

Use the 8×8 cream-inset/dark-rim pad already in [[Toy Room TD Playmat Dimensions and Route Blockout]]. During preview, outline only the candidate pad with a second `Highlight` or a flat four-sided border: start with `0.08` studs of border width and `0.04` studs of height, positioned `0.03` studs above the inset. Do not flood every pad with a validity color. Keep pad tint, outline, text, and shape redundant so red/green is never the only validity signal. Roblox's accessibility guide recommends pairing symbols with color and checking grayscale contrast. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

## Construction options and tradeoffs

| Method | Recipe | Benefit | Tradeoff |
|---|---|---|---|
| **Translucent model plus Highlight** | Use the ghost properties and one Highlight above | Shows tower silhouette and validity in one preview | Full mesh appears ghosted over route/background; inspect on all four silhouettes |
| **Outline-only Highlight** | Set `FillTransparency = 1`, keep the proposed 0.04 outline | Leaves model art readable and reduces fill washout | Outline can disappear against a similarly colored board or overlap enemy outlines |
| **Footprint-only marker** | Use the `6 × 0.08 × 6` box with the status pill | Low visual clutter before art is ready | Does not reveal tower height or silhouette conflicts |
| **Pad ring plus ghost** | Keep the cream inset; add a thin selected-pad rim and ghost | Makes the legal destination explicit from the full-board camera | An extra ring can compete with selected-tower range; show one placement destination only |

Keep this preview separate from the selected tower's attack-radius ring in [[Toy Room TD Tower Range Visualization Recipes]] and the Train's support aura. The preview reports local candidate state; attack and aura visuals report other game data.

## State and cleanup boundaries

The local UI can display a provisional check from the current replicated pad/catalog/phase snapshot. The server must revalidate pad ID, owner, match phase, unlock, cost, occupancy, map revision, and any other placement rules when it receives the request. Deduct currency and create the real tower only on server acceptance. A rejection replaces the preview label with the authoritative short reason; it does not charge currency. See [[Tower Defense Placement and Targeting]] and [[Toy Room TD Camera and Placement Input]].

Cancel or destroy the ghost and its Highlight on cancel, catalog change, selection change, phase change, accepted response, or screen teardown. Do not let the ghost cast a ray, collide, take damage, block the route, or persist into the next wave. When the user zooms or rotates the viewport, recompute its projected feedback and keep the HUD pill in the safe area.

## Review checklist

1. Compare translucent model, outline-only, and footprint-only candidates on all four tower silhouettes and the 8×8 pad. **Done when:** model/base alignment is clear and the lane, enemies, and objective remain visible.
2. Test candidate, locally valid, locally invalid, pending, rejected, and accepted states over the green mat, road, cream inset, and room floor. **Done when:** icon/text and silhouette distinguish every state in grayscale and no request looks accepted before the server response.
3. Compare `Occluded` and `AlwaysOnTop`, including a blocked pad and the near/far target camera. **Done when:** blocked tower previews cannot look placeable through props and the selected pad remains locatable.
4. Change camera zoom, orientation, and preferred input while the ghost is active, then cancel and switch catalogs. **Done when:** ray, ghost, pad, text prompt, and cleanup stay aligned and no stale preview remains.

These are later capture checks, not executed Studio tests. Use [[Toy Room TD Asset Cutlist]] and [[Workflow - Build and Verify Toy Room TD HUD]] to preserve the actual device, input, and result evidence.

**Back:** [[Game Systems Index]]
