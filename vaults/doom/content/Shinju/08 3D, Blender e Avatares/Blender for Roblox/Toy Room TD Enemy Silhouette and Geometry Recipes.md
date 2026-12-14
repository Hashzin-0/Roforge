---
tags: [roblox, tower-defense, toy-room, enemy, silhouettes, geometry]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/enums/PartType
  - https://create.roblox.com/docs/reference/engine/classes/SpecialMesh
  - https://create.roblox.com/docs/reference/engine/classes/DataModelMesh
  - https://create.roblox.com/docs/parts
  - https://create.roblox.com/docs/parts/meshes
  - https://create.roblox.com/docs/reference/engine/enums/CollisionFidelity
  - https://create.roblox.com/docs/performance-optimization/improve
---
# Toy Room TD Enemy Silhouette and Geometry Recipes

Test 003 did not check enemy readability. The target names five enemy roles but has no role-specific model blockout dimensions. This note fills that visual gap with exact, unbuilt geometry candidates. It does not change enemy stats, movement, damage, target priority, or the game's art direction. The five IDs remain those in [[Toy Room TD Asset Cutlist]].

## Shared scale and pivot

The proposed lane is 8 studs wide and the placement pads are 8 × 8 studs. Use the dimensions below as rendered bounds in studs, written `(width X, height Y, length Z)`. Keep the model's bottom-center pivot at local `(0, 0, 0)` and its face toward local `-Z`; the movement layer can rotate that visual toward each route segment. The pad and lane values are untested proposals, so these bounds are a comparison envelope, not proof that enemies never overlap one another or towers.

For non-boss enemies, use `3.6 × 4.8 × 4.6` as the maximum envelope; this leaves 4.4 studs of lane width outside the widest proposed body when centered. Keep the boss within `4.4 × 4.8 × 3.8`. These are envelope caps, not a requirement to fill every axis. Keep decorative geometry off the gameplay collision path; put any chosen root or simple collision proxy on a separate named object and record its dimensions. Do not use a model's visual bounds as route progress or health authority. The target's route state stays governed by [[Toy Room TD Fixed-Lane Enemy Movement]].

