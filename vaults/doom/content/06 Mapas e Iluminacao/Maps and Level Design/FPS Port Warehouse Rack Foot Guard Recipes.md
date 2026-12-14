---
tags: [roblox, maps, fps, port, warehouse, rack, props, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/BasePart
  - https://create.roblox.com/docs/workspace/collisions
  - https://create.roblox.com/docs/parts/materials
---
# FPS Port Warehouse Rack Foot Guard Recipes

Test 004 v6 shows rack frames and loaded bays, but no rack guards are identified or measured. These are proposed decorative details derived from the rack envelope in [[FPS Port Warehouse Interior Aisle and Rack Recipe]]. They are not industry safety specifications and do not make a rack safe to use.

## End-post blockout

Use four identical guards at the aisle-facing uprights at the two ends of the proposed rack run:

| Bank | X center | Z centers | Guard size X × Y × Z |
|---|---:|---:|---:|
| Left rack | −9.42 | −12, +12 | 0.72 × 0.90 × 0.72 |
| Right rack | +9.42 | −12, +12 | 0.72 × 0.90 × 0.72 |

Center each guard at Y = 0.45, so its bottom sits on the floor. The centers align with the proposed aisle-side uprights at X = ±9.12 and Z = ±12. Their X envelopes overlap the upright envelopes by 0.18 studs. Their inner edges stop 0.06 studs outside the proposed X = ±9 aisle boundary, so the guard bodies do not narrow the nominal 18-stud aisle. Apply a 0.06-stud, one-segment bevel to exposed edges. Reuse one mesh or Part shape for all four instances.

## Exact visual options

| Option | Body | Accent | Tradeoff |
|---|---|---|---|
| Rust guard | Metal, RGB(190,77,43), full 0.72 × 0.90 × 0.72 body | None | Simple repeated warm marker; the bright color may pull attention from the rack beams. |
| Charcoal guard with aisle-side plates | Metal, RGB(42,48,54), same envelope | Two Metal plates, RGB(190,77,43), each 0.62 × 0.16 × 0.04; center at Y = 0.28 and 0.62 on the aisle-facing X face | Breaks up the dark body with two small high-contrast blocks; adds one reusable accent mesh and can disappear at distance. |

For the plate option, set each plate center 0.02 studs beyond the guard face and align Z with the guard center. The left-bank plates face +X and the right-bank plates face −X. Keep the guard body's color identical at both ends; do not alternate unrelated colors bay by bay. These colors and the Metal material are proposals, not properties recovered from Test 004's lit screenshot. Roblox exposes BasePart.Color and Material as separate properties. [BasePart](https://create.roblox.com/docs/reference/engine/classes/BasePart) · [Materials](https://create.roblox.com/docs/parts/materials)

## Collision and review options

- **Decor only:** Anchor the guard and set CanCollide, CanTouch, and CanQuery to false. This keeps the proposal visual; confirm the query behavior against the current collision policy.
- **Separate blocker:** Keep the detailed visual non-colliding and add one simple proxy only if a later map review explicitly calls for an obstruction. Test route clearance and camera/weapon rays separately. Mesh collision fidelity describes the hitbox shape, not whether a guard should become cover. [Collision guidance](https://create.roblox.com/docs/workspace/collisions)

Later visual checks:

1. Compare the rust body and charcoal/plate options from both warehouse approaches. **Done when:** the guards read as rack-end accents and do not become a stronger landmark than the forklift or aisle.
2. Recheck the proposed 18-stud aisle with all four guards. **Done when:** the measured guard bounds remain outside the X = ±9 aisle faces and don't intrude into the loading threshold.
3. Review every collision/query choice separately from the visible mesh. **Done when:** the chosen display doesn't accidentally create a climb, obstruction, cover, touch event, or ray result.

Use [[FPS Port Warehouse Interior Aisle and Rack Recipe]] for the rack coordinates, aisle, cargo, and light options. Use [[FPS Port Warehouse Interior Floor and Threshold Recipes]] for the proposed indoor floor and doorway. All guard geometry/colors are unbuilt proposals; Test 004 does not establish their presence or use.

**Back:** [[Maps and Level Design Index]]