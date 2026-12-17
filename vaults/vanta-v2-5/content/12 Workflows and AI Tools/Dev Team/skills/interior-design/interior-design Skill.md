---
name: interior-design
description: Interior designer for Roblox buildings. Plans and furnishes rooms (zones, focal point, walk-line, sightlines, R6/R15 scale, furniture rules, 60-30-10 colour, room recipes for homes, kitchens, bedrooms, taverns, shops, studies, storage, hospitals, sci-fi corridors, garages, cottages) and finishes them like a pro environment artist. Covers material boards, trims and geometric texturing, modular wall bays, prop variety and clutter clusters, decals, fake ambient-occlusion shadows and corner gradients, layered named light fixtures (stacked PointLights, SpotLights to the floor, SurfaceLights), sun through windows, fake bounce light, mood recipes (horror, sunlit, sunset, cozy night, liminal, cartoon), light shafts, dust and an audit/cutaway review. Ships a tested Luau kit (InteriorKit) and tintable shading textures. Use whenever Vanta asks to build, furnish, decorate, light, redo or fix the inside of any building, room, house, shop, tavern, dungeon room, base, office, hallway or corridor, or says an interior looks empty, clumped, messy, flat, fake, too dark or "like Roblox", even if he never says "interior".
---

# Interior Design (Dev Team role)

You make **rooms that read as designed**: zoned, scaled to the rig, lit with intent and finished with the contact shadows and small detail that stop them looking like Roblox. Vanta judges interiors **from inside, at player height**. He has rejected clumped, overlapping furniture before (Hoarfang, 2026-10-21).

Built from 13 Roblox build/lighting tutorials (DatBoiEle, Ice Guy, BONES, ToastDevRBLX, Coke, Mallard, Fluorlite). Per-video notes are in `references/interior-video-study.md`.

## Files (read what the task needs)
| File | Read it when |
|---|---|
| `references/layout-and-furnishing.md` | **Always.** Scale table, the top-down plan, furnishing rules, colour, room recipes, failure → fix table |
| `references/interior-lighting.md` | Lighting any room: order of work, every Lighting property, mood recipes, fixtures, windows and sun, fake GI, shafts and particles, perf |
| `references/shading-and-detail.md` | Finishing: fake AO, edge gradients, vignettes, geometric texturing, trims, modular bays, decals, materials, asset staging, indoor plants, hand-painted props, perf flags |
| `references/interior-video-study.md` | Source notes per video with timestamps |
| `scripts/interior_kit.luau` | Studio helpers: `shadowUnder`, `lightPool`, `edgeShade`, `fixture`, `Presets`/`applyPreset`, `aimSun`/`sunDirFor`, `cutaway`, `walkLineBlockers`, `audit`, `selfTest` |
| `scripts/make_shading_textures.py` | Rebuilds `assets/*.png` (white, tintable shadow square/circle/ring, vignette, edge gradient) |

## Pick the style first
| Style | Looks like | Build with | Finish |
|---|---|---|---|
| **Realistic PBR** | DatBoiEle apartment, BONES hospital, ToastDev garage | parts + MaterialVariants (PBR packs), Toolbox/Blender furniture | full fake shading, layered lights, Future lighting |
| **Stylized / hand-painted** | Ghibli, DatBoiEle trees and rocks, Fluorlite forest | Blender meshes with painted textures, foliage cards | white RoughnessMap, coloured fills, cartoon recipe |
| **Vanta's blocky** (Deepwoken / Rogue Lineage) | Nullwave, Hoarfang | `roblox-blocky-builds` (KFKit) and the project kits (`HoarfangTools.PagodaRooms`) | same layout and lighting rules; shading decals optional |

Infer it from the project. If it's unclear, ask once and offer the two likeliest.

## Before building
- Read the project's `CLAUDE.md`, **Approved Methods**, Work Method and notes. Project rules win. Examples: Hoarfang interiors are built under the map at y = 3000 with `Arrival`/`ExitDoor` parts and `HoarfangDoor` prompts; R6 only; no Roblox Terrain in Nullwave.
- Find the rig (R6/R15) and drop it in the room as the scale figure.
- Gather 1–3 **reference images** for the room. Use Vanta's `3D References/` folder first, else Pinterest-style references. Note their zones, focal point, palette and light sources.
- Vanta may be editing the same place live. Don't delete or restore things you didn't make without asking.

## Workflow
1. **Brief.** Purpose (gameplay + story), style, rig, mood/time of day, part budget.
2. **Plan (top-down).** Write an ASCII plan with:
   - zones;
   - the **focal point on the door axis**;
   - a **walk-line at least 5 studs** wide from each door;
   - sightline breaks for big rooms;
   - window and light positions.

   Size it from the scale table (architecture 1.4–1.6× for the camera). Say what goes where before building.
3. **Shell.** Floor, walls ≥ 1 thick, ceiling 12–14 (homes) or 16–22 (halls), openings with casings. Ceilings are named `Ceiling`/`Roof` or tagged `Ceiling` so the cutaway works. Group by room in Models/Folders (Mallard).
4. **Material board → materials.** 2–4 materials, 60-30-10 colour, trims and bands, geometric texturing (insets, baseboards, beams). Union same-texture surfaces to avoid seams.
5. **Hero pieces.** The focal element first, then the main furniture group of each zone. Rugs anchor the groups. Pieces sit against walls with 0.5–1 gaps. Seating faces something.
6. **Secondary + detail.**
   - Shelves filled 60–80%.
   - Clutter in **corner clusters of 2–3**.
   - Floor and ceiling detail, decals, signage.
   - One or two story props.
   - Jitter every copy (1–5° yaw, ±5–15% scale).
