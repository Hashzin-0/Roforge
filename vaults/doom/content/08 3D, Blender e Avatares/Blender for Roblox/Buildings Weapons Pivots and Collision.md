---
tags: [roblox, blender, buildings, weapons, pivots, collision]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/art/modeling
  - https://create.roblox.com/docs/studio/importer
  - https://create.roblox.com/docs/studio/pivot-tools
  - https://create.roblox.com/docs/parts/models
---
# Buildings and Weapons: Pivots and Collision

Large buildings and held weapons need useful pivots and simple, predictable collision. The Blender object origin controls transforms; the Studio Importer can use a child object's imported pivot. A Model pivot is also used by `PivotTo()` and Studio pivot tools. [Blender object origin](https://docs.blender.org/manual/en/latest/scene_layout/object/origin.html) · [Importer](https://create.roblox.com/docs/studio/importer) · [Pivot tools](https://create.roblox.com/docs/studio/pivot-tools)

## Building recipe

- Keep a building shell separate from doors, trim, lights, and collision where those pieces need independent behavior.
- For a static building Model, choose a pivot that makes placement and rotation easy, commonly a ground-level corner or a deliberate scene origin. Use the Importer's `Set Pivot to Scene Origin` only if that matches the scene layout.
- Create walkable floors and blockers from simple Roblox Parts or a separate low-detail collision mesh. Verify doorway width, stairs, and player clearance in Studio.
- Use imported pivots for children only when each child needs its own rotation or placement point. Check `Use Imported Pivot` on those objects.

## Weapon recipe

- Align the model to a documented forward direction and keep the grip point at a consistent origin across weapon variants.
- Separate moving parts such as a slide, bolt, magazine, or charging handle if they need animation. Keep static cosmetic pieces grouped logically.
- Use a simple invisible or low-complexity hit/collision shape for interaction. Keep weapon viewmodel collision disabled or non-blocking as appropriate to the game; validate in the actual first-person camera.
- Import one weapon and check grip, muzzle, sight line, animation clearance, scale, and forward direction before duplicating the setup.

The visual origin is not automatically the correct gameplay attachment. Verify the pivot and grip with a real Roblox rig and camera. See [[Combat, Hitboxes, and Guns]] and [[Workflow - Create and Validate a Roblox Blender Asset]].

**Back:** [[Blender for Roblox Index]]
