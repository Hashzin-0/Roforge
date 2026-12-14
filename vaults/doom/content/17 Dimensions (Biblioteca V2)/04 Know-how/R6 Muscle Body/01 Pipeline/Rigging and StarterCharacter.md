---
tags: [pipeline, studio, rig]
---
# Rigging and StarterCharacter

**ALWAYS rig** (user rule). Run `<skill>/tools/studio_rig.luau` after the import (set `NAME`, `PLACE_X`):
1. Scale + look (SmoothPlastic, no self-shadow, hair DoubleSided, tiny button = flat colour).
2. A standard R6 rig (`CreateHumanoidModelFromDescription`, R6): Humanoid, HumanoidRootPart, 6 limbs with Motor6Ds. Clothing, accessories, face decal and BodyColors removed; turned to face −Z; torso on the mesh torso.
3. Every MeshPart gets a WeldConstraint to its limb:
   - `Handle` / `Head` → Head;
   - Arm / Sleeve → arm; Leg / Pants / Shoe / Hem / Boot / Skirt → leg (side by position: facing −Z, his right is +X);
   - everything else → Torso.
   Limb parts are hidden; meshes are massless and don't collide.
4. Placed on the ground; the display copy's root is anchored.

Gojo: limb-to-mesh offsets 0.02–0.04 studs. A test pose (arm up, leg forward, head turned) moved everything.

## Playable avatar (ask first: it replaces everyone's avatar)
- Clone it to `StarterPlayer` as `StarterCharacter`, unanchor every part, set `PrimaryPart = HumanoidRootPart`.
- Roblox adds the default Animate script. Gojo spawned with all pieces and WalkAnim played.
- **Test in Play:** freeze him mid-stride (anchor the root, rotate the Hip/Shoulder `C0` about ±40°) and screenshot close up, front and back (`screen_capture` with camera_position works in Play).
