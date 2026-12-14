---
tags: [roblox, maps, fps, port, forklift, pallet, geometry, recipe]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/BasePart
  - https://create.roblox.com/docs/reference/engine/classes/MeshPart
  - https://create.roblox.com/docs/workspace/collisions
---
# FPS Port Forklift and Pallet Static Fit Options

Test 004 records a rebuilt forklift and separate pallet dressing, but no paired placement or fit measurements. [[FPS Port Forklift Silhouette Recipe]] and [[FPS Port Cargo Staging Prop Recipes]] contain proposed dimensions, not recovered measurements. This note checks those shapes together as static art options. It does not describe a working vehicle, safe load, or gameplay requirement.

## Existing proposal fit check

Use pallet-local axes from [[FPS Port Cargo Staging Prop Recipes]]: X is the 4.6-stud pallet length, Y is up, and Z is the 3.8-stud depth. The proposed three runners sit at Z = −1.4, 0, +1.4; each is 0.55 studs thick along Z. The current forklift tines are 0.50 studs wide, with centers at local X = ±1.15.

A side-entry pose needs the forklift rotated so its local +Z fork direction points along pallet +X. That maps forklift X spacing onto pallet Z. In that orientation, each current tine occupies Z = 0.90…1.40 or −1.40…−0.90. An outer runner occupies Z = 1.125…1.675 or −1.675…−1.125. The overlap is 0.275 studs on each outer runner. The current tine spacing therefore does not clear the current three-runner pallet in this pose.

The Creator Hub documents BasePart.Size, mesh collision fidelity, and physical collision controls. The fit values and alternatives below are calculations from the two linked proposed recipes, not values supplied by Roblox or measured from Test 004. [BasePart](https://create.roblox.com/docs/reference/engine/classes/BasePart) · [MeshPart](https://create.roblox.com/docs/reference/engine/classes/MeshPart) · [Collisions](https://create.roblox.com/docs/workspace/collisions)

## Option 1 — keep the props separate

Keep the forklift's existing 5.6 × 7.7 × 11.8-stud envelope and ±1.15 tine spacing. Keep the pallet at its existing 4.6 × 0.55 × 3.8-stud size with all three runners. Stage the forklift nearby but leave the fork tips outside the pallet bounds. Do not raise the pallet or imply that it is carried.

**Tradeoff:** preserves both existing silhouettes and avoids a false contact pose. It gives up the readable forklift-loading composition.

## Option 2 — keep the forklift, adapt a pallet variant

Keep the existing forklift dimensions, tine width, and tine centers. Make a separate proposed pallet variant with these values:

| Part | Proposed size X × Y × Z | Placement |
|---|---|---|
| Pallet envelope | 4.6 × 0.55 × 4.6 | X length, Y height, Z depth |
| Seven deck boards | 4.36 × 0.09 × 0.50 | centers Y = 0.505; Z = −1.8, −1.2, −0.6, 0, +0.6, +1.2, +1.8 |
| Two long runners | 4.2 × 0.28 × 0.55 | centers Y = 0.32, Z = −1.75, +1.75 |
| Runner support blocks | 1.1 × 0.18 × 0.48 | two per runner at X = −1.45, +1.45, with each block centered under its runner |

The deck boards have 0.10-stud gaps and 0.25-stud edge margins in Z. Each runner stays inside the 4.6-stud depth with 0.275-stud outer margins. The inner edge of each runner is 1.475 studs from the centerline. An original tine centered at ±1.15 with 0.50 width ends at ±1.40, leaving 0.075 studs to the nearest runner.

Rotate the forklift +90° around Y relative to the pallet, so its local +Z direction aligns with pallet +X. Using the forklift's ground-center pivot, place the root at pallet-local (-6, 0, 0). The fork section begins at pallet-local X = −2.75 and ends at X = +1.75; the pallet spans −2.30…+2.30. This leaves 0.45 studs before the entry edge and 0.55 studs before the far edge. Raise the pallet base to Y = 0.91: the pallet deck-board underside is then at Y = 1.37, matching the proposed tine top (1.28 + 0.09).

**Tradeoff:** leaves the forklift silhouette unchanged, but makes the pallet 0.8 studs deeper and removes its center runner. The wider, two-runner variant needs separate visual review.

## Option 3 — keep the three-runner pallet, adapt the fork variant

Keep the existing 4.6 × 0.55 × 3.8-stud pallet and its three runners. Make a separate proposed display-only fork variant:

- Keep each tine 4.5 studs long and 0.18 studs thick.
- Change tine width from 0.50 to 0.45 studs.
- Change tine centers from local X = ±1.15 to X = ±0.70; retain center Y = 1.28 and center Z = 5.50.
- Use the same +90° relative yaw, ground-center root (-6, 0, 0), and pallet base Y = 0.91 from Option 2.

After rotation, the tine spans are Z = 0.475…0.925 and −0.925…−0.475. They clear the center runner's edge at 0.275 and the outer runners' inner edge at 1.125 by 0.20 studs on each side. The fork-length and pallet-edge margins remain the same as Option 2.

**Tradeoff:** preserves the existing pallet design and gives the three rails clearance, but changes the proposed forklift's visible tine spacing and width. Keep it as a separate model variant until the silhouette is reviewed.

## Later visual and collision checks

1. Compare the separate-prop composition with both static-fit options from the warehouse entrance and the same first-person view. **Done when:** each pose reads clearly and no variant blocks the aisle or a route landmark.
2. Check the static-fit tine/runner gaps at close range and from the spawn view. **Done when:** no visible mesh intersections occur and the measured clearances match the selected proposal.
3. Check the pallet, forklift visuals, and any collision proxy independently. **Done when:** the intended static props do not create an accidental obstruction, touch trigger, cover surface, or weapon-ray result.
4. Record the selected visual option only after a later target-map review. **Done when:** the vault distinguishes that review result from these unbuilt proposals.

For the warehouse envelope and staging strips, see [[FPS Port Warehouse Interior Aisle and Rack Recipe]]. For the separate pallet and forklift source dimensions, see [[FPS Port Cargo Staging Prop Recipes]] and [[FPS Port Forklift Silhouette Recipe]]. All rotations, geometry changes, placements, and clearances in this note are proposed; no fit has been built or tested.

**Back:** [[Maps and Level Design Index]]