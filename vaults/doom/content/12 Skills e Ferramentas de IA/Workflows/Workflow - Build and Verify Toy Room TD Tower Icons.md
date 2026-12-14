---
tags: [roblox, workflow, tower-defense, toy-room, blender, ui, icons, asset-pipeline]
updated: 2026-11-01
sources:
  - https://docs.blender.org/manual/en/5.2/render/cameras.html
  - https://docs.blender.org/manual/en/5.2/render/eevee/render_settings/film.html
  - https://docs.blender.org/manual/en/5.2/render/output/properties/output.html
  - https://docs.blender.org/manual/en/5.2/render/color_management/displays_views.html
  - https://docs.blender.org/manual/en/5.2/animation/constraints/tracking/track_to.html
  - https://docs.blender.org/manual/en/5.2/render/lights/light_object.html
  - https://docs.blender.org/manual/en/5.2/modeling/modifiers/generate/bevel.html
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/studio/importer
  - https://create.roblox.com/docs/ui/labels
  - https://create.roblox.com/docs/reference/engine/classes/ImageLabel
---
# Workflow - Build and Verify Toy Room TD Tower Icons

## Goal

In a later authorized build phase, create four recognizable toy-room tower models and matching catalog icons while preserving their stable IDs and existing gameplay roles. This workflow is a research plan only; no scene, model, image, or Studio place is created now.

## Tools

- [[Toy Room TD Tower Silhouettes and Catalog Art Briefs]]
- [[Toy Room TD Material Palette and PBR Transfer]]
- [[Roblox UI Icon Production from Blender Renders]] and [[Workflow - Produce and Verify a Roblox UI Icon from Blender]]
- [[Toy Room Tower Defense Target]], [[Toy Room TD Asset Cutlist]], and [[Roblox Asset Manifest Template]]
- Blender, Studio Importer, target tower-card UI, device/viewport previews, and [[Toy Room TD Test Matrix]] in the later build phase

## Steps

1. **Confirm scope and IDs.** Copy the four tower IDs, current role descriptions, approved/proposed palette slots, and current art decision status into the asset manifest. **Done when:** all four entries match the target and catalog IDs exactly, and no combat statistic or behavior is altered.
2. **Confirm placement envelope and view.** Read the latest board pad size, pivot/origin rules, and tower-defense camera limits; record unresolved measurements. **Done when:** the modeler has one shared bottom-center placement pivot, forward direction, pad-clearance target, and camera list without treating proposals as Studio measurements.
3. **Build four silhouette blockouts.** Model only large primitives from each brief: cap plus single tube; cube plus angled cradle; tank plus open loop; engine plus linked car/wheels. **Done when:** each black outline is recognizable without material, labels, particles, or small details.
4. **Set shared base and structure.** Reuse the toy-block base scale and construction language; name the placement pivot, front/aim marker, attack/support origin, collision geometry, decorative meshes, and icon anchor distinctly. **Done when:** every source model has a stable bottom-center pivot and separately inspectable visual/gameplay origins.
5. **Add shallow toy bevels and color blocks.** Use controlled bevel widths/segments and the four proposed material swatches; keep edges inside the candidate pad envelope. For the cap, retain `#E7D8B8`, `#C8B995`, and `#B4C5D8` as separate review options from [[Toy Room TD Primitive Prop Geometry Recipes]]. **Done when:** top/side faces read under one neutral light, silhouette edges stay distinct, bevels do not erase the primary cues, and each cap swatch has a labeled render using the same camera/light values; no unapproved color is silently promoted to the final art.
6. **Run silhouette and grayscale reviews.** Render flat black silhouettes and neutral-gray/grayscale variants at the target board view and proposed farthest zoom. **Done when:** all four role cues remain distinct and measured screen-pixel bounds/camera conditions are recorded; any failed cue is fixed in geometry before detail is added.
7. **Set the common icon rig.** Start with camera `(10, 11, 10)` aimed at `(0, 3, 0)` using Track To `-Z`/`Y`, a common orthographic scale candidate of `11`, `12`, or `13`, and a `256 × 256` square render at 100%. Use the exact proposed `5/2/3 W` key/fill/rim Area lights and their `5/4/3` sizes from [[Toy Room TD Tower Silhouettes and Catalog Art Briefs]]. Use AgX, Exposure `0`, Gamma `1`, PNG/RGBA, and transparent Film. If comparing either documented light variant, hold all other settings fixed. **Done when:** scale comparisons use the same camera direction, one shared scale is recorded for all four renders, all other settings match, and each mesh has safe margins without inconsistent catalog prominence.
8. **Render versioned icon masters.** Output square PNG/RGBA renders using the same view transform/exposure and version filenames keyed to each stable tower ID. **Done when:** four image files and editable Blender sources are saved with matching revision numbers, and no text, card state, price, or game outcome is baked into the art.
9. **Check scaled images and ID mapping.** Preview at 96, 64, and 48 pixels plus the actual card size, over light/dark/neutral and intended card backgrounds; record the model-to-icon mapping in the manifest. **Done when:** every ID still shows its unique cue, alpha edges are clean, and all model/name/ID/image rows agree.
10. **Import and bind only when authorized.** Use Studio Importer for the approved PNG set, record owner/experience and resulting image IDs, and bind each image by stable tower ID. **Done when:** each intended image asset is available to the experience and the UI points to the matching asset ID; no upload is part of the current research task.
11. **Verify in the target UI and board.** Inspect live icon load/fallback, card crop, tower placement fit, board-view outline, grayscale, and target device sizes; add results to the TD matrix and decision register. **Done when:** screenshots, camera/device conditions, model revisions, image IDs, unresolved cases, and pass/fail outcomes are recorded without claiming any unrun case passed.

## Quality checks

- Existing tower gameplay role, damage, range, cooldown, slow, splash, support, and economy values remain unchanged.
- Every model and rendered image maps to the exact stable catalog ID; no name/order-based binding is used.
- The four primary shape cues remain different in black silhouette and grayscale at proposed board/card sizes.
- A common base, origin, camera, lighting, color transform, alpha handling, crop, and version scheme is recorded.
- The actual card preview is checked after image import; local PNG appearance is not treated as proof of Studio load, permission, crop, or device readability.
- All studio/device/art checks remain **planned and unrun** until a future test build exists.

## Pitfalls

- Letting the four proposed colors do all the recognition work.
- Adding a cannon to the Train, extra barrels to the Popper, or static bubbles that imply more attack projectiles than the role defines.
- Letting decorative parts exceed the placement pad, obscure attack origins, or create unplanned collision.
- Comparing icons with different camera, light, view transform, exposure, or crop settings.
- Shrinking a long train to fit by raw world dimensions instead of matching its projected icon prominence.
- Baking text or state into the PNG, or binding images by row index instead of stable ID.
- Calling the Blender render verified before imported UI and board captures exist.

## Lessons from tests

**Back:** [[Workflow Index]]
