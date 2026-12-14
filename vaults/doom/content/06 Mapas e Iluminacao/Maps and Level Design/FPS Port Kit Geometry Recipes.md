---
tags: [roblox, maps, fps, port, geometry, recipe]
updated: 2026-11-01
sources:
  - https://www.hapag-lloyd.com/content/dam/website/downloads/local_info/HPL-CONTAINER-SPECIFICATION.pdf
  - https://www.sinotrans.co.jp/en/ocean/service/equipment/container1.jsp
  - https://create.roblox.com/docs/physics/units
  - https://create.roblox.com/docs/reference/engine/classes/BasePart
  - https://create.roblox.com/docs/tutorials/curriculums/core/building/greybox-a-playable-area
  - https://create.roblox.com/docs/studio/importer
  - https://create.roblox.com/docs/workspace/collisions
  - https://create.roblox.com/docs/reference/engine/classes/SurfaceGui
---
# FPS Port Kit Geometry Recipes

Reusable no-upload geometry recipes for the fictional port map in [[FPS Port Match Vertical Slice]]. Dimensions marked **Test 004** were recorded in Test 004 - FPS Port Map Greybox and Theme. Dimensions marked **Proposed** are exact blockout values to test later, not measurements from a built place. The 10-by-10 map grid uses 16-stud modules, so these parts snap cleanly to its route grid. Test 004's later Blender rebuild found that part-on-part ribs read like wood and z-fought; prefer waves modeled into the container wall for close or competitive views.

## Scale and container sizes

Roblox documents one stud as about 28 cm. This is a convenient conversion assumption for a visual blockout, not a requirement that Roblox containers match real freight dimensions. Hapag-Lloyd's standard general-purpose container specification lists external 20 ft dimensions as 6,058 × 2,438 × 2,591 mm and 40 ft as 12,192 × 2,438 × 2,591 mm. Sinotrans reports the same external dimensions for its standard 20 ft and 40 ft dry containers and 2,896 mm height for its 40 ft high cube. Convert each value by dividing millimeters by 280, then round to whole-stud dimensions that are easy to assemble.

| Type | Published external L × W × H | Converted studs (approx.) | Proposed blockout X × Z × Y |
|---|---:|---:|---:|
| Standard 20 ft | 6,058 × 2,438 × 2,591 mm | 21.64 × 8.71 × 9.25 | **22 × 9 × 9** |
| Standard 40 ft | 12,192 × 2,438 × 2,591 mm | 43.54 × 8.71 × 9.25 | **44 × 9 × 9** |
| Optional 40 ft high cube | 12,192 × 2,438 × 2,896 mm | 43.54 × 8.71 × 10.34 | **44 × 9 × 10** |

Use X for length, Z for width, and Y for height. Put the model pivot at the center of the bottom face: body center is `(0, H/2, 0)`, so it sits on a floor at `Y = 0`. The rounded 20 ft shell is close to Test 004 v1's guessed 21 × 9 × 9 body, but the test did not measure an actual shipping container.

