# Stud stadium (2026-11-29)

The football stadium in `Place1` (the Michigan-style bowl that came in from `Stadium.rbxlx`, sitting at Y ≈ 4010) was
rebuilt in stud style. You asked: "use the models and building skill and our obsidian vault and turn my stadium into a
studded stadium". Built with the `studify` skill: Plastic parts, MaterialVariant studs, no MeshParts.

## Where everything is
| What | Where |
|---|---|
| The new stud build (11,461 parts, 0 MeshParts) | `Workspace.StadiumMap.StudStadium` |
| The original stadium meshes (1,695 models), moved, not deleted | `ServerStorage.StadiumOriginal_2026-11-29.StadiumMeshes` |
| A full copy of the Field from before the restyle | `ServerStorage.StadiumOriginal_2026-11-29.Field_backup` |
| Stud MaterialVariants (new in this place) | `MaterialService`: `Studs`, `Studs_2`, `Universal`, `Universal_4`, `Weld` |
| Kept as they were | `Stadium.JumbotronScreen` ×2 (their SurfaceGuis), `Stadium.Meshes` (the field M and end-zone logos), `Meshes/all_field_mesh`, all field gameplay parts (OOB detectors, chains, goalposts, pylons, play clocks, lights) |

**Not saved yet:** the place must be saved in Studio (File > Save) to keep the build. It hasn't been playtested.

**To undo:** delete `StudStadium`, move `StadiumMeshes`' children back into `Workspace.StadiumMap.Stadium`, and swap the
Field for `Field_backup`. Each build step was also its own ChangeHistory recording (Ctrl+Z).

## The stud textures (Roblox's own surface textures)
| Variant | ColorMap | NormalMap | StudsPerTile |
|---|---|---|---|
| Studs | `rbxassetid://10509831729` | `rbxassetid://10509831753` | 1 |
| Studs_2 | same as Studs | same | 2 |
| Universal | `rbxassetid://10509840768` | `rbxassetid://10509840812` | 2 |
| Universal_4 | same as Universal | same | 4 |
| Weld | `rbxassetid://10509843977` | `rbxassetid://10509844001` | 2 |

