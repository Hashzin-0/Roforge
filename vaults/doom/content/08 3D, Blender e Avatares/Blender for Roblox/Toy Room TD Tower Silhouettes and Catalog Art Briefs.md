---
tags: [roblox, tower-defense, toy-room, blender, silhouettes, icons, art-brief]
updated: 2026-11-01
sources:
  - https://docs.blender.org/manual/en/5.2/render/cameras.html
  - https://docs.blender.org/manual/en/5.2/render/eevee/render_settings/film.html
  - https://docs.blender.org/manual/en/5.2/render/output/properties/output.html
  - https://docs.blender.org/manual/en/5.2/render/color_management/displays_views.html
  - https://docs.blender.org/manual/en/5.2/modeling/modifiers/generate/bevel.html
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/studio/importer
  - https://create.roblox.com/docs/ui/labels
  - https://create.roblox.com/docs/reference/engine/classes/ImageLabel
  - https://docs.blender.org/manual/en/5.2/render/cameras.html
  - https://docs.blender.org/manual/en/5.2/animation/constraints/tracking/track_to.html
  - https://docs.blender.org/manual/en/5.2/render/lights/light_object.html
  - https://docs.blender.org/manual/en/5.2/render/eevee/render_settings/film.html
  - https://docs.blender.org/manual/en/5.2/render/output/properties/output.html
  - https://docs.blender.org/manual/en/5.2/render/color_management/displays_views.html
---
# Toy Room TD Tower Silhouettes and Catalog Art Briefs

This is a proposed art brief for the four towers in [[Toy Room Tower Defense Target]]. It adds no combat rule, status effect, projectile behavior, cost, range, or stat. No tower model, render, UI icon, or Roblox image asset has been made. Treat every shape, dimension, and lighting choice below as a draft until reviewed in the target camera and actual card UI.

## Shared art contract

