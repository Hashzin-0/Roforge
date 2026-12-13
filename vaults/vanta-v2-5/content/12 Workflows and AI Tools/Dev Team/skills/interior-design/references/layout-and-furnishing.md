# Layout and furnishing

How to plan and furnish a room so it reads as designed, not dumped. Sources are listed at the end and in `interior-video-study.md`. Vanta's own rules (from the Hoarfang interiors he rejected for "clumped" furniture) are marked ★.

## 1. Scale for Roblox (R6 default)

An R6 character is 5 studs tall and about 4 wide with arms. The collider is narrower: in R6 only the torso and head collide. R15 is about 5.5 studs. **Always drop the game's real rig into the room before building** (Coke, BONES), because "R6 is shorter than R15".

Rule of thumb: furniture the player **touches or sits on** follows the body (about 1 stud ≈ 0.35 m for R6). **Architecture** (doors, ceilings, hallways) is scaled up 1.4–1.6× so the third-person camera fits. Without that, the camera pops in and clips through walls in small rooms.

| Element | R6 size (studs) | Notes |
|---|---|---|
| Door opening | 5 wide × 8 tall | R15: 5 × 9. Handle at 3 |
| Ceiling, home | 12–14 | Below 11 the camera scrapes the ceiling |
| Ceiling, hall / tavern / shop | 16–22 | Exposed beams can hang lower than the ceiling |
| Hallway | ≥ 8 wide (2× the player), 10–12 comfortable | |
| ★ Main walk-line | ≥ 5 clear | From the door to the focal point |
| Gap between furniture | ≥ 3 | Squeeze paths; secondary only |
| Smallest room | 16 × 16 inside | Bathroom or closet can be 10 × 12 |
| Wall thickness | ≥ 1 | Thinner walls leak light (Ice Guy, BONES) |
| Table top | 3 high; dining 4 × 8 seats 6 | Coffee table 1.5–2 high |
| Chair | seat 2 high, 2 × 2 | Pull out 0.5–1 from the table, slight random yaw |
| Sofa | 7–9 long, 3 deep, seat 2, back 3.5 | |
| Counter / bar | 3.5 high, 2 deep | Bar stool 2.5–3 |
| Bed | single 4 × 7, double 6 × 7, top at 2 | Headboard against a wall |
| Bookcase / shelf | 6–8 high, 1–1.5 deep | |
| Window | sill at 3, 5–6 tall | Big enough to let the sun in (Ice Guy) |
| Stairs | rise 1, run 1.5–2, width ≥ 5, ★ headroom ≥ 6.5 | ★ The last tread lands flush on the floor |
| Wall art | centre at 4.5–5.5 (head height) | Groups of 1 or 3 |
| ★ Small props | candles, cups and books sized to the R6 hand (≈ 0.3–0.6) | Vanta flagged oversized candles |

## 2. Plan before placing (the top-down sketch)

Write this out before touching Studio (Mallard: "have a plan"), as a short ASCII plan:

```
+----------N wall (window wall: sun comes from here)---------+
| [shelf]        [ TV console ]            [plant]          |
|                                                           |
|   (armchair)   [==rug== coffee table ==]   [  sofa  ]     |
|                                                           |
| [side table]           walk-line  ====>   [fireplace]* <- focal
D (door)                                                    |
+-----------------------------------------------------------+
```

1. **Purpose.** What happens here in gameplay (shop counter, quest NPC, hideout, loot) and in the story (who lives here, what just happened)?
2. **★ Zones.** Split the room into 2–4 zones by activity. For example: hearth/seating, dining, sleep, storage, work. One zone = one furniture group.
3. **★ Focal point.** One hero element: hearth, throne, bar, window view, TV wall or altar. Put it on the **door axis** or at the end of the walk-line, so it's the first thing seen on entry.
4. **★ Walk-line.** Keep a clear path at least 5 studs wide from every door to the focal point and between zones. Doors swing clear. Stairs and wells stay unblocked.
5. **Sightlines.** In a big room or hallway, break the view so the player can't see everything from the door. Use a partition wall, a stack of crates, a shelf run or a column (Ice Guy tip 4). In a small room, don't block the focal point.
6. **Light sources.** Mark where daylight and fixtures will be *before* furnishing. Place furniture so light falls across it: DatBoiEle put the window so the sun striped half the couch.