All with `BaseMaterial = Plastic`. The ids come from the Pack Study notes ("Roblox Textures - Studs, Diamond Plate and
Material Packs"). The place had no stud variants before this.

Surfaces by role: treads, benches, aisle steps, walkway, field = `Studs`; walls and parapets = `Universal`; outer
facade and press-box back wall = `Universal_4`; caps, pilasters, frames, bands = `Weld`; roofs = `Studs_2`. Rails,
posts, glass, mullions and thin trim stay plain Plastic (the skill's tiny-part rule; glass is never studded). The
lamps are the only Neon.

## Measured from the original (before building)
- Raycasts don't work on the stand meshes: their collision boxes stop rays at +76 everywhere. `EditableMesh` was
  refused ("no permission to load asset"). The railing meshes worked instead: 900+ handrail positions sample the
  seating surface, so a top-down plot and height-vs-distance buckets gave the bowl shape.
- Field wall: a rounded rectangle, x = ±155, z = ±265, corner radius 40 (corner centres at x ±115, z ±225).
- The seats rise about 0.37 studs per stud of depth to a walkway at about +78, then on up to the rim at about +110,
  about 280 studs out from the wall on every side.
- Press boxes on both long sides (x ±360..±500, z ±420, y +69..+203). Jumbotrons at z ≈ +548 / −560. The players'
  tunnel is on the −X side near z −16.

## How it's built (the facet system)
The whole bowl is **24 straight facets**: 2 long sides, 2 ends, and 4 corners with 5 facets each, at 15, 30, 45, 60
and 75°. Every rotation is a 15° step and the curve reads as clean studded steps. Each facet has a base point `P0`
(the corner centre, or the middle of a straight), an outward normal `n` and a tangent `t = Y × n`. A block on a facet
is given as a tangent range `s`, a depth range `d` (from the field-wall face) and a height range `y`. Blocks run to
the facet's half-length at their **back** edge, `base + (40 + d) × tan 7.5°`, so neighbours meet with no gap. Even
facets get +0.004 on height so overlap triangles never z-fight.

```lua
-- core of the builder (lived in _G.SB during the build)
local TAN = math.tan(math.rad(7.5))
-- facet: {P0, n, t = Vector3.yAxis:Cross(n), base (225 sides / 115 ends / 0 corners), aisles, press, idx}
local function halfLen(f, d) return f.base + (40 + d) * TAN end
local function fblock(parent, name, f, s0, s1, d0, d1, y0, y1, color, variant)
  local L = halfLen(f, d1)
  s0, s1 = math.max(s0, -L), math.min(s1, L)
  if s1 - s0 < 0.05 then return end
  local pos = f.P0 + f.n * (40 + (d0 + d1) / 2) + f.t * ((s0 + s1) / 2)
  local h = (y1 - y0) + (f.idx % 2 == 0 and 0.004 or 0)
  local cf = CFrame.fromMatrix(Vector3.new(pos.X, 4010 + (y0 + y1) / 2, pos.Z), f.t, Vector3.yAxis) -- front (-Z) faces the field
  return part(parent, name, cf, Vector3.new(s1 - s0, h, d1 - d0), color, variant)
end
```

| Piece | Numbers |
|---|---|
| Field wall | d 0–3.3, up to +9.6; maize cap to +10.4; navy pad and maize pinstripe on the field face |
| Lower bowl | 50 rows; row i: front d = 3 + 4i, top = 6 + 1.5i; tread block 3 tall, 4.3 deep (0.3 buried under the next row) |
| Benches | 2 deep, 1 tall, at the back of each tread, buried 0.1 into the next riser; split at the aisles |
| Aisles | sides at s = 0, ±58, ±116, ±174; ends at 0, ±58; one per corner facet. Half-steps (+0.75) on the back of each tread, plus a maize handrail |
| Walkway | d 203–213.3 at +80, maize railing with gaps at the aisles |
| Upper bowl (ends and the 60/75° corners) | brick front wall with 3-step stairs at each aisle; 16 rows, top = 86 + 1.7j; brick parapet to +115, maize cap |
| Press boxes (sides and the 15/30/45° corners) | L1 suites (brick, dark glass, concourse doors at the aisles), L2 press level overhanging the walkway by 4 (light glass, navy mullions), L3 (dark glass), roof with maize fascia, 5 light rigs (3×6 Neon lamps) on each long side, brick back wall with tall stair windows |
| Outer facade | Universal_4 wall, brick base, Weld pilasters every ~16, two window rows, maize bands, a gate with a sign on each end |
| Tunnel | −X side, s −28..−4, 12 tall, under the whole bowl and out through the press-box back wall; brick walls, navy wainscot, maize stripe, ceiling lamps, a framed field portal and a railed deck on its roof |
| Jumbotrons | built around the kept screen parts in the screen's own frame: navy housing and bezel, maize trim, a header with MICHIGAN in 5×7 maize pixel letters (px 2.4), two legs with braces |
| Field | Plastic + `Studs` (outer ground 82,168,60; field 64,146,48; end zones 28,44,100); lines, numbers and logos clean Plastic |

Colours: treads 178,184,216 / 166,172,207; lower benches 36,76,168 / 46,90,186; upper benches 68,118,204 / 80,132,216;
aisle steps 234,236,246; brick 184,90,68 / 166,78,58; maize 255,200,40; navy 26,40,90; facade 198,194,218.

## Checks run
- Map audit: inspected 11,461, MeshParts 0, variants that won't render 0, exact duplicates 0. 4 jumbotron braces were
  floating (touching face to face only); fixed by embedding them.
- Coplanar sweep (same-orientation overlapping pairs whose faces share a plane within 0.0005): 2,601 at first, mostly
  hidden internal faces. Fixed by growing the smaller part of each pair 0.002–0.005, then the last 6 by hand. Final
  count: 0.
- Captured from above, from the angle of your screenshot, at field level, on the walkway, at the press-box/upper-bowl
  junction, at the tunnel mouth and at the outside gate.

## Pass 2 (same day): seams, details, sky, sweep
You sent a close-up of the field wall where two facets met: the stud texture, pinstripe and cap clashed at the seam
("fix stuff like this"), and asked for the extra details, a deep sweep, a nice sky and lighting.

**The seam fix: every facet joint gets a deliberate cover.** A joint is the vertical plane between two facets, on the
bisector of their normals. Joint pieces are built in their own frame: normal `nb = (nA + nB).Unit`, depth measured as
`R(d) = (40 + d) / cos 7.5°` from the corner centre (that's where the facet faces meet). The 24 joints are in `_G.SB.J`
and use `SB.jblock`.
| Where | Cover |
|---|---|
| Field wall | brick Weld pier, 3.2 wide, standing 0.6 proud of the pad, with a maize cap and a studded navy pad strip (`Joints/J##.WallPilaster…`) |
| Seats (lower bowl, and the upper bowl between two bowl facets) | **the joints became the aisles.** The centre aisles moved off the corner facets. Each joint row has a light plate on the front half of the tread and a half-step on the back half, so the tread seam is buried; benches stop 2.4 short of the joint; there's a maize handrail on every joint aisle |
| Walkway | a 2.4-wide Weld inlay across the joint |
| Rim | a brick parapet pier and a maize cap over the joint, plus a Weld quoin on the outside facade corner |
| Press boxes | white Weld columns over the L1, L2 and L3 skins, a maize fascia cover, and a Weld roof rib |

Convex corners (the outer facade, the press-box back wall) don't need covers: their blocks run to the half-length at
the outer face, so the faces meet at a crisp corner.

**Details added:** a maize block "M" (11×8 cells, 8 studs × 2 rows each) spelled in the end-zone bench colours of both
end facets, rows 12–27; the end facets lost their centre aisle to fit it. 27 maize block M's on the field-wall pad
(`WallLogos`). 6 more flagpoles on the south rim. Signs lettered in a 5×7 pixel font: GATE 1 / GATE 2 over the end
gates, GO BLUE over the tunnel's field portal (made bigger), TUNNEL over its exit. Rooftop AC units and stair
bulkheads on both press-box roofs.
- Jumbotron letters are now plain Plastic. With the Studs variant, each pixel row's stud outline broke the letters into
  dashes from a distance. **Signage text stays unstudded.**

**Sky and lighting:** 4 free Creator Store skies were tried (all plain `Sky` objects, no scripts; kept in
`ServerStorage.SkyCandidates`). Picked **C, "Cartoon Obby Sky" (6216752998)**: chunky toy clouds on soft blue suit
the stud look. B (15313376186, anime clouds) was the runner-up. The old Lighting is in
`ServerStorage.Lighting_backup_2026-11-29`, with its properties saved as attributes.
- ClockTime 13.4, latitude 28, Brightness 3, Exposure +0.1, Ambient 118,122,138, OutdoorAmbient 150,154,170,
  ColorShift_Top 255,244,222, EnvironmentSpecularScale 0.25, ShadowSoftness 0.35.
- Atmosphere: density 0.24, offset 0.08, colour 196,226,246, decay 120,164,214, haze 0.6.
- Bloom 0.5 / size 24 / threshold 1.7 (soft, not blinding). SunRays 0.05. ColorCorrection `StadiumGrade`
  (saturation 0.07, contrast 0.06). DepthOfField left disabled (its defaults blur the far stands).
- With lighter haze, the edge of the field's ground plate showed from above, so `OuterGround` (3×3 slabs of 2,040
  studs, studded green, just under the old ground) now runs out to the horizon.

**Sweep:** audit 12,570 parts, 0 broken variants, 0 duplicates, 0 floating; the only clashes with the original field
are the jumbotron frames hugging their screens (by design). The coplanar sweep found 1,360 new pairs, fixed down to 0.

## Lessons
- **Facet joints need a cover, not a better overlap.** Rectangles on a 15° polygon always meet with a texture seam,
  and stripes jog at the corner. On concave faces, put a pier, column or aisle on the joint itself (bisector frame);
  in seating, make the joints the aisles.
- **Check what a model folder holds before moving it out.** The field's M and MICHIGAN logos were MeshParts inside
  the Stadium folder, so they went to ServerStorage with the stands. They were found by material (Grass) and position
  and brought back.
- **Black captures = Studio minimised.** The PowerShell fix is in [[2. How Claude works on Dimensions]].
- **`_G` persists between `execute_luau` calls** in the same Studio session, so a builder library can be loaded once
  and called in chunks (about 1,300 parts per call with a `task.wait()` per facet).
- **Moiré:** 1-stud studs shimmer in rings on far stands. Up close they read clearly. Bigger tiles (`_2`, `_4`) are
  for big flat faces.

## Pass 3 (2026-11-29): QA faults, then the user's field and tunnel notes
An independent map-qa pass failed the build (4 blockers, 5 majors). The user then sent screenshots of what bothered him.
What changed:

**The user's calls (these override the QA brief):**
- **No field stairs and no SpawnLocation.** Stairs over the field wall were built for QA's "no route into the seats"
  finding, then removed at the user's request. They are in `ServerStorage.StadiumPass3_moved` (`FieldStairs`, plus the
  `SpawnLocation`), and the original joint handrails and posts are back.
- **Only the inside matters.** "Don't worry about what the outside of the stadium looks like, we are gonna be on the
  inside." Don't spend time on facades, press-box backs, roofs or boundary walls. (The press-box backs had already been
  given the facade's base course, bands and windows. That work stays, but don't extend it.)
