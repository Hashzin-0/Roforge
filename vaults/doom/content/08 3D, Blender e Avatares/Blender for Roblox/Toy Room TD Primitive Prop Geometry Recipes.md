---
tags: [roblox, blender, tower-defense, toy-room, modeling, visual-recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/Part/Shape
  - https://create.roblox.com/docs/reference/engine/classes/SpecialMesh
  - https://create.roblox.com/docs/reference/engine/classes/DataModelMesh/Scale
  - https://create.roblox.com/docs/reference/engine/classes/MeshPart
  - https://create.roblox.com/docs/workspace/collisions
  - https://create.roblox.com/docs/parts/meshes
  - https://www.w3.org/WAI/WCAG21/Understanding/relative-luminance.html
---
# Toy Room TD Primitive Prop Geometry Recipes

These no-upload recipes respond to Test 003 - Toy Room TD Board and Lighting: the Ball-shaped pillow became a round marble, and the white tower cap outshone the route. All sizes/colors below are proposed; no props, meshes, or scenes were created. Compare all three geometry paths from the target camera before choosing the production asset.

## Squashed pillow fort

Test 003 reports that a Ball part did not preserve its requested `7 × 4 × 7` ellipsoid and became a uniform marble. Creator Hub defines `Part.Shape = Ball` as spherical. A `SpecialMesh` with Sphere can be resized across axes, but only changes appearance: its parent BasePart still controls collision. [Part.Shape](https://create.roblox.com/docs/reference/engine/classes/Part/Shape) · [SpecialMesh](https://create.roblox.com/docs/reference/engine/classes/SpecialMesh) · [DataModelMesh.Scale](https://create.roblox.com/docs/reference/engine/classes/DataModelMesh/Scale)

**No-upload visual recipe:** make one anchored parent `Part` with `Size = 8 × 3 × 7`, `Shape = Block`, `CanCollide = false`, and `Color = #D7B5E5`. Add `SpecialMesh` with `MeshType = Sphere`, `Scale = (1, 1, 1)`, and `Offset = (0, 0, 0)`. The `8:3:7` parent dimensions form the squash proportion; start the part slightly below the pillow-fort top so the lower half visually tucks into the pile. Make 5–7 copies in two overlapping rows; rotate the rear row by 15°. Use a simple rectangular invisible support if gameplay collision is later needed, rather than trusting the mesh appearance as a collider.

**Fallback:** use a stack of three `WedgePart` and block shapes with `CanCollide = false` to suggest folded fabric. It will be angular, but its base parts have predictable primitive collision. Do not use `Ball` parts for an oval unless the sphere silhouette is intended.

## Rounded tower cap that does not dominate

Use a hidden-in-the-body ellipsoid rather than a pure white ball. Proposed visual shell: parent block `5 × 2.4 × 5`, with `SpecialMesh.MeshType = Sphere`, unit scale, no offset, anchored and non-colliding. Set it to warm cream `#E7D8B8`; let the lower half overlap the tower body so the top reads like a domed cap. Keep the cap narrower than the tower body and avoid `#FFFFFF`, since the Test 003 cap was the brightest board element. The geometry and color need a capture under the actual target lighting.

The current cream is a proposal, not a render-tested correction. To compare its encoded sRGB value with the colors Test 003 recorded, the W3C relative-luminance formula gives `#E7D8B8 ≈ 0.696`, curb `#F5C84C ≈ 0.612`, mat `#8FCB7A ≈ 0.500`, and road `#5A5F6B ≈ 0.114`. As a lower-value option, compare muted cream `#C8B995 ≈ 0.491` and blue-gray `#B4C5D8 ≈ 0.546`. These are calculations from encoded color values only: WCAG values do not establish in-world contrast, perceived salience, Studio lighting output, accessibility compliance, or which palette is best. Keep the same body, lighting, camera, and render settings while comparing. [W3C relative luminance](https://www.w3.org/WAI/WCAG21/Understanding/relative-luminance.html) · Test 003 palette

If the tower needs a flat toy-block cap instead, use a 5×1.2×5 SmoothPlastic plate in the same cream and add one shallow cylinder ring. Roblox's built-in Part shapes are Block, Ball, Cylinder, Wedge, and CornerWedge; the cylinder's default axis and the visible rounded result need camera checks. [Part.Shape](https://create.roblox.com/docs/reference/engine/classes/Part/Shape) · [BasePart.Material](https://create.roblox.com/docs/reference/engine/classes/BasePart)

## Chunky toy block

Build a small background block with five primitive parts: one `8 × 6 × 8` body in `#F26F5C`, plus four flat square knobs `1.5 × 0.8 × 1.5` on top at offsets `(±2, 3.4, ±2)`. Use square, flat-topped knobs; do not substitute round studs. Add one `1 × 4 × 8` side-color band only if the silhouette needs another clear read. Anchor the parts and disable collision for room decor.

For a primitive chest, use the `12 × 8 × 10` body, `14 × 2 × 11` lid, and `2 × 2 × 0.6` latch in [[Toy Room TD Scale Landmark Recipes]]. For the shelf, use large boxes and supports rather than rounded mesh detail; it sits behind the board and must read at small screen size.

## Geometry choices: what can be claimed

| Method | No upload? | Shape and collision | Use for this target |
|---|---|---|---|
| Part stacks | Yes | Built-in block, ball, cylinder, wedge, and corner wedge shapes. Collision behavior follows the primitive; Roblox notes that some shapes, including cylinders and more complex geometry, use approximate collisions. | First choice for chest, shelf, toy blocks, bases, and angular details. Can look angular from high camera. |
| SpecialMesh Sphere | Yes for built-in sphere type | Can create an oval appearance from a resized sphere, but collision remains the parent BasePart bounds. | Test for squash pillows and domed caps; set decor non-colliding or add a separate simple collider later. |
| MeshPart | No; requires a custom mesh made/imported from a tool such as Blender | MeshPart size scales the custom mesh; CollisionFidelity trades precision against cost and still may not match every visual indent exactly. | Reserve for a signature toy silhouette that primitive parts cannot make. No mesh is currently authored or imported. |

Roblox says MeshPart has largely superseded developer-created SpecialMesh FileMesh for custom uploaded meshes; use a custom MeshPart only when the silhouette requires it. `Box` and `Hull` are cheaper collision options than precise decomposition; verify any interactive collider separately from its art. [SpecialMesh](https://create.roblox.com/docs/reference/engine/classes/SpecialMesh) · [MeshPart](https://create.roblox.com/docs/reference/engine/classes/MeshPart) · [Collisions](https://create.roblox.com/docs/workspace/collisions) · [Meshes](https://create.roblox.com/docs/parts/meshes)

**Which one renders cleanest is unknown.** The official docs describe geometry and collision behavior, not visual quality in this target. Use a future same-camera comparison with one pillow, cap, and block made by each feasible method. Record the target camera, viewport, lighting, silhouette clarity, aliasing, and collision display; do not infer that a MeshPart will look cleaner before it is made and captured.

See [[Toy Room TD Tower Silhouettes and Catalog Art Briefs]], [[Toy Room TD Material Palette and PBR Transfer]], [[Toy Room TD Scale Landmark Recipes]], and [[Workflow - Greybox and Verify the Toy Room TD Board]].

**Back:** [[Blender for Roblox Index]]