## 3. Furnishing rules

- **★ Against the walls, with gaps.** Big pieces sit against walls or in floating groups anchored by a rug. Leave 0.5–1 between a piece and the wall or its neighbour. Never let props intersect (`InteriorKit.audit` finds overlaps).
- **Rug anchors a seating group.** The front legs of the sofa and chairs sit on it, and the coffee table is centred on it (DatBoiEle's apartment).
- **Seating faces something:** the focal point, a TV, a fire, or each other. ★ No chair faces a wall or faces away from its table.
- **Height rhythm.** Every wall view should mix low (side table), mid (counter, sofa back) and high (shelf, wall art, pendant lamp) pieces. A flat band of same-height furniture reads as amateur.
- **Repetition with variation.** Reuse a small kit, but jitter every copy by 1–5° of yaw and ±5–15% scale, and swap colour or material (Ice Guy tip 1, Mallard). Exactly aligned copies look procedural.
- **Group in odd numbers** (1, 3, 5) for decor: three books, three frames, a cluster of three jars.
- **★ Clutter = small corner clusters of 2–3 items**, not even sprinkling. Put clusters on surfaces (tables, shelves, counters) and in corners. Leave negative space so the eye can rest.
- **No empty shelves** (Ice Guy). A shelf must hold something: books, jars, boxes. Fill it about 60–80% and leave some gaps.
- **The floor and ceiling are not empty.** Floor: rugs, decals for stains and cracks, papers, a drain, rubble in corners. Ceiling: beams, pipes with brackets, vents, sprinklers, lamp runs (ToastDev, Ice Guy tip 5).
- **Storytelling props.** A half-eaten meal, an open book, a coat on a chair, a toppled crate in a raided room. One or two per room, near the focal point.
- **Era and style consistency.** All furniture comes from one style family. One odd modern piece in a medieval cottage breaks it.
- **Gameplay first.** Keep ProximityPrompts reachable (≤ 8 studs, not behind props). Make decor non-collidable where the player might snag on it. Collision should follow the walk-line, not every chair leg.

## 4. Colour and materials

- **60-30-10.** 60% neutral base (walls, floor), 30% secondary (wood furniture, fabrics), 10% accent. Pick 1–2 accent colours and **repeat each accent in at least 3 places**: pillows, art, lamp shades, books. DatBoiEle used whites + wood + complementary gold/yellow and blue.
- **Complementary accents** (blue/orange, purple/yellow) give pop. **Analogous** (teal/green/blue) gives calm.
- **Material variety.** 2–4 materials per room, never one material everywhere. Ice Guy's all-rust room "reads dull". Add contrast: wood vs fabric vs metal vs stone.
- **Trim bands.** A painted stripe, baseboard, wainscot or chair-rail repeated on every wall and pillar ties a space together (ToastDev's green garage band, BONES' hazard strips at every height step).
- **Walkable floor value** should differ from the walls so the space reads at a glance (world-builder rule).

## 5. Room recipes

| Room | Zones | Focal | Must-have pieces | Clutter and story | Light |
|---|---|---|---|---|---|
| Modern living room (DatBoiEle) | seating, TV, reading corner, kitchen island | window wall or TV wall | L-sofa on a rug, coffee table, wall TV over a low console, accent chair + round side table by the window, pendant over the coffee table, wall shelves, plants in corners, triptych art | books on the table, cushions in the accent colours, a game console | sun stripes through floor-to-ceiling windows; pendant + sconces; skylight hole for the back of the room |
| Kitchen | cook line, island/eat | island or range hood | counters along walls (3.5 high), island with 3 stools, fridge, upper cabinets, pendants over the island | bowls, plates, cutting board, plant | tube or under-cabinet SurfaceLights, pendants |
| Cottage / medieval home (★ Hoarfang) | hearth, table, sleep, storage | fireplace on the door axis | hearth with a stone surround, table + 2–4 stools, bed or futon in a corner, chest, shelf with jars | pot on the fire, bread on the table, boots by the door | fire PointLight (saturated flame colour is OK here) + candles + window light |
| Tavern / mead hall | bar, long tables, fire, private corners | bar back-wall or fire pit | bar counter with kegs behind, 2–6 long tables with benches, fire pit or hearth, chandelier | mugs, plates, spilled cards | chandelier ring of candles, fire, low warm ambient |
| Shop | counter, display, back stock | counter + shopkeeper | counter facing the door, wall shelves full of stock, display tables in the middle with walk loops around | price tags, crates of stock, a sign | bright, even; spotlights on displays |
| Study / office | desk, shelves, seating | desk under a window or facing the door | desk + chair, bookcases, rug, armchair + lamp | papers, open book, mug, globe | desk lamp (spot), window, warm low ambient |
| Bedroom | sleep, dress, sit | bed headboard wall | bed centred on a wall with nightstands both sides, wardrobe, rug under the lower 2/3 of the bed | clothes on a chair, books on a nightstand | 2 bedside lamps, soft ceiling light |
| Storage / mine (Ice Guy) | aisles, loading, office corner | lit back wall or exit | shelf rows with items, crate stacks (varied size and rotation), tarps, barrels, floodlights | decals for stains, rubble, cables | spot/surface lights that actually cast where they point; shadowy aisles |
| Abandoned hospital (BONES) | hallway, side rooms, nurses' station | lit window or doorway at the end | modular wall/window bays, benches, gurneys, blockades | dirt decals, papers, broken glass | cold teal fluorescents at half brightness, black atmosphere |
| Sci-fi corridor (BONES) | walkway, side bays, door ends | lit opening at the far end | raised centre walkway, hazard edge strips, X-brace pillars, arched ceiling frames, wall bays with inset panels | crates against walls, red indicator lights | one hero colour (amber), paired bay lights = bright/dark rhythm |
| Parking garage / liminal (ToastDev) | lanes, bays, elevator lobby | elevator door | pillar grid, painted trim band, ceiling pipes and beams, sprinklers, floor markings, signage | handicap/EXIT/ONLY decals | green-graded fluorescents, fake light shafts, dust specks |

## 6. Common failures (and the fix)

| Looks like | Cause | Fix |
|---|---|---|
| "Clumped, messy" ★ | props overlapping, no zones, no walk-line | zone plan, walk-line ≥ 5, gaps, run `audit` |
| "Empty, boring" | few prop types, bare floor/ceiling, empty shelves | more kinds of props, floor/ceiling detail, fill the shelves |
| "Flat, fake Roblox look" | no contact shadows, uniform lighting | fake AO + edge shading (`shading-and-detail.md`), varied light sources |
| "Procedural" | identical copies on a grid | jitter yaw and scale, swap variants, break the rhythm once |
| "Cramped camera" | ceiling < 11, halls < 8 | scale the architecture up, not the furniture |
| "Toy-sized" or "giant" props | props not checked against the rig | rig in the room, compare against the table above |
| "Can't see what's in the room" | everything visible from the door, or nothing | break sightlines in big rooms, keep the focal point visible |

Sources: Vanta's Hoarfang feedback (2026-10-21); DatBoiEle realistic interiors; Ice Guy 5 tips; ToastDevRBLX garage; BONES sci-fi and hospital; Coke cabin; Mallard large maps; general interior design practice (zones, focal point, 60-30-10, odd groupings, layered lighting).