- **The cartoon sky was too corny and childish.** It was swapped for a plain realistic blue gradient (`Sky_E_RealisticClear`,
  textures 4555652689; the clean copy is in `ServerStorage.SkyCandidates`). ColorCorrection saturation went from
  +0.07 to −0.02 and contrast from 0.06 to 0.08; bloom intensity went from 0.5 to 0.35. The old sky is in
  `StadiumPass3_moved`.
- **Coloured field lines are off.** The yellow, blue and red lines are SurfaceGuis on the field's game parts
  (`Field.Chains.LOS/FD.Line`, `LOS.Boundary`: line of scrimmage, first down, boundary). Their SurfaceGuis are
  `Enabled = false`; the parts stay so any game script still finds them.
- **The stripe "creases" must sit under the yard lines.** The original `FieldDesign` union was 0.70 studs off in z, and
  its bands were 17.85–18.75 wide instead of 18.25 (5 yards). It's archived; `Field.FieldStripes` is 9 exact slabs
  with edges on the yard lines (dark: goal-side 5 yd of every 10, plus the 45→45 centre band), top 4009.845.
- **The B1G logo had an outline-only B.** The real logo is solid. The mesh was raycast at 0.15 studs (CollisionFidelity
  briefly set to PreciseConvexDecomposition, then back to Box), the B's body was flood-filled while its two holes were
  left open, and `Meshes.B1G_FillB` (46 white parts per logo, top = mesh top) was added. **Reverted at the user's
  request** ("we can't match the logo"): the fills are in `ServerStorage.StadiumPass3_moved`, and the logo is the
  original mesh again with the outlined B. Leave the field logo meshes as they are.
