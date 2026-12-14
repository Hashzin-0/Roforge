---
name: armory-rooms-feedback
description: "Developer's corrections on the slot-machine armory rooms (2026-10-29) - box skulls read \"AI\", no neon halo rings, holders must touch the gun, check rooms in Play not just Edit"
metadata:
  node_type: memory
  type: feedback
  originSessionId: f7638e34-24a1-438c-8849-7bdeb7d773b9
  modified: 2026-10-30T02:18:01.463Z
---

Corrections from the developer on the armory rooms (the Roll screen backdrops, builders in `.ai/armory/`):

- **Primitive box skulls "look AI".** A skull made of a cube with two red squares was rejected. Build recognisable props as real carved shapes (CSG unions/subtractions in Edit mode: domed cranium, sockets, cheekbones, nose, gapped teeth, jaw) or as our own pixel art, and offer A/B/C.
- **No neon halo rings behind items** ("what is this purple and yellow crescent shit"). Show rarity with materials, gems or colour instead.
- **Holders must visibly touch what they hold** ("some guns arent properly being held on there mount"). Never place clamps from a bounding box; measure the item's real underside (raycast against its meshes) and seat the item against its backing.
- **Rooms need decoration and polish**, not bare walls of bays: themed props, stencils, trims, grime, wide-screen extras.

- **Show an in-game before/after early.** Asked for Mk I's board-and-sign layout on Mk II/III, then, shown an in-game wipe slider of the polished rebuilds against the current rooms, kept the current ones ("keep the before"). A quick swap in a playtest (the build staged in ServerStorage and moved into `ReplicatedStorage.Armories` for that session only) shows the real choice before hours of polish.

**Why:** the first Mk II/III pass looked generic and floating; the developer judges by in-game screenshots.

**How to apply:** for any built prop or room, check close-ups for contact and for "generated-looking" primitives before showing. Also check rooms in Play, not only Edit: in play, the cabinets' own lights (range 30) washed the room out yellow, and the Edit preview never showed it because its cabinet copy had no lights. See [[options-before-building]] and [[vfx-feedback]].
