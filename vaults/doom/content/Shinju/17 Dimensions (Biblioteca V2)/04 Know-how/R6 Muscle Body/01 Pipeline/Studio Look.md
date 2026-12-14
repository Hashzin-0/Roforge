---
tags: [pipeline, studio, look]
---
# Studio look = the Blender preview

Roblox has no unlit material. The match comes from the paint carrying all the light, plus flat lighting:
- Parts: SmoothPlastic, Reflectance 0, CastShadow off, no normal/roughness maps, hair DoubleSided.
- `FLAT_LIGHTING` (in `<name>_studio_setup.luau` and the rig script flow):
  - GlobalShadows off, Brightness 0;
  - Ambient + OutdoorAmbient white;
  - EnvironmentDiffuse/SpecularScale 0;
  - bloom / colour correction / sun rays off; Atmosphere density 0.
- **Back up Lighting first** (Lighting attribute `r6_backup`, JSON).
- It changes the whole place's lighting, so ask first in a real game.

Tested with [[Gojo]]: it matched the review sheet side by side.