Hapag-Lloyd lists minimum standard-container door openings of 2,337 × 2,261 mm (about 8.35 × 8.08 studs). Those are published physical opening dimensions, not the dimensions of the decorative closed door face below. See the [Hapag-Lloyd container specification](https://www.hapag-lloyd.com/content/dam/website/downloads/local_info/HPL-CONTAINER-SPECIFICATION.pdf), [Sinotrans equipment dimensions](https://www.sinotrans.co.jp/en/ocean/service/equipment/container1.jsp), and [Roblox units](https://create.roblox.com/docs/physics/units).

## Container shell, ribs, and color

1. **Collision body — proposed.** Make one anchored `Part`, `Size = (L, 9, 9)` for standard height or `(44, 10, 9)` for the high-cube variant; center it at `(0, H/2, 0)`. Set `Material = Metal`, `CanCollide = true`, and `CanTouch = false`. This plain body is the simple cover hitbox.
2. **Test 004 palette — observed.** Its v2/v3 container colors were rust `(142,58,40)`, navy `(40,62,96)`, teal `(34,110,110)`, and mustard `(196,150,46)`. It used `Material = Metal`. The note reports that `CorrugatedSteel` was not a valid material in that build; make corrugation from geometry instead.
3. **Long-side corrugation — use a wall mesh for the detailed pass.** Test 004 v6 reports trapezoid wave geometry built into the wall, with `1.15`-stud pitch and `0.24`-stud depth. Its v4/v5 notes say part strips read as wood planks and z-fought, so do not use the earlier part-rib treatment for the final shell. The saved note does not include v6's exact vertex coordinates. One explicit reconstruction proposal is a repeating cross-section with pitch `P = 1.15`, depth `D = 0.24`, and profile points `(0,0)`, `(0.25P,0)`, `(0.45P,D)`, `(0.75P,D)`, `(0.95P,0)`, `(P,0)`; repeat along the full long wall and join it into the shell mesh. These point ratios are a new untested proposal, not recovered v6 geometry. Keep the roof and floor edges capped so the wave sheet has no exposed slits.
4. **Corner rails — proposed.** Add four corner posts, each `Size = (0.5, H, 0.5)`, centered at `X = ±(L/2 - 0.25)`, `Z = ±4.25`, `Y = H/2`. Add top and bottom rails along each long side, `Size = (L - 1, 0.35, 0.35)`, centered at `Y = H - 0.175` and `Y = 0.175`, `Z = ±4.25`. Keep these details non-colliding; the body remains the only cover collider.

Do not combine the old part-rib dimensions with the v6 Blender method. The earlier record gave `0.2 × (h - 0.6) × 0.5` without a reliable axis assignment; v6 later says corrugation needs to be modeled into the wall. The proposed profile above makes its own axes explicit but must be compared with the saved v6/v8 screenshots during a later authorized build.

## Closed door end

The doors face the positive-X short end. Use a dark frame color `(55,55,55)` and light lock-bar color `(190,190,180)` as proposed visual values; Test 004 only says “darker frame” and “two light lock bars,” with no exact colors.

| Part | Size X × Y × Z | Center relative to body |
|---|---:|---:|
| Door leaf A | `0.12 × 7.6 × 3.9` | `(L/2 + 0.08, 4.0, -1.98)` |
| Door leaf B | `0.12 × 7.6 × 3.9` | `(L/2 + 0.08, 4.0, +1.98)` |
| Frame side A/B | `0.18 × 8.0 × 0.18` | `(L/2 + 0.16, 4.0, ±4.1)` |
| Frame header | `0.18 × 0.2 × 8.2` | `(L/2 + 0.16, 8.0, 0)` |
| Lock bars A/B | `0.18 × 7.0 × 0.18` | `(L/2 + 0.20, 4.0, ±1.15)` |

The closed door face is decoration on top of the solid shell, so it is not an interior opening. Set detail parts non-colliding. If a route later needs a traversable container, replace the single solid body with a floor, roof, two long walls, and a back wall; leave out the door-end wall and test the opening against the player rig. Do not mistake the manufacturer’s minimum opening size for a verified Roblox doorway clearance.

## Gantry crane over the quay

Test 004 recorded yellow `(222,170,30)` Metal, `3 × 40 × 3` legs, a dark cab, a cross brace, and a `90`-stud boom over the water. Its exact count, positions, brace lengths, and orientation are not recorded. This proposed arrangement sets the boom toward negative Z, with water on that side. Make the landmark anchored, `CanCollide = false`, `CanTouch = false`, and `CanQuery = false`; it must not become unintended cover or a climb route.

| Part | Size X × Y × Z | Center (studs) |
|---|---:|---:|
| Four support legs | `3 × 40 × 3` each | `(±16, 20, 0)` and `(±16, 20, 18)` |
| Two portal crossbeams | `36 × 4 × 4` each | `(0, 40, 0)` and `(0, 40, 18)` |
| Longitudinal top rails | `4 × 4 × 18` each | `(−16, 40, 9)` and `(+16, 40, 9)` |
| Water-side boom | `4 × 4 × 90` | `(0, 42, −45)` |
| Operator cab | `5 × 5 × 6` | `(0, 36, 8)` |
| Trolley block | `6 × 3 × 6` | `(0, 37, −12)` |

On each of the two portal planes (`Z = 0` and `Z = 18`), add an X brace across the leg span. Use four diagonal `1 × 1 × 48.17` parts total. Their centerline endpoints are the opposite near-top/far-bottom corners of the rectangle from `X = −16` to `+16` and `Y = 2` to `38`; set each part's long axis between its endpoints. The diagonal length is `sqrt(32² + 36²) = 48.17` studs. If the boom needs a stronger container-crane silhouette, add a second, water-side stay from `(0,38,-4)` to `(0,18,-24)`: `1 × 1 × 28.28`, also non-colliding. These sizes are geometry proposals, not Test 004 measurements.

Keep the boom in the spawn camera's landmark view. Test 004's v3 container stack fixed the open-apron spawn shot but hid the crane; geometry detail does not fix that route-layout conflict. See [[FPS Port Match Vertical Slice]] and [[Routes Landmarks and Sightlines]].

## Small jib crane prop

Use this secondary silhouette near a warehouse or dock edge, outside the combat route. All parts are anchored and non-colliding.

| Part | Size X × Y × Z | Center |
|---|---:|---:|
| Base pad | `8 × 1 × 8` | `(0, 0.5, 0)` |
| Mast | `3 × 32 × 3` | `(0, 16, 0)` |
| Horizontal jib | `24 × 2 × 2` | `(12, 32, 0)` |
| Diagonal stay | `1 × 1 × 24.08` | `(12, 31, 0)` |
| Trolley | `3 × 2 × 3` | `(18, 30, 0)` |
| Hanging cable | `0.2 × 12 × 0.2` | `(18, 23, 0)` |

Orient the diagonal stay from the mast-top point `(0, 30)` to the jib tip `(24, 32)`; its specified length is `sqrt(24² + 2²) = 24.08` studs. If the stay anchors differ, recalculate its length from the selected endpoints. The cable size and trolley positions are illustrative; keep the cable short enough that it does not enter a route or cross the player's camera.

## Warehouse frontage with loading bay

Use a `64`-stud-wide, `24`-stud-high facade to improve on Test 004's blank `64`-stud wall. Front faces negative Z; the front plane is at `Z = -20`. Proposed shell wall thickness is `1.5` and building depth is `40` studs. Use `Material = Metal`, main wall color `(150,160,170)`, dark roof, and mustard lintel `(196,150,46)`. These colors echo the test palette; the test did not record an exact warehouse roof or lintel RGB.

- **Front wall around opening:** left and right panels each `22 × 24 × 1.5`, centered at `X = −21` and `+21`, `Y = 12`, `Z = −19.25`; header panel `20 × 8 × 1.5` at `(0,20,-19.25)`. This leaves a `20 × 16` open bay from floor level. If the bay should appear closed, add one shutter slab `19.6 × 15.6 × 0.2` at `(0,8,-20.1)`; leave it out for a traversable route.
- **Roll-up tracks and hood:** two `0.5 × 16 × 0.5` tracks at `(±10.25,8,-20.1)`; hood `21 × 1 × 1` at `(0,16.5,-20.1)`; bottom rail `22 × 0.5 × 0.5` at `(0,0.25,-20.1)`. Proposed tracks/hood color `(70,74,78)`.
- **Horizontal facade bands:** two `64 × 0.6 × 0.35` parts at `(Y = 8, Z = −20)` and `(Y = 20.5, Z = −20)`, flush to the facade, in mustard `(196,150,46)`. Test 004 v3 records two bands but not their dimensions, RGB, or exact height.
- **Dark windows:** retain Test 004's recorded pane size `2.6 × 5` at `Y = 15`, repeated every `8` studs where there is wall. With the centered loading bay, use centers `X = −28, −20, −12, +12, +20, +28`; each is dark Glass with proposed color `(38,52,62)`, thickness `0.1`, and non-collision. They sit flush on the front at `Z = −20.1`.
- **Rust waist pipe:** Test 004 records a rust pipe at waist height but no dimensions. Proposed horizontal pipe: `64 × 0.35 × 0.35` at `Y = 4.5`, `Z = −20.35`, rust `(142,58,40)`; make it non-colliding.
- **Sign “03”:** put an `8 × 2.5 × 0.25` panel centered at `(0,22.25,-20.25)`, above the top band. Its face stays clear of the window row and roll-door hood. Add a SurfaceGui with `Face = Front`, `CanvasSize = (800,250)`, a full-size TextLabel reading `03`, `Font = GothamBlack`, `TextScaled = true`, and a dark text contrast. Test 004 saw the old sign overlap a facade band; these coordinates are a proposal and still need visual capture.

For a full shell, add two side walls `1.5 × 24 × 40` at `(X = ±31.25, Y = 12, Z = 0)`, one rear wall `64 × 24 × 1.5` at `(0,12,19.25)`, then a `64 × 1 × 40` roof at `(0,24.5,0)`. Keep the building interior out of the first pass until the route is walked; Test 004 did not test it. For playable roll doors, use an actual opening and separately validate cover, collision, sightlines, and exposure.

## Map-edge fence and closed gate

Test 004 ends in open baseplate on three sides. Continue the 16-stud map grid along the three unfinished edges. The following parts are an opaque, solid blockout barrier; they block both players and shots. If the final design needs a see-through chain-link edge, replace the solid panel with an authored fence mesh and separately verify its raycast and bullet rules.

| Part | Size X × Y × Z | Placement rule |
|---|---:|---|
| Panel module | `16 × 10 × 0.25` | Center at boundary-module midpoint, center Y `5` so bottom rests at map-floor `Y = 0` |
| End/join post | `0.8 × 12 × 0.8` | At every 16-stud module seam; center Y `6` |
| Bottom rail | `16 × 0.5 × 0.5` | Center Y `0.25`, on player side of panel |
| Top rail | `16 × 0.5 × 0.5` | Center Y `9.75` |
| Double gate leaves | `7.8 × 9.5 × 0.25` each | Centers at X `−4.1` and `+4.1`, Y `4.75`; leave `0.4`-stud center gap across the 16-stud opening |
| Gate hinge posts | `0.8 × 12 × 0.8` each | At both ends of the opening |

On each gate leaf, add a diagonal brace `0.35 × 0.35 × 12.29` from lower hinge to upper free corner; the diagonal runs across `7.8` horizontal and `9.5` vertical studs (`sqrt(7.8² + 9.5²) = 12.29`), so use **12.29** for this brace. The gate is closed in the map-edge recipe and is not an active route or interactable. Set shell, panels, rails, and leaves `Anchored = true`, `CanCollide = true`; make any bolt/paint details non-colliding. Check gate ends and fence seams for gaps at all three edges.

## Blender rebuild and map verification lessons from Test 004

Test 004 v6 reports a Blender-first asset workflow after the part-built version was criticized. It grouped geometry by material (`Shell`, `Frame`, `Hardware`) so repeated containers could share the same prefab meshes and use the shell color for paint variation. The note records round props turned on a lathe and the Jersey barrier extruded from a real profile. It also records that the v6 corrugation was wave geometry in the wall, not applied strips. See Test 004 - FPS Port Map Greybox and Theme.

The recorded import settings were `Scale Unit = Stud`, `Insert Using Scene Position = on`, `Anchored = on`, and `Merge Meshes = off`; the Blender pivot was at bottom center. That file's axis convention was Blender X to Roblox −X. Recheck axis direction and pivot with a known-size cube at each import because the convention is specific to that scene and transform setup. These settings are observed in Test 004, while Creator Hub's [Importer documentation](https://create.roblox.com/docs/studio/importer) explains their current behavior: scene position controls insertion placement, Anchored sets imported MeshParts anchored, Studs is the scale unit, and Merge Meshes combines parts when enabled.

The v6 note reports that open walls/roofs disappeared from inside. Correct the mesh normals or use the Importer's `Make Double Sided` option only where both sides need rendering; prefer actual thickness for surfaces that also need collision. For container shells, separate the visual shell, frame, and hardware by material, while keeping the simple cover collider independent where possible. The v6 collision settings were `PreciseConvexDecomposition` for walls with openings and `Box` for flat ground. Current Roblox collision docs say precise decomposition is the highest-cost choice and is still not a 1:1 visual match; inspect the collision mesh and consider a simpler dedicated proxy before using it across many repeated assets. [Importer](https://create.roblox.com/docs/studio/importer) · [Collision fidelity](https://create.roblox.com/docs/workspace/collisions)

Test 004 v8 found that its “03” sign stretched until `SurfaceGui.SizingMode` was set to `PixelsPerStud`. Creator Hub currently documents `PixelsPerStud` as the default and says the density should match viewing distance; a large density on a large face can cost performance. Verify the imported instance's actual setting rather than copying an old UI state blindly. [SurfaceGui](https://create.roblox.com/docs/reference/engine/classes/SurfaceGui)

The v9 note records the latest map revision, but no new score or character playtest. It adds an invisible boundary wall on each side plus a ceiling at `+120`; the recorded wall settings are `Transparency = 1`, `CanCollide = true`, `CanQuery = false`, and `CanTouch = false`. It replaces the misplaced default spawn with two hidden neutral spawns in the team pockets, checks spawn clearance with `GetPartsInPart`, runs `PathfindingService` reachability checks to selected destinations, and confirms three points outside the boundary return `NoPath`. The note also records a 2-stud floor-raycast grid, overlap/prefab/floating checks, and a budget of 710 parts, 618 MeshParts, and 25 lights (14 casting shadows). These are recorded map checks and scene counts, not a character playtest or performance pass; collision at doors and performance around 1,000 instances remain unverified.

Do not rely on the recorded `CanQuery = false` setting to remove the invisible collidable boundaries from weapon or camera raycasts. The current BasePart reference says `CanQuery` only takes effect when `CanCollide` is disabled. The Test 004 property combination therefore leaves ray filtering unverified; decide the ray policy and validate it independently of physical boundary collision. [BasePart API](https://create.roblox.com/docs/reference/engine/classes/BasePart)

## Build order and checks

1. Place one 20 ft box and one 40 ft box on the 16-stud grid. **Done when:** their footprints are `22 × 9` and `44 × 9`, floor sits at `Y = 0`, and each remains a single readable cover collider.
2. Add ribs and one door end. **Done when:** spacing is `1.5` studs on both long sides, decorative parts do not add collision, and the two light lock bars read in a first-person capture.
3. Add the gantry and jib as anchored landmarks. **Done when:** decorative geometry does not block player movement or weapon raycasts, and the crane is visible from both spawn cameras.
4. Detail the warehouse. **Done when:** the shutter is either actually open with traversable space or a solid closed cover, the windows fit the remaining wall, and the “03” panel does not overlap either band, windows, or hood.
5. Close the map edges. **Done when:** fence modules line up at every boundary seam, the closed gate has no player-sized gap, and all three formerly open sides end visibly.
6. Walk both spawn-to-objective routes and capture first-person views. **Done when:** route traversal, jump clearance, alley width, fire lanes, landmark visibility, and sign/window readability are recorded for both teams. This is still pending; this research note did not change Studio or make a new capture.

Roblox parts use `BasePart.Size` for visual dimensions; its API describes `CanCollide`, `CanTouch`, and `CanQuery` as separate interaction controls. See the [BasePart API](https://create.roblox.com/docs/reference/engine/classes/BasePart). Use [[FPS Port Asset Cutlist]], [[FPS Port Match Vertical Slice]], [[Roblox Scale Collision and Interaction Readability]], [[Arena and FPS Map Flow]], and [[Workflow - Greybox and Validate a Roblox Map]] during a future build.

**Back:** [[Maps and Level Design Index]]




