---
tags: [dev-team, role, building, interiors, lighting]
skill: interior-design
updated: 2026-10-24
---
# interior-design

Back to [[Dev Team]] · works with [[world-builder]] · [[vfx-audio-artist]] · [[performance-engineer]] · [[3d-characters]]

**Owns the inside of buildings.** It decides where everything goes in a room and why, then finishes the room the way a pro environment artist would: materials, detail, layered lights, and the fake shading that stops a build looking "like Roblox".

Skill files:
- [[interior-design Skill|SKILL]]: workflow, styles, hard rules, review checklist
- [[layout-and-furnishing]]: R6 scale table, top-down plan, furnishing rules, 60-30-10 colour, 11 room recipes, failure → fix table
- [[interior-lighting]]: every Lighting property, mood recipes, fixtures, sun through windows, fake bounce light, light shafts, perf
- [[shading-and-detail]]: fake contact shadows, corner gradients, vignettes, geometric texturing, trims, modular bays, decals, materials, asset staging, indoor plants
- [[interior-video-study]]: notes per video
- Scripts:
  - `interior_kit.luau`: Studio helpers, tested in Studio on 2026-10-24
  - `make_shading_textures.py`: builds the tintable shadow textures in `assets/`
- Shading textures uploaded 2026-10-24 and verified to load. The ids are already in the kit:
  - square `93482843730494`
  - circle `103147954492976`
  - ring `113624785401783`
  - vignette `128629773301432`

## How to use it
Ask for any room, e.g. "furnish the mead hall", "make a horror hospital hallway", "this interior looks empty/clumped/fake". Claude then:
1. Reads the project's notes and Approved Methods, drops the rig in, and picks the style (realistic PBR, stylized hand-painted, or your blocky style).
2. Writes a **top-down plan**:
   - zones;
   - the focal point on the door axis;
   - a walk-line at least 5 studs wide;
   - sightline breaks;
   - window and light spots.
3. Builds the shell and the materials, then the hero furniture, then the detail and clutter clusters.
4. Lights it: sun aimed through the windows, named layered fixtures, and a fake bounce light.
5. Adds fake shading: contact shadows and corner gradients.
6. Reviews it:
   - `audit` (overlaps, walk-line, light problems);
   - a ceiling-hidden cutaway capture;
   - player-height captures from each door.

## Key lessons from the videos
1. **Assets and placement matter more than Lighting settings** (DatBoiEle). Lighting is "where everything comes together" (ToastDev), but only on a well-laid-out room.
2. **Fake what Roblox lacks.**
   - Blurred decals under every object and gradient strips in every corner = ambient occlusion.
   - A dim light at each window = bounce light.
   - Both still show on the lowest graphics setting.
3. **Plan the light.**
   - The sun comes through the windows at about 45°, striping half the couch: contrast.
   - A skylight fixes a dead back wall.
4. **Prop variety, not prop spam** (Ice Guy):
   - a small reusable kit, every copy rotated and scaled slightly;
   - no empty shelves;
   - floor and ceiling detail;
   - break the sightlines in big rooms.
5. **Layered, named lights** (Ice Guy, BONES):
   - two stacked PointLights for a soft falloff;
   - SpotLights whose range just reaches the floor;
   - SurfaceLights for tubes and screens;
   - room lights only faintly warm (deep orange only for fire);
   - name every light.
6. **Geometric texturing and modular bays** (BONES):
   - pick materials on a test board first;
   - add depth with offsets, trims and edge strips;
   - repeat wall bays, then break the rhythm once.

## Your rules built in
- ★ Zone every room, keep a clear walk-line from the door to the focal point, furniture against walls with gaps, and clutter in 2–3 item corner clusters.
- ★ Props scaled to R6, and stairs/wells never blocked.
- ★ Do a cutaway check before showing you (from the Hoarfang feedback, 2026-10-21).

## Not done yet
- Not used on a real room yet.
- Skill evals (3 prompts in `evals/evals.json`) not run.
