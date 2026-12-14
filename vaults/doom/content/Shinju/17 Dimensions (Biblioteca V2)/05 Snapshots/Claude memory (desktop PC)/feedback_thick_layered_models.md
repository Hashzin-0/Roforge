---
name: feedback-thick-layered-models
description: "Mob models must not be pencil-thin; make the parts thicker while keeping the slim silhouette, and build in layers for depth"
metadata:
  node_type: memory
  type: feedback
  originSessionId: b9b2d9b2-088c-43c0-9450-b7c9ad5151b6
  modified: 2026-10-18T23:20:47.286Z
---

The user was angry (2026-10-18) that the SCP-096 and 3812 options looked "like a pencil". The fix is not a bigger model. Each part should be thicker so the figure still reads as slim but has mass.

Build every model in **layers**:
- a core box,
- overlay boxes stacked on it (Minecraft outer-layer style, 0.5-1px proud),
- secondary forms: ribs, shoulder blades, muscle groups, knuckles, kneecaps, collarbones, belly, spine ridge.

That way every view has silhouette depth and relief. Rough minimum for a lanky humanoid: limbs 3-4px across, torso 7-8px wide and 4-5px deep, never 1-2px sticks.

**Why:** thin single-box limbs read as flat wire figures next to the chunky Minecraft mobs.

**How to apply:** this goes for every new or reworked mob (see [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_cube_mob_pipeline|dimensions-cube-mob-pipeline]] and [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_scp_fandom|dimensions-scp-fandom]]). Check the silhouette from the front and the side before showing options.

Applied 2026-10-18: 096 (scale 0.125) went from arms 2 px, ribs 10x5 to arms 3.5, thighs 5, shins 4, ribs 13x7, with about 30 layer parts on Fix joints (71 parts in all). 3812 (scale 0.195) went to 3.5 px arms, 4 px legs, a 9x5 body, plus clothing and armour layers through `layers()` in mobs_scp3812.js. The thin versions are kept as lib/*.thin.bak. Rule of thumb: a limb's stud thickness (px x scale) should be roughly 0.45-0.8 studs, never below about 0.4.