- **Tunnel fades to dark** at the far end: 10 black veils every 12 studs from x −320 to −428 (transparency 0.88 down
  to 0.02, no collision or query), a solid `DarkEnd` wall at x −436, lights off past −320 and dimmed from −280.
- **Press-box roof AC units looked like junk** from the walkway. `RoofUnits` were moved to `StadiumPass3_moved`.

**QA fixes kept:**
- Sign letters are merged into `SignStroke` parts (only cells that touch, merged row-wise then column-wise; the pixels
  are in `ServerStorage.SignPixels_2026-11-29`). See the lesson on distance culling below.
- `Joints.JunctionPiers`: brick piers (with maize base cap, band and cap) close the daylight gaps where the end facade
  meets the press-box back walls (joints 4, 9, 16, 21).
- Field-wall pads and walls: whole studs between piers (see the texture-anchor lesson). Piers grew asymmetrically
  (pilaster +1.11, pad cover +0.67); pad covers are now Weld.
- Tunnel: SurfaceLights under the ceiling strips (brightness 1.5), a slate floor with a navy runner and maize edges,
  brick ribs at each light, navy block-M plaques in alternate bays.
- Jumbotron PZ legs moved 2.3 studs out from the facade, with `LegBracket`s back to the housing. Edges and bezels now
  sit above the parapet cap, and the two aisle rails that ran into the housing were trimmed.