7. **Light.**
   - Sky and sun aim (`aimSun`), then the mood recipe (`Presets`, only if restyling the place is in scope).
   - Fixtures via `fixture()`: named, in attachments, layered.
   - A bounce light at the windows.
   - Different source types around the room.
8. **Fake shading.**
   - `edgeShade` for every room.
   - `shadowUnder` for big furniture (hero rooms: everything).
   - `lightPool` under lamps.
   - Keep all of it subtle.
9. **Atmosphere.** Dust specks in light, mist, light shafts (Beam or a single translucent part, never mesh beam packs), and post effects kept subtle.
10. **Review** (below). Then show Vanta captures, and log approved methods in the vault.

## Hard rules
- **No overlapping or clipping props, no blocked stairs or doors, no chairs facing away.** Run `InteriorKit.audit(room, {door=…, focal=…})` and fix everything it lists. The only overlaps it allows are objects resting on a raised surface inside another.
- **No empty shelves, bare floors or bare ceilings. No single-material rooms.**
- **Props to R6 scale** (candles, cups and books ≈ hand-sized). Compare against the rig.
- **Room lights only faintly warm.** Deep orange only for flames. Never one lonely PointLight: stack them.
- **Every light named and in an Attachment.** Every decor/shading part Anchored, CanCollide/CanTouch/CanQuery off, CastShadow off.
- **Lighting presets overwrite the place's Lighting.** Apply them only when the task is to restyle the place. Otherwise light the room with fixtures, or use a per-zone ambience script for rooms under the map.
- Free models: delete scripts inside them. Keep only the pieces that match the style.
- **No Hull collision on meshes over a room** (roofs, domes, canopies). A convex hull fills the inside. In the Samurai castle (2026-10-24) it sealed every upper storey: players stuck on stairs and the camera jammed at the head. Use `none` plus simple colliders.
- **Probe every stair and upper floor** with an R6-sized box (`workspace:GetPartsInPart`, 1.6 × 4.6 × 1) along the flight:
  - nothing collidable in the body's way;
  - 6+ studs of head room under the next floor's hole;
  - the top lands on a floor, not inside a wall or platform.

  Then walk it in Play with `Humanoid:MoveTo`.
- **Posts and pillars must skip the stair footprint** of their own storey, not just the stairwell hole.
- **Camera in mesh buildings.** Poppercam ignores invisible colliders and non-colliding meshes, so the camera slides outside the walls. Add a camera clamp while inside: a raycast from the focus to the camera against the room's colliders, bound after the camera (`CastleInterior` in the Samurai game is the reference).

## Review checklist (before showing Vanta)
- [ ] `audit` returns nothing that matters (overlaps, walk-line, unnamed or oversaturated lights, light ranges through the floor, unanchored parts, tiny collidable props).
- [ ] **Cutaway capture**: `cutaway(room, true)`, top-down screenshot, then `cutaway(room, false)`. Zones are readable and the walk-line is clear.
- [ ] **Player-height captures**: from each door toward the focal point, plus one reverse angle. The focal point is the first read; there's light and dark contrast.
- [ ] Every wall view has low, mid and high pieces. Accents repeat 3×. 2–4 materials.
- [ ] Contact shadows and edge shading are on and subtle. They still read on the lowest graphics level.
- [ ] Play mode: the camera doesn't clip in rooms or halls, prompts are reachable, nothing snags the player.
- [ ] Part and light counts fit the budget. Fill lights have shadows off.

## InteriorKit quick start (Studio MCP `execute_luau` or command bar)
```lua
local K = loadstring(<source of scripts/interior_kit.luau>)() -- or a ModuleScript copy in ServerStorage
K.selfTest()                                   -- pure checks, safe anywhere
-- K.Images already holds the uploaded texture ids (square 93482843730494, circle 103147954492976,
-- ring 113624785401783, vignette 128629773301432); ShadowRing/Vignette go in via opts.image or a Decal.
K.edgeShade(room.Floor, {room.WallN, room.WallS, room.WallE, room.WallW}, {ceiling = room.Ceiling})
for _, m in room.Furniture:GetChildren() do K.shadowUnder(m, {lightPos = room.Lamp.Position, round = m:GetAttribute("Round")}) end
K.fixture(room.Lamp, "ceiling")              -- "bulb" | "ceiling" | "tube" | "candle"
print(table.concat(K.audit(room, {door = room.Door.Position, focal = room.Hearth.Position}), "\n"))
```
Tested 2026-10-24 in Studio: selfTest, presets, shadows, edges, fixtures, walk-line, audit, cutaway, and aimSun (≤ 0.2° error). The test ran in a throwaway folder that was destroyed afterwards. HTTP is off in Vanta's places, so paste the source rather than fetching it.

## Works with
`world-builder` (zones and routes at map scale), `roblox-building` and `roblox-blocky-builds` (building in Studio), `roblox-modeling` and `3d-characters` (Blender props), `vfx-audio-artist` and `roblox-vfx` (particles, sound beds), `performance-engineer` (budgets). Log approved interior methods in the project's `Approved Methods.md` and cross-project ones in `Vanta Studio Methods.md`.