Roblox's built-in Part shapes are Block, Ball, Cylinder, Wedge, and CornerWedge. A Ball is spherical. `SpecialMesh.Scale` changes the mesh's visible scale inside a parent Part, so do not assume that its visual silhouette is also a matching collider; keep any gameplay proxy separate. A custom Blender mesh imports as a MeshPart and can use different render and collision fidelity settings. The cited performance guidance gives optimization considerations but no safe target-specific triangle or part-count budget. [PartType](https://create.roblox.com/docs/reference/engine/enums/PartType) · [SpecialMesh](https://create.roblox.com/docs/reference/engine/classes/SpecialMesh) · [DataModelMesh.Scale](https://create.roblox.com/docs/reference/engine/classes/DataModelMesh) · [Parts](https://create.roblox.com/docs/parts) · [Meshes](https://create.roblox.com/docs/parts/meshes) · [CollisionFidelity](https://create.roblox.com/docs/reference/engine/enums/CollisionFidelity)

## Three construction paths

| Path | Build recipe | Tradeoff |
|---|---|---|
| **Primitive assembly** | Use the exact Part dimensions below, plus one root/pivot object kept separate from visible pieces. Build with a small number of broad shapes and simple `SpecialMesh` spheres only where an oval is essential. | No custom mesh upload and easy to resize; visible seams and many independent parts can make a moving rig and a dense wave more expensive. |
| **Single or few MeshParts** | Rebuild the same outer silhouette in Blender, keep one bottom-center origin, and import the shell as one MeshPart. Add only the details that survive the gameplay view. Keep the uploaded mesh ID identical when reusing the same model. | Cleaner continuous shells and fewer visible part seams; needs Blender/import ownership and revision tracking, and collision fidelity may not match the surface. Roblox performance guidance warns about excessive object density, mesh complexity, and duplicate mesh asset IDs; it gives no universal budget for this target. [Performance guidance](https://create.roblox.com/docs/performance-optimization/improve) |
| **Hybrid shell plus accents** | Use one main MeshPart for the body and a few reused primitives for wheels, eyes, ears, plates, or the spring/key. Keep accents in named groups so they can be removed for a low-detail version. | Balances a clean body with editable recognition cues; still needs import and rig checks, and small accents may disappear or alias at the camera distance. |

These are alternatives. No construction path is selected for the target. Test the same outer bounds and camera framing before judging which one looks best.

## Exact primitive blockouts

Coordinates below are local offsets from the bottom-center pivot. Parts may overlap visually to form one toy; the geometry is a draft, not a final rig. Colors are deliberately left unassigned here: use neutral gray for the silhouette pass, then compare candidate materials against the recorded green `#8FCB7A` mat and slate `#5A5F6B` road in Test 003 - Toy Room TD Board and Lighting.

### `ENEMY_WINDUP_BEETLE`

**Outer candidate:** `3.2 × 1.9 × 3.6` studs. Keep the shell low and oval so it reads differently from the tall soldier and the car's long rectangular body.

| Part | Size | Center offset | Form |
|---|---:|---:|---|
| Body | `2.2 × 0.8 × 2.4` | `(0, 0.65, 0)` | Block or low sphere mesh |
| Carapace | `2.9 × 1.2 × 2.8` | `(0, 1.15, 0.05)` | Sphere appearance; upper shell overlaps body |
| Head | `0.95 × 0.75 × 0.9` | `(0, 0.72, -1.36)` | Block or sphere |
| Six legs | each `0.28 × 0.48 × 0.72` | `X = ±1.06`, `Z = -0.65, 0, +0.65`, `Y = 0.42` | Short wedges or capsules; keep feet inside the outer width |
| Wind-up key | `0.14 × 0.14 × 0.70` stem at `(0, 1.45, 1.25)` plus `0.12 × 0.48 × 0.14` grip at `(0, 1.45, 1.66)` | Z points backward from the head | Optional static recognition cue |

Keep the key small enough that it does not change the body outline into a boss-scale feature. A six-leg decorative assembly has more detail; a four-leg rig is easier to animate but departs from the familiar insect silhouette. Either is only a model option.

### `ENEMY_TOY_RACE_CAR`

**Outer candidate:** `3.6 × 1.65 × 4.4` studs. Keep the long axis aligned with local Z and the nose toward `-Z`.

| Part | Size | Center offset | Form |
|---|---:|---:|---|
| Chassis | `2.7 × 0.45 × 3.5` | `(0, 0.72, 0)` | Low block |
| Cabin | `1.9 × 0.72 × 1.55` | `(0, 1.25, 0.25)` | Block with sloped front or a simple mesh |
| Nose | `2.15 × 0.38 × 1.0` | `(0, 0.90, -1.85)` | Wedge; optional if it merges at gameplay size |
| Four wheels | each `0.34 × 0.72 × 0.72` | `(±1.48, 0.42, ±1.18)` | Cylinder parts with axle along X |
| Rear spoiler | `2.1 × 0.14 × 0.42` plus two `0.14 × 0.38 × 0.16` supports | centered near `(0, 1.40, 1.72)` | Optional; omit if its thin edge vanishes |

The wheel centers produce a 2.96-stud track and a 2.36-stud wheelbase; with the 0.34-stud wheel width, the outside wheel width is 3.30 studs. A moving-wheel rig adds animation joints; a static-wheel shell costs less authoring and still reads as a car at a high camera. Keep both options available until the camera capture.

### `ENEMY_TIN_SOLDIER`

**Outer candidate:** `2.8 × 4.8 × 2.2` studs. A tall stacked head/torso/hat outline distinguishes the durable unit without adding a weapon or combat cue.

| Part | Size | Center offset | Form |
|---|---:|---:|---|
| Two boots | each `0.65 × 0.35 × 0.85` | `(±0.45, 0.18, 0.05)` | Blocks |
| Two legs | each `0.52 × 1.10 × 0.60` | `(±0.45, 0.85, 0)` | Blocks; leave a center gap |
| Torso | `1.55 × 1.55 × 1.15` | `(0, 2.05, 0)` | Rectangular toy uniform |
| Two arms | each `0.42 × 1.25 × 0.52` | `(±1.00, 2.10, 0)` | Blocks; hang beside torso |
| Head | `1.08 × 1.05 × 1.05` | `(0, 3.43, -0.02)` | Rounded-square block or one sphere mesh |
| Hat brim | `1.55 × 0.16 × 1.30` | `(0, 4.02, 0)` | Flat block |
| Hat crown | `1.02 × 0.48 × 0.95` | `(0, 4.30, 0)` | Flat-topped block |

Do not add a rifle, sword, or muzzle shape to solve the silhouette; that would suggest an attack role absent from the target's current enemy contract. The flat hat reads cleanly from above; a plume is a separate, more delicate option that must survive low-resolution capture.

### `ENEMY_JACK_SWARM`

Keep each unit within `1.6 × 1.6 × 1.6` studs so it remains a small counted unit beside the 3.2–3.6-stud ordinary enemies. The name permits two materially different toy silhouettes; neither is selected:

| Option | Exact blockout | Benefit | Cost |
|---|---|---|---|
| **Six-arm toy jack** | Center block `0.55 × 0.55 × 0.55`; six spokes, each `0.25 × 0.50 × 0.25`, centered at `(±0.525, 0, 0)`, `(0, ±0.525, 0)`, and `(0, 0, ±0.525)` and rotated so the long axis points outward. The full axis-aligned bound is `1.55 × 1.55 × 1.55`. Round or bevel only the outer tips. | Literal jack-like star silhouette; distinguishable in a black shape if the arms remain visible. | Thin spokes may alias at a high camera and the shape needs careful pivoting on turns. |
| **Tiny wind-up cube** | Body `1.15 × 1.15 × 1.15` centered at `(0, 0.575, 0)`; cap `0.85 × 0.28 × 0.85` centered at `(0, 1.25, 0)`; two front eye blocks `0.16 × 0.16 × 0.08` centered at `X = ±0.22`, `Y = 0.78`, `Z = -0.60`. | More stable broad square silhouette and fewer moving pieces. | Less literal as a jack toy; face details may vanish at the default camera. |

For either choice, keep group count and separation readable without changing the server's spawn cadence. Do not merge the visual group into one object if each unit still has separate health, target, leak, and reward state.

### `ENEMY_PLUSH_BOSS`

**Shared outer envelope:** `4.4 × 4.8 × 3.8` studs. Two art options preserve the same gameplay scale but carry different construction costs:

| Option | Exact blockout | Benefit | Cost |
|---|---|---|---|
| **Plush animal** | Torso `2.7 × 2.35 × 2.0` at `(0, 2.05, 0)`; head `2.25 × 2.0 × 2.1` at `(0, 3.75, -0.15)`; ears `0.65 × 0.7 × 0.55` at `(±0.82, 4.43, -0.12)`; arms `0.75 × 1.7 × 0.8` at `(±1.55, 2.20, 0)`; feet `1.15 × 0.48 × 1.25` at `(±0.70, 0.24, -0.25)`. | Reads as plush/character-like from a small view; distinct head and limb joints can support a slow walk. | More joints and overlapping pieces; ear/limb forms can blend into the silhouette when viewed from above. |
| **Pillow plush** | One broad body `4.0 × 3.7 × 3.4` centered at `(0, 2.0, 0)` with a sphere or rounded-rectangle appearance; two short side lobes `0.55 × 1.2 × 0.65` at `(±1.75, 2.45, 0)`; optional face patch `1.1 × 0.8 × 0.08` at `(0, 2.65, -1.72)`. | Few parts and a broad, unambiguous large shape; easier to keep consistent with the pillow-fort objective. | Less characterful and less articulated; the outline may read as a prop instead of an enemy. |

Do not add an attack tell or damage telegraph to the model itself. The target's planned boss cue is still a separate presentation question; static art must not become an unapproved mechanic.

## Readability and asset checks

1. Render all five as solid neutral gray against both the recorded green mat and slate road; use the same orthographic side-three-quarter and near-overhead views. **Done when:** every silhouette can be distinguished without color or small face details.
2. Capture the default and farthest gameplay zoom plus the smallest supported phone viewport; record model revision, camera, viewport, and projected pixel bounds. **Done when:** beetle, car, soldier, swarm units, and boss remain visible and countable at the intended gameplay distance. No universal pixel minimum is claimed here.
3. Convert a second sheet to grayscale and compare light/dark backgrounds; then apply candidate colors from [[Toy Room TD Material Palette and PBR Transfer]]. **Done when:** each role remains distinct without red/green-only state coding and no body color disappears into the mat or road.
4. Keep art and collider separate in the model manifest. If a MeshPart collider is required, compare its visual mesh to `Box`, `Hull`, or decomposition options in Studio; Roblox documents fidelity behavior but cannot identify the right hitbox for this game. **Done when:** the selected proxy neither blocks the route nor changes the server route-progress contract.
5. Reuse the same imported enemy mesh IDs rather than importing duplicate copies, and profile the densest planned wave with all five types, animations, health cues, and effects. Roblox warns that dense object scenes, complex precise meshes, and excessive active work can cost performance, but publishes no target-specific safe enemy count. **Done when:** the capture includes named client/device and quality settings plus server/client profile evidence. [Performance guidance](https://create.roblox.com/docs/performance-optimization/improve)

Use [[Toy Room TD Enemy Animation and Movement Sync]], [[Workflow - Author and Verify Toy Room TD Enemy Animations]], and [[Toy Room TD Test Matrix]] case `TD-ANIM-01` for future rig and gameplay-distance review. All dimensions and forms in this note are proposals; no model, mesh, animation, or Studio scene was created or imported.

**Back:** [[Blender for Roblox Index]]