- Preserve the target's stable internal IDs: `TOWER_BUTTON_POPPER`, `TOWER_BLOCK_LOBBER`, `TOWER_BUBBLE_BLOWER`, and `TOWER_TOY_TRAIN`. Keep icon lookup keyed to these IDs; the existing icon guide's ID table and the Roblox image asset ID are separate things. [Roblox image labels](https://create.roblox.com/docs/ui/labels)
- Use one low toy-block base family, one front direction, and one icon camera/light rig for all four. The map proposal uses 8 × 8 stud placement pads; a first model blockout can stay within about 6 × 6 studs to leave a visible pad margin. These dimensions are proposed limits, not measured collision or placement results. See [[Toy Room TD Playmat Dimensions and Route Blockout]].
- Put each board model's pivot at the center of its bottom face. Mark the front/aim direction and actual muzzle or support origin separately; do not change the server's placement, range, attack, or aura origin to fit the art. Add a separate shared icon anchor for the square render sheet.
- Give the four models similar visual weight in their catalog frames, not identical geometry. A short train can use the horizontal frame while a tall bubble wand uses the vertical frame. Keep the same three-quarter orthographic camera: Blender documents that orthographic projection keeps apparent object size independent of distance and that Orthographic Scale controls projected size. [Blender cameras](https://docs.blender.org/manual/en/5.2/render/cameras.html)
- Start with large primary shapes and a few high-value parts. A Bevel modifier can control edge width and segments; a small two-segment bevel is an art starting point, not an engine requirement. Keep bevels broad enough to catch a highlight but shallow enough that the silhouette remains blocky. [Blender Bevel modifier](https://docs.blender.org/manual/en/5.2/modeling/modifiers/generate/bevel.html)
- Retain the proposed coral, mint, sky, and sunflower material slots in [[Toy Room TD Material Palette and PBR Transfer]]. Color supports the role, but the outline, major part, and cue must still separate the towers in grayscale. Roblox accessibility guidance recommends pairing symbols with color instead of relying on color alone. [Roblox accessibility](https://create.roblox.com/docs/production/publishing/accessibility)
- For the icon family, reuse [[Roblox UI Icon Production from Blender Renders]]: square orthographic view, common lighting and color management, transparent world, PNG/RGBA, and consistent safety margin. Blender's Film setting can render the world transparent, and RGBA carries the alpha channel; keep one color-management setup so renders compare consistently. [Blender Film](https://docs.blender.org/manual/en/5.2/render/eevee/render_settings/film.html) · [Blender Output](https://docs.blender.org/manual/en/5.2/render/output/properties/output.html) · [Blender Displays and Views](https://docs.blender.org/manual/en/5.2/render/color_management/displays_views.html)

## Role-specific shape briefs

| Tower / stable ID | Primary silhouette | Secondary recognition cues | Must remain distinct at card size | Avoid misleading cues |
|---|---|---|---|---|
| **Button Popper** / `TOWER_BUTTON_POPPER` | Low, round-cornered plunger body on the shared square base, with one oversized circular button cap above a single short forward-facing popper tube. The top button and one tube make a clear “press then pop at one target” profile. | A single spring collar or ring between cap and body; one sight notch at the tube end. Keep the body mostly squat and vertically stacked. Use the proposed coral as the broad color field. | One large round cap, one barrel/tube, and the gap between them. The barrel should read as one emitter rather than a cluster. | No long gun stock, twin barrels, multiple simultaneously firing nozzles, or scattered target pieces that imply multi-target damage. Do not add an animated button press until the later build phase selects it. |
| **Block Lobber** / `TOWER_BLOCK_LOBBER` | A chunky low catapult/cradle with one large square block resting in an angled throwing cup. The block's square face and tilted arm should survive a black silhouette. | Two broad side supports and one visible pivot/hinge; optional single block stack behind the arm as a secondary cue, not ammunition count. Use the proposed mint on the main body and a contrasting block face. | One obvious cube plus a diagonal arm/cup. The cube must not merge into a generic square turret. | No round cannon barrel, rapid-fire stream, or cluster explosion built into the mesh. Splash and projectile flight remain separate gameplay/VFX decisions. |
| **Bubble Blower** / `TOWER_BUBBLE_BLOWER` | A rounded blower tank and a tall, gently curved wand/tube ending in one open circular loop or nozzle. Use the round opening and upward curve, not a bubble cloud, as the static outline. | A broad tank strap/handle and one oversized dial or droplet-shaped badge. Use the proposed sky color. Bubble particles remain separate VFX. | One unmistakable looped nozzle and a single tank body. Give the loop an open center so it remains visible in a small icon. | No cluster of floating model spheres that could look like extra projectiles or targets; no icy spikes or stop sign that changes the slow mechanic. Do not show bubbles as proof of an applied slow. |
| **Toy Train** / `TOWER_TOY_TRAIN` | A short connected engine-and-car pair on the shared base, shown side-on enough to read as one train. Use a square engine nose, two oversized wheel circles, and a small roof stack. | One clearly attached support car with a large star, gear, or ring badge. A ring motif may preview the support aura, but the in-game aura stays a separate effect. Use the proposed sunflower main carriage color. | Linked carriages, wheels, and one front engine face. Keep the train compact so the card shows both connected pieces. | No cannon, projectile launcher, enemy-facing weapon, or multiple tiny cars that disappear at phone scale. The train's badge/aura must not resemble a damaging blast. |

These silhouettes are design recommendations inferred from the four existing roles; they do not establish exact final models or animation. The attack, slow, damage, range, and support values remain those in the target note and remain untested.

## Shared construction, contrast, and crop

1. Block out each role from three to five large primitives before adding seams, labels, knobs, springs, or bolts. Keep a visible gap between its primary shape and the shared base. Use bevels only where a broad highlight makes the toy form clearer.
2. Keep the model footprint within the candidate 6 × 6 stud envelope on an 8 × 8 stud pad. Keep the base, pivot, forward marker, muzzle/origin, collision shape, and decorative meshes named separately in the source model/manifest. Validate the proposed clearance and origin later in Studio; this note does not set collision or combat geometry.
3. Preserve the palette from [[Toy Room TD Material Palette and PBR Transfer]], then test a neutral-gray render and a grayscale conversion. If role identity collapses without hue, enlarge or separate the unique outline cue. Use value contrast between adjacent parts, not just two different hues.
4. Reuse the same camera angle, lens/projection, key/fill/rim rig, background transparency, view transform, exposure, output size, and crop rule. Blender PNG output supports RGBA, while Roblox `ImageLabel` renders imported image assets; the final image still needs a Roblox-side scaled preview before it can be called verified. [Blender Output](https://docs.blender.org/manual/en/5.2/render/output/properties/output.html) · [Roblox Importer](https://create.roblox.com/docs/studio/importer) · [Image labels](https://create.roblox.com/docs/ui/labels)
5. Compare the transparent icon over light, dark, neutral gray, and the real tower-card background. Inspect at full render size and at the smallest planned phone/card size. Avoid model-baked text, price, rarity, action labels, or colored state rings; keep those in UI so they remain editable and localizable.
6. Maintain one icon manifest row per stable tower ID with source model, revision, render path, eventual imported image ID, creator/owner, and observed load/crop result. Roblox's ImageLabel image property references an image asset, so keep that asset ID separate from the stable tower ID. [ImageLabel](https://create.roblox.com/docs/reference/engine/classes/ImageLabel)

## Shared camera and light recipe — proposed

Use the following preset as a repeatable first render, not a verified look. Each proposed tower model keeps the same front direction and bottom-center pivot; place its base at `Z = 0` and keep the art within the proposed `6 × 6` footprint/height envelope. Adjust only the camera target's Z height to half the actual model height if a role falls outside that envelope.

| Setting | Starting value |
|---|---|
| Render size | `256 × 256`, 100%, square pixels |
| Camera projection | Orthographic, `Orthographic Scale = 12` |
| Camera | `(10, 11, 10)`, aimed at `(0, 3, 0)` with a Track To constraint, Track Axis `-Z`, Up `Y`; this is about 45° yaw and 29.5° elevation |
| Key | Area, Square, Power `5 W`, Size `5`; position `(-6, 8, 6)`, aimed at `(0, 3, 0)` |
| Fill | Area, Square, Power `2 W`, Size `4`; position `(6, 4, 5)`, aimed at `(0, 3, 0)` |
| Rim | Area, Square, Power `3 W`, Size `3`; position `(0, 7, -6)`, aimed at `(0, 3, 0)` |
| View transform | `AgX`, Exposure `0`, Gamma `1`; hold the same View/Look choice for all four renders |
| Output | PNG, RGBA, `Render Properties > Film > Transparent` enabled |

Create an Empty at `(0, 3, 0)` as the shared light/camera target; the Track To constraint points its `-Z` axis at the target and uses `Y` as its up axis. Blender documents that orthographic scale controls projected size, Area lights use power and size, Film transparency makes the background transparent, RGBA carries alpha, and AgX is the current high-dynamic-range view transform. The camera, light positions/powers/sizes, framing, and color-management choice above are authoring proposals; the manual does not prescribe this tower-icon look. [Camera](https://docs.blender.org/manual/en/5.2/render/cameras.html) · [Track To](https://docs.blender.org/manual/en/5.2/animation/constraints/tracking/track_to.html) · [Area lights](https://docs.blender.org/manual/en/5.2/render/lights/light_object.html) · [Film](https://docs.blender.org/manual/en/5.2/render/eevee/render_settings/film.html) · [RGBA output](https://docs.blender.org/manual/en/5.2/render/output/properties/output.html) · [AgX](https://docs.blender.org/manual/en/5.2/render/color_management/displays_views.html)

### Orthographic crop math

For a worst-case `6 × 6 × 6` bounding box under this 45° yaw / 29.5° elevation camera, its theoretical screen-height extent is approximately `6 cos(29.5°) + 6√2 sin(29.5°) = 9.40` Blender units. On a `256 × 256` render, approximate frame occupancy is `projected extent ÷ Orthographic Scale`: scale `11` gives `85.5%` height, `12` gives `78.3%`, and `13` gives `72.3%`. These are bounds for a full box, not observed model silhouettes. Compare the three scales using the same camera direction; keep one common scale across the four icons once a reviewer chooses a visual target. The camera manual defines orthographic scale as the control for apparent projected size; this calculation does not predict alpha-pixel bounds after bevels or transparent gaps.

For a flatter, more evenly readable variant, compare key/fill/rim powers `4/3/2 W`; for more silhouette separation, compare `5/1/4 W`. Keep the camera, material colors, render size, view transform, and exposure fixed across the comparison. Do not bake text, prices, rarity badges, or accepted gameplay status into the image. Check the full render over light, dark, gray, and actual tower-card backgrounds, then downsample to `96`, `64`, and `48` pixels. These are future capture checks; no Blender scene or render was created.

## Readability acceptance draft

All criteria below are future checks, not results:

- From the default and farthest supported tower-defense camera view, all four board models can be named by their outline and role cue before zooming in. Record the camera and the rendered screen-pixel bounds.
- At 96, 64, and 48 pixel icon previews, each model's primary cue remains visible; at 48 pixels, no role depends on a screw, label, or thin protrusion. Also check the actual card size once the target UI is built.
- In grayscale, the Button Popper still reads as cap-plus-single-tube; Block Lobber as cube-plus-angled cradle; Bubble Blower as tank-plus-open loop; and Toy Train as engine-plus-connected car/wheels.
- All four IDs match their model, shop name, and future image asset in the manifest. Swapping any two image IDs must be detected by the mapping review.
- Check the same renders over contrasting backgrounds and under the proposed board light. Then verify the imported/scaled image in Studio; a Blender render alone does not establish final card readability, alpha-edge quality, permission, or load success.

Use [[Toy Room TD Asset Cutlist]], [[Toy Room TD HUD and Tower Panel Layout]], [[Roblox UI Icon Production from Blender Renders]], and [[Workflow - Build and Verify Toy Room TD Tower Icons]]. This art brief and its criteria are untested proposals; no Blender scene, Studio place, model, or icon has been changed.

**Back:** [[Blender for Roblox Index]]