- Moiré: treads and benches went from `Studs` to `Studs_2`, and the tread colours were moved closer to the bench blue
  (a6accf→7c8cc4, b2b8d8→8696cc). The rings are fainter but not gone; Studio captures have no anti-aliasing.
- End zones nudged (x −0.51; +Z one z +0.66) so the blue studs come out whole at the white border and goal line.

**Sweep:** coplanar sweep over every part touched this pass fixed 169 pairs, then came out clean. Audit: 14,099 parts,
0 duplicates, 0 broken variants, 0 floating in the 2,103 new parts.

### Pass 3 lessons
- **Roblox drops small parts at distance.** Sign pixels 2.4×2.4×0.85 vanished from midfield, so MICHIGAN read as
  dashes. Merged strokes helped, and making each stroke **deep** fixed it (11 studs, sunk back into the 12.4-deep header).
  The visible face is unchanged, but the bigger bounds keep the part drawn. Use this for any thin detail seen from far.
- **Where a stud texture starts:** a MaterialVariant tiles from one corner of each face. On a side face it starts at the
  edge on the viewer's left; on the top face at the part's +X/+Z corner. To get whole studs at a visible edge, size
  the part so that edge is a whole number of tiles from the start corner, and hide the cut end under a cover piece.
- **The visible edge may belong to a different part.** The end zone's visible boundary is where the white sideline
  union covers it, not the end zone's own edge. Measure with include-filtered raycasts before resizing.
- **Free Creator Store "skybox" models can be backdoors.** Two of three carried scripts, a RemoteFunction and a fake
  "troubleshooting" command bar. Insert into ServerStorage, copy only the Sky's texture IDs into a fresh `Sky`,
  destroy the insert, and check the place's script count is still 0.
- **Studio keeps minimising while the Claude app is in front.** Restore it before every capture
  (`OpenIcon` then `ShowWindow(h,4)`; see [[2. How Claude works on Dimensions]]).

### Tunnel centred on the 50 (2026-11-29, the user: "center the tunnel")
The tunnel was off-centre at s −28..−4 (world z −28..−4). It's now centred on the 50-yard line and the field M, at
s −12..12. Backups of everything touched are in `ServerStorage.StadiumPass3_moved.TunnelMove_backup`.
- The `Tunnel` model was moved +16 in z with `PivotTo`.
- Lower bowl `F13_SideNX`, rows 0–7: the pieces that ended at s −29 were extended by 16; the treads and row 0–5 benches
  that started at −3 or 2.2 now start at 13. The two `OverTunnel` treads were moved +16. Aisle steps 0–5 and the short
  benches at s −3..−2.2 were archived. The centre aisle (s 0) now comes down onto the tunnel deck.
- Field wall `F13_SideNX` pieces were extended or trimmed the same way. The s 0 handrail now starts at the d 32 post,
  and the d 4 post was archived.
- The press-box back wall's old exit opening was filled (`BackWallInfill`). The tunnel ends at `DarkEnd` inside anyway.
- Field tidy-up: the 30, 40 and 50 yard markers stood at x ±164.7, inside the stand walls, and the 50 showed up in the
  new tunnel mouth. All six now sit at x ±140.8 with the 10s and goal markers.
- Checks: nothing intersects the tunnel's interior; the coplanar sweep fixed 18 pairs and came out clean.
