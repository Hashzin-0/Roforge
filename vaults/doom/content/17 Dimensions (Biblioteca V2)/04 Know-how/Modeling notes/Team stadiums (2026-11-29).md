# Team stadiums (2026-11-29)

The user wants one stud stadium per team (60 teams in five leagues), each loosely based on that team's real stadium,
always with the **off-brand name** and **no real logos**. Michigan ("Michiga Wolverines") is done: [[Stud stadium (2026-11-29)]].
The first new one, **Ap State Mountaneers**, was built on 2026-11-29 for his approval. Build the rest only after he
signs off on it.

His two favourite stadiums of his own (style references): `Downloads/sta2.rbxl` (an Ohio Stadium-style bowl) and
`Downloads/sta123.rbxl` (a Miami Hard Rock-style stadium). Read-only copies are in the session scratchpad. Open them
for look and feel; don't edit them or copy parts out of them.

## Ap State v2 (2026-11-29): rebuilt after the user rejected v1
The user on v1: "It doesn't look anything like what I see online. The trees are very low quality ... I don't even know
what the red buildings are ... Refer to the last building that you just did [Michigan]. That was perfect."

**What went wrong in v1:** it was built from a written description of Kidd Brewer, not from photos. Red-brick office
blocks stood where the real press box is white, dark navy seats where the real ones are silver, square stacked pines,
and stepped-pyramid mountains where the real ones are rounded forested hills.

**The fix: look at real photos first, then build each piece from them** (built-in browser, Bing Images: "Kidd Brewer
Stadium aerial", "... press box", "... north end zone"). What the photos showed, and what v2 now has:

| Part | Real stadium (photos) | v2 model |
|---|---|---|
| West press box | white building, light-blue glass, a black band with a gold stripe, a covered loge row with white columns, brick base with an LED ribbon, brick stair towers, lights on the roof | `PressBox` (821 parts): brick base, ribbon, loge deck with 2 seat rows, glass rail, suite glass, columns, white fascia "AP STATE STADIUM", L2 glass, black/gold band, L3 glass, white top floor "MOUNTANEERS", roof, brick stair towers, 2 roof light rigs |
| Seats | silver aluminium benches, grey concrete, gold aisle lines | treads (138,140,150)/(130,132,142), benches (204,207,214)/(192,195,202), gold aisle steps, white rails. The v1 seat lettering is gone (the real stadium has none) |
| East | two tiers split by a black LED ribbon band | lower 26 rows plus `EastUpper` (ribbon fascia + 18-row upper deck, built with `AS.stand2`) |
| North end | brick arcade at field level, about 10 rows of dark seats above it, a glass club behind, a white canopy, a brick top band, white stair towers | `NorthEndZone`: arcade piers over a dark concourse, 11 rows with seat backs, glass rail, club glass, canopy, brick band with gold "MOUNTANEERS", white towers |
| Around | dense round-topped forest right behind every stand, big rounded green mountains | `Landscape.ForestMass` (2,292 canopy columns on ground rising away from the stadium), `Landscape.Trees` (72 new trees), `Landscape.Mountains` (octagonal domes) |
| Field | black end zones with a gold border | gold border strips added |

- Michigan's palette and detail density were the quality bar: light colours, mullions every 5.5 studs, bands, sills,
  columns and roof rigs on the press box.
- The v1 build is in `ServerStorage.ApState_moved.ApState_v1_StudStadium` (whole copy) and `ApState_v1_replaced`.
- Checks: sweep 0, 0 duplicates (the dome pairs share a centre but sit turned 45°, on purpose), 0 bad variants, Neon
  only on lamps, 0 scripts, 0 floating. 8,445 parts.

### v2 lessons
- **Open real photos of the stadium before building**: an aerial (layout), one from the stands (what players see), and a
  close-up of each building. Build each side to match its photo, then compare a capture from the photo's angle.
- **Keep the Michigan palette level**: light, saturated colours. Dark navy seats and red-brick boxes read as gloomy and
  "AI".
- **Trees (`AS.broadleaf`, `AS.pine`)**: a broadleaf has a square trunk, root blocks, two branch arms, a dark underside
  slab, a core canopy, 4 side lobes, up to 4 corner lobes and a lighter crown. A pine has 6 tiers, each a plus shape of
  two crossed slabs plus a core, turned 45° every other tier. The old "4 shrinking squares" pine was "very low quality".
- **A forest is a mass, not single trees**: canopy columns (36 to 46 wide, about 36 apart, rotated in 15° steps, half
  with a top lobe) running from the ground up to a bumpy top, on ground that rises with distance. Detailed trees go only
  where they're seen up close.
- **Mountains are rounded**: each dome is 11 tiers, each tier a square plus the same square turned 45° (an octagon),
  width `W·sqrt(1 − f²)`. Group 2–3 domes into a ridge. Stepped pyramids looked like wedding cakes.

## Ap State v3 polish (2026-11-29, same day)
The user on v2: "way better attempt ... the greenery looks really good". Still to fix: "Not too sure what this building
is" (the north end), colours unlike the real ones, a better midfield logo, and end-zone lettering "like a decal"
(compare Michigan). Then "do every single detail and finish it up and polish it".

- **The north end was copied from an old photo.** The 2019 end-zone building (brick arcade, one tier) is not what stands
  there now. The 2024 north end is lower seats, a black ribbon band, an upper tier, a flat white roof canopy, a tan-brown
  brick club building with lots of glass, and one white corner tower. **Check the photo's date** (prefer the newest season).
  Rebuilt as `NorthEndZone` (v2 is in `ApState_v1_replaced.NorthEndZone_v2`).
- **Colours:** the windows were a saturated royal blue. Real glass is grey-blue: `glassP` (150,186,210) for the big glass,
  `glassS` (62,74,88) for the dark windows. Brick (158,80,60), tan brick (156,118,90) and (134,100,76).
- **End-zone words as decals** (`FieldDressing.EndzoneWord`): a transparent part with a SurfaceGui on its Top face and a
  TextLabel in RobotoCondensed Heavy Italic, gold with a white UIStroke. "MOUNTANEERS" north, "AP STATE" south.
  Michigan's own end-zone words are two library MeshParts each (a fill plus an outline), which we can't reuse.
- **Midfield crest** (`FieldDressing.MidfieldCrest`, `AS.crest(parent, cf, R)`): no image upload needed. Three stacked
  cylinder discs (a white outline, a gold ring, a black field), mountain peaks made of mirrored WedgeParts (two gold tones
  plus white snow caps), a gold bar and "AP STATE" decal text. Every part is smooth Plastic, so it reads like paint. The
  same crest is on the white tower.
- **Building signs, LED ribbons and the video board** are now decal text too: `AS.facadeText`, the ribbon panels, and a
  big "MOUNTANEERS" word plus a score line on the board.
- **Details added:**
  - 1,996 aisle-end seat standards (on every bench).
  - White railings on the field walls and on the top of every stand.
  - 4 white-railed vomitory portals with "SEC" signs in the west stand (like the real white tunnel boxes).
  - Gold wordmarks along the field walls.
  - Home and away team benches with coolers.
  - Gold and black flags on the east upper deck.
- Checks: 10,752 parts, sweep 0, 0 duplicates, 0 bad variants, Neon only on lamps, 0 scripts.

### v3 lessons (SurfaceGui decals)
- **SurfaceGui `MaxDistance` 0 culls the GUI at distance** (the press box signs disappeared from the far stand). Set
  `MaxDistance = 3000` on every stadium SurfaceGui.
- **Text is capped at 100 px.** `TextScaled` works from the absolute size, so a UIScale doesn't get past the cap. Use
  `TextScaled = false`, `TextSize = 100`, the label at 1/k size, and a UIScale of k. At 10 pixels per stud that gives a 36-stud
  em with k = 3.6 (`AS.decalText`).
- **A SurfaceGui on a Top face runs its width along the part's Z axis.** For field decals the part size is
  (height, 0.05, width), rotated about Y: `N` (reads from the south, up = +Z) is +90°, `S` is −90°, `W` (reads from the
  west sideline) is 180°, `E` is 0°.
- **A facade sign** is a thin transparent part `CFrame.lookAt(pos, pos − F.n)` just in front of the face, with the
  SurfaceGui on Front. It reads correctly from the field.
- **Flat smooth shapes make a logo without images**: cylinders for discs (axis = part X), and two WedgeParts per triangle,
  oriented with `CFrame.fromMatrix(pos, ±normal, up)`.

## Ap State QA round 1 (2026-11-29, same day)
The map-qa agent failed v3 with 4 major and 8 minor faults. What changed (every replaced piece is in
`ServerStorage.ApState_moved.QA_round1_moved`):
- **The south hill read as grass bleachers** (16 flat steps). It's now `SouthHill.Hill`: 3 WedgePart slopes that get
  flatter toward the top (27°, 22° and 16°), each on a base box, with a flat crest. The corner berms are slopes too
  (`Landscape.CornerBerms`). The NW berm was cut back to x 7850.5, because its top was poking above the north lower tier.
- **Trees:** the 14 trees that clipped into buildings were moved out. The other 58 were placed back on the new ground with
  raycasts at the 4 trunk corners, and each trunk sinks 0.4 below the lowest hit. Now 0 trees clip and 0 float.
- **Rocks were single cubes.** They are now 41 clusters (205 parts): a main block, a leaning shoulder block, a low chunk, a
  boulder or moss cap on top, and a pebble. The tones are three greys, the yaw steps by 15°, and there's no stud variant
  with `TopSurface` set to Inlet.
- **The video board seemed to hover**, because the hill crest hides its legs from the field. It now stands on a grey
  `BoardBase` plinth with a cap, 4 thick legs and a beam under the frame.
- **The east flag poles hung off the cap.** They moved 1.3 inward and sink 0.15 into the cap, and each flag now reaches
  into its pole.
- **A players' tunnel** (`NorthEndZone.PlayersTunnel`) sits centred at x 8003, between the aisles, in the north lower
  tier:
  - The field wall and the first 4 tread/bench rows were split around it.
  - It has vomitory side walls with caps, a dark inner tunnel under rows 4 and up, 3 black fade planes (T 0.65, 0.45, 0.2)
    and a black back wall.
  - Black piers and a header with gold trim carry "AP STATE" in decal text.
  - The wall words were re-spaced off the opening.
- **Blank walls:** the white tower's east and west faces and the stair core's west and east faces got window grids
  (grey-blue glass `(84,104,126)`, white sills) and floor bands. Each window is placed only if
  `GetPartBoundsInBox` hits nothing but its host wall, so none clip into stands or berms.
- **Ribbon words cut by handrails:** the panels are now centred between the aisles and narrower (north: 5 × 38 studs;
  east: 6 × 30 studs at z ±24, ±84, ±147).
- **Stepped mountains:** the 726 octagon pairs (two squares turned 45°, which the QA counted as duplicates) became 66
  domes of upright cylinders. Each dome has 22 half-height tiers that follow the old profile, plus 3 shrinking cap tiers,
  and is one colour (no alternating stripes).
- **Grey end zones:** a near-white `Meshes/all_field_mesh` (T 0.92) from the original game lay over the whole field and
  washed the black end zones grey. No script uses it, so it's in the bin; the end zones are black now.
- **Boundary:** `StudStadium.BoundaryWalls` holds 4 walls and a ceiling. They're invisible, collidable and 500 tall,
  with `CanQuery` and `CanTouch` off, around the stadium's bounds plus 6 (x 7650.7..8341, z −348..388.4).
- Left as is: the game's own down-markers (Chains) stand in front of a few wall words.
- Checks: 11,125 visible parts. The sweep reports 0, and there are 0 exact duplicates, 0 variants that won't render,
  0 Neon and 0 scripts. The map audit's "possibly floating" list (200) is only side-attached parts: loge seat backs,
  sloped handrails, bench seats on legs, flags on poles.

### QA round 1 lessons
- **A slope must look like a slope.** Flat steps of grass read as bleachers in a stadium. Use WedgeParts, and break a
  long hill into 2–3 grades that get flatter toward the top so it looks rounded.
- **Check what the field camera actually sees.** A crest between the camera and a structure hides its feet, so give
  anything on a hill a visible plinth.
- **Before calling something a duplicate, look at the rotation.** Pairs that share a CFrame position but differ by 45°
  are intentional octagons.
- **Look for overlays on the original map.** Nearly transparent white meshes wash out dark paint underneath.
- **`AS.at` adds Y0 to y.** Pass facadeText a y relative to Y0 (4010 here), or move the part afterwards.
- **Windows and add-ons go in with an overlap test against everything except the host.** It's faster than fixing clips by
  hand.

## Ap State round 2: the user's screenshots (2026-11-29, same day)
The user sent 7 close-ups with no words. Each one was a fault. The replaced pieces are in
`ServerStorage.ApState_moved.QA_round2_moved`.
- **Benches across the tunnel:** 4 bench rows still ran across the players' tunnel. The cut used `LT:FindFirstChild("Bench0")`,
  which returns the first same-named bench (in another section). **Find parts by name AND position**: loop the children
  and test where each one is.
- **Hard green edges on the corner slopes:**
  - The wedge side faces showed as sheer green triangles, and the NW slope stuck out as a thin strip beside the west stand.
  - Corner-wedge tapers were tried: fine at NE, but at NW they read as a green pyramid.
  - Final fix: the north slopes start at the core and tower front faces (z 251.2 → 290, then flat), so their sides sit
    inside the buildings, and the area in front is flat grass.
  - The small south corner slopes were removed; it's flat grass up to the rock wall.
  - `CornerWedgePart` peaks at local (+X, −Z); placement is in the round-2 script.
- **Trees growing into trees:** 14 pairs of canopies passed through each other.
  - Deleting losers took out half the forest.
  - The fix: push the smaller tree of a pair away (2-stud steps, trying ±30° and ±60°), re-seat it on the ground, and
    accept a spot only if it clears every tree and every building.
  - The ground (hill, berms) must not count as a "building" in that test, or every hillside tree fails.
  - Result: 55 trees, 0 overlaps, 0 building clips, 0 floating trunks.
- **Rocks on top of the wall cap:** rock clusters taller than the 8.5-stud wall poked above the cap. Rock parts are now
  capped 0.4 below the cap (15 top boulders moved out, 13 lowered).
- **Grey dashes scattered over the east benches:** seat standards had been placed at every bench-segment break,
  including the old seat-lettering breaks, and that drew random dash shapes. Now only full columns stay, at aisles and
  stand ends (484 moved out of Stand_East).
- **"Broken half studs" (the alternating stud and hole look):** that is the `Universal` variant. It looks wrong up close
  on the light grey stand walls. Portal walls, stand end walls, back walls, under-fills and tunnel side walls are now
  `Studs_2`, like the benches. Keep `Universal` for big ground and building faces only.
- Checks: 10,571 visible parts. The sweep reports 0, and there are 0 duplicates, 0 variants that won't render, 0 Neon and
  0 scripts.

## Batch 1 (2026-11-29): Boize State, Hawai, Navi
Built by three parallel Opus-high agents from [[Stadium build brief (agents)]]. The lead checked each one with
captures from midfield and the corners.
- **Boize State Bronkos** (`StadiumMap_Boize`, X +16000), from Albertsons Stadium as it is in 2026:
  - Blue turf, orange end zones, and a horseshoe emblem (not the real horse head).
  - West: orange middle seat sections under a three-band white press box with 4 roof light rigs.
  - East: a two-tier stand with light masts.
  - South: a curved bowl and a big board on truss legs.
  - North: the 2026 suites, loge boxes and timber club.
  - Tan foothills behind. North is −Z here. 11.8k parts; everything replaced is in `ServerStorage.Boize_moved`.
- **Hawai Rainbow Warrers** (`StadiumMap_Hawai`, X +24000), from the current Ching Complex (Aloha Stadium closed in
  2020):
  - West (mauka): a green concrete stand and a press-box building.
  - East (makai): silver bleachers with a suite row.
  - Corner blocks.
  - North (ʻEwa end): the parking garage.
  - South (Diamond Head end): a tunnel, the board, and a ballpark grandstand.
  - A track, 58 stud palms, Manoa ridges, Diamond Head and city towers.
  - Emblem: a rainbow arc over a crater. 12.2k parts; replaced items in `ServerStorage.Hawai_moved`.
- **Navi Midshipers** (`StadiumMap_Navi`, X +32000), from Navy–Marine Corps Memorial Stadium:
  - "GO NAVI" seat lettering, a two-level press box, and an east tower with an anchor crest.
  - North: curved corners, a grass bank, and a memorial colonnade with generic plaques (no real names).
  - South: a tunnel and a pavilion with the board.
  - Navy and gold checkerboard end zones, an anchor emblem, a bay and a water tower.
  - 14.1k parts; replaced items in `ServerStorage.Navi_moved`.
- Every one reports: sweep 0, 0 duplicates, 0 variants that won't render, Neon only on lamps, 0 scripts, 0 tree clips or
  overlaps. The only "possibly floating" items are the cloned team-bench seats, which sit on legs.
- Small leftovers:
  - Navi: the stair-stepped seat letter V, and a washed-out water tower.
  - All three: plain end walls on the stands, and a midfield emblem that reads from one sideline only (same as Ap State).

## Batch 2 (2026-11-30): Armi, Air Forse, Tulain
Studio restarted overnight before batch 2 was saved, so batch 2 and `_G.AS` were lost. The library was rebuilt from the
transcript as `Kit/AS library (clean, 2026-11-30).luau` (definitions only) and stored in the place as
`ServerStorage.AS_Library` (a ModuleScript), so it is saved with the place. Batch 2 was then rebuilt by three Opus-high
agents. The place is "Stadiums.rbxl" (Team Create), saved as version 14 after this batch.
- **Armi Black Nights** (`StadiumMap_Armi`, X +40000), from Michie Stadium after the 2026 renovation. North is −Z.
  - East: the new 2026 East Stands. Lower and upper bands, a centre gateway with an "ARMI" header, three premium levels,
    a row of 18 suites, a flat canopy and roof light rigs.
  - West: a two-deck stand with an LED ribbon and a cream three-level press box ("ARMI STADIUM").
  - North: the video board on the hillside behind the north stand.
  - South: the "ARMI ATHLETIC CENTER" (Kimsey) with seats in front and a 12-sided tower.
  - Black end zones with gold, a knight-helm emblem, the reservoir to the east, a chapel, a hill fort, and autumn-tinted
    Hudson Highlands.
  - 11.5k parts.
- **Air Forse Falkons** (`StadiumMap_AirForse`, X +48000), from Falcon Stadium with the 2024 east club. North is −Z.
  - West: three tiers with "AIR FORSE" seat letters and a three-level press box.
  - East: the glass club with upswept roof wings ("FALKON LEGACY CENTER").
  - South: the board on two white pylons and a white tower.
  - North: the open gate.
  - Blue end zones, a falcon-head emblem, about 1,000 pines, and dome mountains.
  - 13.6k parts.
- **Tulain Green Wave** (`StadiumMap_Tulain`, X +56000), from Yulman Stadium. North is −Z.
  - East (home): green chairbacks in two decks, a canopy roof, and 4 green lattice masts with a truss.
  - West: silver benches and a low press box.
  - Horseshoe corners, the board in the south end zone, and a GREEN WAVE corner board in the northeast.
  - Green-and-white checkerboard end zones, a wave emblem, live oaks with moss, and pylons.
  - 13.2k parts.
- **Lead review:**
  - Tulain's north end-zone checkerboard was invisible. All 123 squares had collapsed to Size.Z 0.001; I copied the size
    from the south squares.
  - 12 zero-height emblem slivers were moved to `Tulain_moved`.
  - Air Forse and Armi had nothing to fix.
  - Leftovers:
    - The Air Forse west seat letters read only from high up.
    - The cloned board's screen is still stretched on every map.
- **The brief's geography was wrong twice, and the agents caught it from aerials:**
  - Tulain's premium building is on the **east**.
  - Armi's Kimsey building is at the **south** end, and its reservoir is to the **east**.
  - Always check the layout against an aerial before trusting a one-line description.

## Batch 3 (2026-11-30): Coastel Carolena, Eastern Washingten, Libertee
Built by three Opus-high agents and saved as version 22. All three use north = −Z.
- **Coastel Carolena Chanticlers** (`StadiumMap_Coastel`, X −8000), from Brooks Stadium as it is in 2025:
  - Field: teal turf, black end zones with bronze-outlined "COASTEL" lettering, and brick field walls.
  - West: the 2019 upper deck, with a glass club and a black LED ribbon. There is no tower; the brief was wrong.
  - East: a brick press box with a white gable.
  - North: the brick field house with championship banners.
  - South: the board, resized to 16:9, with palms, flags and the practice facility.
  - A rooster-head emblem. 14.4k parts.
- **Eastern Washingten Eegles** (`StadiumMap_EWashingten`, X −16000), from Roos Field after the 2026 track work:
  - Field: crimson turf inside a red 8-lane track with semicircle bends.
  - West: a stand set into the hill, with a two-level press box ("THE INFERNO").
  - East: a temporary bleacher.
  - North: a bleacher against a hill.
  - South: end-zone suites and the board.
  - Campus around it: a dorm tower, a heating plant with a smokestack, wheat fields and low hills.
  - An eagle-head emblem. 12.5k parts.
  - The new east press box is only approved (for 2028), so it isn't built.
- **Libertee Flamez** (`StadiumMap_Libertee`, X −24000), from Williams Stadium:
  - Field: red end zones with navy borders.
  - West: red and navy chairbacks under a white three-level tower ("KARTER TOWER").
  - East: silver decks with a brick press block lettered "LIBERTEE".
  - North: a brick building with an arched arcade and the board on top.
  - South: low bleachers and a curved arcade wall.
  - Around it: an indoor practice barrel vault, a clock tower standing in for the Freedom Tower, and Blue Ridge domes.
  - A flame emblem. 12.6k parts.
- **Lead review:**
  - Libertee's hillside emblem on Candler's Mountain read as a pale square with a cat face in it. I moved it to
    `Libertee_moved`.
  - Eastern Washingten's turf (184,32,46) rendered salmon-pink. I darkened it to (150,20,32) and (164,26,38), and it now
    reads crimson.
  - Coastel needed nothing.
  - Studio washes out saturated reds and teals, so pick turf and brick colours about 20% darker than the photo.

## Rolling builds (2026-11-30): up to 9 agents at once
The user asked twice for more speed ("do more agents to make it way faster", "more agents"), so up to 9 agents now build
at once. Each slot is refilled as soon as an agent finishes. The lead reviews every map with captures, a squashed-part
check and the end-zone word check, then saves.
- **Memfis Tigerz** (X −32000), from the Liberty Bowl after the 2026 renovation:
  - West: the new tower with four suite levels and a "MEMFIS BOWL" roof.
  - East: the old tower, repainted.
  - A silver bowl with blue, the board at the south end, a tiger-head emblem, and Tiger Lane.
  - 13.7k parts.
- **Cincinati Bearkats** (X −40000), from Nippert:
  - West: red benches under the glass tower.
  - Campus buildings packed tight against the stands; the ground was raised to the top-row height to get this.
  - The Lindner Center's triangle windows, and the Vocal Arts Center behind the south curve.
  - A paw emblem with red claws.
  - 11.7k parts.
- **Iowah Hawkeyez** (X −48000), from Kinnick:
  - West: a five-level press box with a lattice sunshade.
  - East: the round glass hospital tower behind the stand.
  - North: the 2019 end zone.
  - South: a brick horseshoe.
  - 16.6k parts.
  - Lead fix: the north end-zone word was upside down; I rotated it 180°.
- **Oklahomo State Cowboyz** (X −64000), from Boone Pickens:
  - The field runs **east–west**.
  - The signature view is the brick arena wall at the east end with the board on it.
  - An enclosed orange and silver bowl, and a cowboy-hat emblem.
  - 20.5k parts, the heaviest so far.
- **Miammi Huricanes** (X −80000), from Hard Rock:
  - A full bowl under the white canopy, with arches, 4 masts with cables, and 4 corner boards.
  - Orange and green seats; the real ones are aqua, which the Dolphinz map should use.
  - Its report lists team dressing and shared structure separately, so the Dolphinz map can clone `StudStadium` and
    recolour it.
  - 13.8k parts.
- **End-zone word check (lead):** across all 13 maps, only Iowah's word was wrong. The check is now in the brief.
- Saved as version 34.

### Rolling builds, continued (2026-11-30)
- **Wisconsen Badgerz** (X −56000):
  - The badger emblem is weak and reads a bit like an A/V. It was left as is.
  - The agent destroyed 586 of its own houses, which broke never-delete. The brief was tightened afterwards.
- **Floridah Gaters** (X −72000).
- **Tenessee Volunteerz** (X −88000):
  - The agent destroyed 12 duplicate models that a bug of its own had made, which also broke never-delete.
- **Auborn Tigerz** (X −96000).
- **LSV Tigers** (X +64000):
  - 18.4k parts.
  - `LSV_moved` holds about 12k parts.
- **Pen State Nitany Lions** (X +72000).
- **Oregun Duckz** (X +80000).
- **Notre Dam Fighting Irsh** (X +96000), from Notre Dame Stadium:
  - North is −Z.
  - West and East: roofed Duncan and Corbett buildings with stone corner towers and glass fronts.
  - South: the O'Neill building with the board.
  - North end is open, showing the library tower with an abstract robed mosaic, a gold dome and a spire behind the bowl.
  - End-zone words: "NOTRE DAM" north, "FIGHTING IRSH" south. Shamrock emblem at midfield.
  - 14.5k parts. `NotreDam_moved` holds ForestMass_v0 (4,249 parts).
  - The lead review was clean: 0 squashed parts, 0 MaxDistance 0, and both words face the right way.
  - Saved as version 50.
- **USK Trojanz** (X +88000), from the Coliseum:
  - Compass: real east (the peristyle) is +Z, and the Scholarship Tower (real south) is at −X.
  - An oval bowl of 50 cardinal rows with a sunken field; the plaza outside is at concourse height, so palms show over
    the rim.
  - East: a peristyle of 7+7 arches, a gate tower and a cauldron, with NE/SE boards on red corner stands.
  - South: the tower with suites, a club level and a cantilevered press box. West: the tunnel and a board.
  - Emblem: a crested helmet in a disc. It reads a bit like a "T", so it could be clearer.
  - 11.3k parts in StudStadium, 13.2k in the whole map. `USK_moved` holds 2,095 parts.
  - The lead review was clean. Saved as version 52.
- **Clemsen Tigerz** (X −96000, Z +8000; the first map in row 2), from Memorial Stadium ("Death Valley"):
  - The aerial corrected the plan: the Hill, the rock and the board are at the **east** end, and the WestZone is at the
    west end.
  - Compass: the field runs along Z. Real east is −Z, real north is −X.
  - North and south have upper decks; the press box sits between the south decks.
  - West: the WestZone, curved over 5 segments, with suites, a canopy, flags and the two-cylinder spire.
  - East: the grass Hill (three wedge grades), the rock on a pedestal, gate piers, and a 140-wide board on brick piers
    with a tiger statue side-on.
  - Emblem: an original claw-slash crest.
  - 13.9k parts.
  - The lead review was clean. Saved as version 53.
- **Texaz Longhornz** (X −88000, Z +8000), from the Texas stadium in Austin:
  - The aerial corrected the plan: the board is in the **south** end building (2021). The north end is the 2008
    horseshoe with round brick towers.
  - Compass: north is −Z.
  - West: a two-level suite band, an upper deck, and the light gantry with 10 columns.
  - East: suites and an upper deck.
  - South: a club, a canopy, and the board between white balcony towers.
  - Backdrop: the downtown skyline and Capitol to the SW, and a campus tower.
  - Emblem: an original disc with a lone star and up-curving horns.
  - 10.8k parts.
  - The lead review was clean. Saved as version 54.
- **Oklahomah Soonerz** (X −80000, Z +8000), from the Norman stadium:
  - Built as it stands in 2026; the west rebuild comes after 2027.
  - Compass: north is −Z.
  - West: a cream three-band press box with crimson end towers.
  - East: two upper decks with a suite band and flags.
  - South (the 2016 closure): loge boxes, an upper deck under a dark roof, and the board on brick piers. The corners
    have fan plazas.
  - North: an open bowl with angled corners, and the board on a brick tower.
  - Emblem: an original wagon wheel.
  - 13.9k parts. Both end-zone words were upside down at first; the agent fixed them.
  - The lead review was clean. Saved as version 55.
- **Georgea Bulldawgs** (X −72000, Z +8000), from Sanford:
  - The field runs east–west along Z. Real north is −X.
  - Hedges ring the field.
  - North: club seats, a middle deck, a SkySuites band and an upper deck.
  - South: an upper deck under the suite building, plus the 2024 press-box section.
  - East: two red club bands, a scoreboard ribbon, and an upper deck with flags.
  - West: a low end with the tunnel and a pavilion holding the 176×99 board.
  - Behind the west end: the Sanford Drive bridge and campus on both hills.
  - Emblem: an original blocky bulldog face, which reads abstractly up close.
  - The agent built stud goalposts.
  - 12.7k parts. The lead review was clean. Saved as version 58.
- **Texaz A&N Aggiez** (X −56000, Z +8000), from Kyle Field:
  - The aerial corrected the plan: since 2015 the press box has been on the **east** side. The big board is in the south
    end, with corner boards at NE and NW.
  - Compass: north is −Z.
  - The bowl is one profile swept round the field: a 28-row lower bowl, a 13-row middle deck, two glass suite levels and
    a 22-row upper deck, with roofs over both sides.
  - The north end is all maroon, with the tunnel.
  - Emblem: an original star disc.
  - The silver seats look pale in Studio.
  - 12.3k parts. The lead review was clean. Saved as version 61.
- **Washingten Huskeys** (X −48000, Z +8000), from Husky Stadium:
  - The field runs east–west. East (+Z) is the open end facing the lake.
  - North and south sides have cantilevered roofs with 8 trusses each.
  - South: suites and the press box. North: a club tier between two ribbons.
  - West: a horseshoe with the tunnel, a glass operations building and two corner boards.
  - East: low bleachers with the main board, open to Union Bay (boats, docks), the Cascades, and Rainier (moved ESE so
    it shows).
  - Emblem: an original husky head.
  - 9.1k parts. The lead review was clean. Saved as version 62.
- **Ohyo State Buckeyez** (X −64000, Z +8000), from the Horseshoe:
  - Compass: north is −Z.
  - North: a closed horseshoe with the rotunda towers showing over the rim, and the tunnel.
  - South: open, with the 2026 field-level suites, "OHYO" spelled in seats, and the board on a plinth.
  - West: the press box (two glass levels) over the double deck.
  - East: the double deck with light rigs.
  - River, bridge, dorm towers and the downtown skyline around it.
  - Emblem: an original buckeye with a leaf sprig.
  - 9.6k parts. The lead review was clean. Saved as version 63.
- **Nebrasca Cornhuskerz** (X −40000, Z +8000), from Memorial Stadium, as it stands in 2026 (the rebuild starts in 2027):
  - Compass: north is −Z.
  - West: a four-level glass press box with scarlet bands, between tan end towers.
  - East: two club tiers, a suite band, an upper deck and the SE tower.
  - North: a glass club building, a 154-wide board with a corn-crest arch, and the tunnel.
  - South: one big deck on white columns, with stair towers.
  - Curved corner fans throughout. The Capitol stand-in shows over the south deck.
  - Emblem: an original ear of corn.
  - 12.5k parts. The lead review was clean. Saved as version 65.
- **Colorada Bufaloes** (X −32000, Z +8000), from Folsom Field:
  - Compass: north is −Z, east is +X.
  - The aerial showed the 2024 board at the **south** curve, a sandstone building with the old board at the north end,
    and the Champions Center at the NE corner.
  - West: a 40-row bowl against raised campus ground.
  - East: an upper deck under a cream press box, with red-tile sandstone towers.
  - The Flatirons are five pink stepped slabs about 1,150 studs out, in front of hazy blue-green domes.
  - Emblem: an original charging buffalo. **Lead fix:** it read upright from the far side, so I turned it 180° to read
    from the press box.
  - 13.3k parts. Saved as version 68.
- **Jacksonvile Jagwars** (X −8000, Z +8000; the first Pro League map), from the Jacksonville stadium in its partly
  renovated 2026 game-day state:
  - The old bowl, with white roof steel going up: 10 super-columns, ribs, and a red crawler crane outside.
  - Compass: north is −Z. The backdrop is turned −14° to match the real field angle.
  - Sidelines: teal tiers, a club ribbon, suites, a "PRIDE OF THE JAGWARS" ring band and an upper deck.
  - North: the pool deck with cabanas, and a 380×68 board.
  - South: the tunnel and the second board.
  - Corner lookout steel.
  - Backdrop: the river with truss bridges, the downtown skyline and the port.
  - Emblem: an original teal paw.
  - 11.7k parts. The lead review was clean, and the spelling check confirmed every label uses the off-brand names. Saved
    as version 69.
- **Michiga State Spartanz** (X −24000, Z +8000), from Spartan Stadium:
  - Compass: north is −Z.
  - West: the 2005 tower, with a 3-level glass press box 400 studs wide and 17 roof light rigs.
  - East: an upper deck with green chairbacks.
  - North: the tunnel, a wrap ribbon and two corner boards.
  - South: a 200×78 board.
  - River with rapids, a field house, an arena and the campus around it.
  - Emblem: an original blocky helmet in a shield with an "MSV" banner. The idea is close to the real helmet logo, but
    the drawing is our own; check with the user.
  - **Lead fixes:**
    - The emblem read from the east, but the press box is west, so I turned it 180°.
    - Its "MSV" text was a separate part, which I turned as well.
  - 15.3k parts. Saved as version 71.
- **Alabamma Crimsen Tide** (X −16000, Z +8000), from Bryant-Denny:
  - Compass: north is −Z.
  - West and east: two suite levels, upper decks and cantilevered roofs. West is the tallest, with the press box.
  - North: the club, a suite stack, an upper deck with flags, the brick gate and the Walk of Champions outside.
  - South: the same as north.
  - Four 2020 corner boards.
  - Campus: a bell tower standing in for Denny Chimes, the Quad oaks and 160 houses.
  - Emblem: an original elephant head.
  - 14.5k parts. The lead review was clean. Saved as version 72.
  - **Rule breaks the agent reported:**
    - One placeholder `Destroy()` ran and deleted the board's UI. The agent restored an identical copy.
    - The uncapped house loop made 3,304 houses. The extra 9,432 parts are in `Alabamma_moved.Houses_overproduced`,
      waiting for the user to decide whether to clear them.
- **Carolena Panthers** (X 0, Z +8000), from the Charlotte stadium:
  - Built as it stands after Phase One in 2025: bigger boards and ribbons. The 2026 crown and terraces are not built.
  - Compass: the real NW end is −Z.
  - The upper deck rings everything except behind the SE board.
  - The sidelines have two suite levels.
  - Gates with glass domes and stud big-cat statues.
  - 17 original skyline towers on their real bearings.
  - Emblem: an original prowling cat.
  - 12.9k parts. The lead review was clean: 61 SurfaceGuis with 0 issues and no real names. Saved as version 75.
- **Cleaveland Brownz** (X +24000, Z +8000): the lakefront stadium the team uses in the 2026 season. The Brook Park dome
  is due in 2029.
  - Compass: the lake is +X, and the Dawg Pound is at +Z.
  - Three tiers with orange chairbacks and a brown ribbon, and canopies over both upper decks.
  - The press box is on the city side, with Terminal- and Key-style towers behind it.
  - East: the Dawg Pound bleachers, the 2026 band stage, and the board offset toward the lake.
  - West: the tunnel.
  - Around it: Lake Erie, the port with freighters and cranes, the harbour and the science-centre dome.
  - Emblem: an original bone.
  - 12.1k parts. The lead review was clean, with 0 issues in 37 SurfaceGuis. Saved as version 76.
- **Arizonna Cardinalz** (X +16000, Z +8000), from the Glendale stadium with its roof open:
  - The real panels open from midfield toward the end zones, so they're parked over the end zones and the whole field
    shows sky.
  - Two lens-shaped trusses on 4 columns; translucent fabric at Transparency 0.38; 72 lamps.
  - A rounded bowl of 26 / 9 / 24 rows with suites.
  - North: a glass wall and the board.
  - South: the field-tray door with a terrace deck.
  - Emblem: an original bird in flight.
  - 14.9k parts. The lead review was clean, with 0 issues in 69 SurfaceGuis. Parked, and saved as version 80.
- **Tenessee Titanz** (X +8000, Z +8000), from the current open Nashville bowl. The team plays there in 2026; the new
  enclosed stadium opens in 2027 and appears next door as a construction site with cranes.
  - Compass: north is −Z. The bearings are turned 24° to match the real field axis.
  - Navy tiers, a red club, two suite levels, and red lattice light towers.
  - "TITANZ" is spelled in the seats on the east side.
  - North: a board on legs. South: the board building.
  - River, bridges and downtown (including an original twin-spire tower) to the west.
  - Emblem: an original crested Greek helmet.
  - 13.6k parts. The lead review was clean, with 0 issues in 74 SurfaceGuis. Parked, and saved as version 81.
- **Las Vegaz Raiderz** (X +32000, Z +8000), from the Las Vegas dome:
  - Compass: the lanai (real NNE) is +Z.
  - A full ring of three black tiers with suites, under a translucent dome of 703 panels on 1,462 frame members, with
    speaker trusses.
  - North: the open lanai glass with an original lattice torch, framing an original Strip skyline. Two corner boards.
  - South: the main board.
  - Emblem, swapped 2026-11-30 (the user: "Yes, swap it"): the first version (crossed swords over a shield) was too
    close to the real logo. It is now an original Vegas-sign starburst: four long and four short black rays, a white
    ring with a black core, and a black "RAIDERZ" banner with a white edge. It sits on the same black ring and silver
    disc, and reads upright from the press-box side (+X). The 23 old parts and the loose `EmblemText` part (old banner
    text outside the model) are in `LasVegaz_moved.MidfieldEmblem_CrossedSwords_2026-11-30`. Saved as version 105.
  - 10.4k parts. The lead review was clean, with 0 issues in 83 SurfaceGuis. Parked, and saved as version 84.
- **Atlante Falconz** (X +40000, Z +8000), from the Atlanta stadium with its roof open:
  - Compass: the window to the city (real east) is +Z.
  - Three red tiers on both sides, wrapping round the west end.
  - East: a concourse, then the glass window wall with braces, a video column and a sky bridge, framing 27 original
    towers.
  - Roof: eight translucent petals around a pinwheel opening, on 44 radial trusses.
  - A 32-panel halo board.
  - Emblem: an original diving bird.
  - 9.2k parts. The lead review was clean, with 0 issues in 60 SurfaceGuis. Parked, and saved as version 85.
- **New Yorc Jetz** (X +56000, Z +8000), from the Meadowlands stadium:
  - Compass: north is −Z. The backdrop is turned 15°, and Manhattan sits to the SE behind the south end.
  - An enclosed rounded bowl with three grey tiers.
  - West: the press box. East: the Coaches Club and the tunnel, with both benches.
  - The light ring carries "MEADOWLANDZ STADIUM", over the louvre facade. Four corner boards.
  - Around it: marsh, highways, the racetrack, the arena, the mall with its wheel, and 46 Manhattan towers.
  - All team dressing is in `StudStadium.TeamDressing`, for the Giantz clone.
  - Emblem: a jet in a ring. **Flagged for the user:** the real Jets logo (2024) also has a jet plane, so this may be too
    close. The idea was the lead's.
  - 15.0k parts. The lead review was clean, with 0 issues in 57 SurfaceGuis. Parked, and saved as version 87.
- **New Yorc Giantz** (X −80000, Z +16000): a clone of the parked Jetz map, moved (−136000, 0, +8000) and re-dressed
  in royal blue, red and white, following the 2025 game-day photos.
  - Blue end zones with white "GIANTZ" (north) and "NEW YORC" (south), outlined in navy. Blue wall pads.
  - Ribbons say "GIANTZ" and "GO BIG BLUE". The louvre glow is royal blue (22,58,172); (40,92,200) read as sky blue.
  - Emblem: an original white skyline with a red star on a blue disc with a red ring. No "ny" or NY monogram. The 9
    cloned jet parts are in `NewYorcGiantz_moved`.
  - The parked Jetz map was only read, never changed.
  - 15.0k parts in StudStadium. The lead review was clean, with 0 issues in 57 SurfaceGuis and no "JETZ" text left.
    Parked, and saved as version 95.
- **Miammi Dolphinz** (X +88000, Z +8000): a clone of the parked Huricanes structure, moved (+168000, 0, +8000) and
  re-dressed.
  - All seats are aqua.
  - End zones are aqua, with white "MIAMMI" and "DOLPHINZ" outlined in orange. Number outlines are orange.
  - Aqua wall, tunnels and ribbons with "FINZ UP", plus "DOLPHINZ STADIUM" signs.
  - Emblem: an original white leaping dolphin over waves in an aqua disc. It has no sunburst.
  - 13.9k parts in StudStadium. The lead review was clean, with 0 issues in 98 SurfaceGuis and no Huricanes text left.
    Parked, and saved as version 89.
- **New Orleanz Saintz** (X +64000, Z +8000): the dome.
  - A rounded-rectangle bowl with charcoal seats and gold aisle steps. Two suite rings under black-and-gold ribbons,
    and field-level clubs with copper-lit ceilings on both sidelines.
  - A ribbed white dome: 704 light panels over 704 radial ribs, two lamp catwalk rings, and a gold centre ring with
    16 spokes. Every dome part has CastShadow off, so the inside reads bright.
  - Hung end boards (360 × 54 studs) at both ends.
  - Black end zones with "SAINTZ" and "NEW ORLEANZ".
  - Emblem: an original gold crown under a halo on a black disc, with no fleur-de-lis.
  - 12.6k parts in StudStadium. 730 old upper rows are in `NewOrleanz_moved`, replaced when the vomitories were cut.
  - The lead review was clean, with 0 issues in 118 SurfaceGuis. Parked, and saved as version 90.
  - Not matched: the real upper tier is circular, the end boards are narrower than the real ones, and the speaker
    clusters are missing.
- **Chicaga Bearz** (X +48000, Z +8000): the lakefront stadium.
  - The west press side has a glass suite tower and a cantilevered upper deck with "CHICAGA / BEARZ / DA BEARZ"
    ribbons. The east side, toward the lake, has a roofed upper deck.
  - 25 fluted Doric columns on each side, with end pavilions. As at the real stadium, the glass boxes hide them from the
    stands.
  - Low end stands. The north board is offset east and the south jumbotron offset west, as in the photos.
  - Around it: a lake with a marina, and a skyline of 25 original towers to the north-northwest.
  - Navy end zones with "CHICAGA" and "BEARZ".
  - Emblem: an original orange walking bear on a navy disc. No C logo and no bear head.
  - 9.4k parts. The lead review was clean, with 0 issues in 26 SurfaceGuis. Parked, and saved as version 91.
  - Rule slip: the agent called `Destroy()` on a board frame it had just made, and rebuilt it straight away.
- **Minnesoda Vikingz** (X +80000, Z +8000): the glass-roof stadium. Real north is +X here; the press-box side (north)
  is assumed.
  - Roof: an off-centre ridge with trusses. The south slope is translucent (plain Plastic, T 0.42) and the north slope
    solid. The sun casts the roof grid onto the field, as at the real stadium.
  - West end: a full-height glass wall with five pivoting doors, a board on legs, a longship on the plaza outside and
    11 original downtown towers on their real bearings. An original horn stand sits in the south-west corner.
  - Purple bowl with 4 vomitories per side, suite and club glass, and a steep upper deck. "MINNESODA" banner on the
    east end wall.
  - Purple end zones with "VIKINGZ" at both ends. Emblem: an original longship in a disc.
  - **Lead fix:** 23 signs said "SKOL", the Vikings' trademarked chant. Renamed to "SKOLZ". The same pass renamed 36
    "WHO DAT" signs on the parked Saintz map to "WHO DATZ".
  - 11.0k parts. The lead review was clean, with 0 issues in 50 SurfaceGuis. Parked, and saved as version 98.
- **Indianapolus Coltz** (X +72000, Z +8000): the retractable-roof stadium, built open.
  - A 45° chamfered bowl in blue: lower bowl, club tier, two suite levels and an upper deck. A glass press box on the
    west side (assumed).
  - The gabled roof's two panels are slid open, leaving a slot with five box trusses and lamp catwalks.
  - North end: a party deck, two corner clubs and the big arched window, with an original downtown skyline behind it.
    The lower centre of the window is left open so the skyline reads.
  - Boards hang in the NW and SE corners. "COLTZ DIVISION CHAMPS" banners hang on the truss.
  - Navy end zones with "COLTZ" and "INDIANAPOLUS". Emblem: an original horse head in profile with a "COLTZ" banner. No
    horseshoe.
  - 10.1k parts. The lead review was clean, with 0 issues in 59 SurfaceGuis. Parked, and saved as version 99.
- **Seatle Seahawkz** (X +96000, Z +8000): the arch-roof stadium. North is −Z; the press box is on the east (home)
  side, so the emblem reads from the east.
  - East and west: a navy lower bowl with 6 vomitories, a club ribbon, glass suites and an upper deck. Above them, the
    big white arch trusses hold sloped roofs covering about 70% of the seats, with lamp banks and "12" banners.
    Terracotta towers stand where the arches land.
  - North (open end): the steep aluminium Hawks Nest, the tall central tower with a "12" panel, two boards on towers
    (the 2022 layout), and 14 original towers of the skyline in the gap.
  - South: a glass club band, a "FAN DECK" building with the big "12" flag, and the event centre behind.
  - Navy end zones with "SEAHAWKZ" (north) and "SEATLE" (south). Emblem: an original feathered wing. No hawk head.
  - Rule slip: one `:Destroy()` on a broken clock-face part made in the same call.
  - 10.5k parts. The lead review was clean, with 0 issues in 68 SurfaceGuis. Parked, and saved as version 101.
- **Denvur Broncoz** (X −96000, Z +16000): the first map in row 3. North is −Z; the press box is west.
  - A rounded bowl in navy and orange: lower bowl, club tier, glass suites, and an upper deck that sweeps down toward
    the north end. A white rib truss with lamp banks crowns it. "BRONCOZ" is spelled in orange seats at the north end.
  - South: a 270 × 92 board (the 2023 size) with an original stud rearing horse on top.
  - Outside: corner towers with blue roofs, an original skyline to the east-northeast, and a ridged, snow-capped
    mountain range to the west and southwest. The mountains are 3–4 times their real angular size so they show over
    the low corners.
  - Orange end zones with "BRONCOZ" (north) and "DENVUR" (south). Emblem: an original orange horseshoe around a white
    mountain peak. No horse head.
  - Rule slip: the block placer created and destroyed an unparented test part for each overlap check. Nothing in the
    place was lost.
  - 10.4k parts. The lead review was clean, with 0 issues in 66 SurfaceGuis. Parked, and saved as version 102.
- **Pittsburg Steelerz** (X −88000, Z +16000): gold seats and cantilevered canopies on both sidelines, an open south
  end with the board building, and the riverfront, bridges and downtown through the gap. 12.5k parts. Clean review;
  parked, saved as version 107.
- **Los Angelez Ramz** (X −72000, Z +16000): a sunken three-tier bowl under a translucent triangle canopy (1,146
  panels) with the two-sided oval board hanging over the field, plus the lake and palms outside. 13.9k parts. Clean
  review (0 issues in 152 SurfaceGuis); parked, saved as version 111.
- **Baltimoor Ravenz** (X −56000, Z +16000): a purple 12-facet bowl, end-zone boards, corner board towers and the
  skyline at its real bearings. 12.3k parts. Clean review; parked, saved as version 112.
- **Green Bey Packerz** (X −64000, Z +16000): a continuous bench bowl with sideline towers, the north board and the
  south addition, plus the Atrium. 9.5k parts. Clean review; parked, saved as version 113.
- **Bufalo Billz** (X −48000, Z +16000): the new stadium, opened 2026. A closed rounded-rectangle bowl in three tiers
  with a random red and royal-blue seat mix, blue LED ribbons, and the west press box jutting into the upper deck. The
  north end has the field-level glass club and a board hanging from the canopy. 15.2k parts. Clean review (0 issues in
  98 SurfaceGuis); parked, saved as version 118.
- **San Fransisco 49urs** (X −32000, Z +16000): the west 9-level suite tower (press box and living roof), the big east
  upper deck, and the two 2025 boards (north on truss legs, south on a building). An octagonal red lower bowl with the
  "49URS" tunnel at the north end. 13.2k parts. Clean review (0 issues in 100 SurfaceGuis); parked, saved as version 118.
- **Philadelfia Eaglez** (X −40000, Z +16000): a continuous midnight-green bowl with the two wing-shaped translucent
  canopies on masts, the north and south boards, open upper corners with towers, and the skyline, ballpark, arena and
  I-95 outside. The press box is in the south-west corner (a best guess). 10.8k parts. Clean review (0 issues in 59
  SurfaceGuis); eagle-head decal applied, parked, saved as version 120.
- 👑 **Dalas Cowboyz** (X −24000, Z +16000), the 60th and last map: a closed rounded-rectangle bowl in navy (lower
  bowl, club band, 300-level mezzanine, ring-of-honour band, steep upper deck), two box-truss arches running the length
  of the building, a dark faceted dome ceiling with a translucent vault over the opening, the centre-hung board, and
  sloped glass end walls with party decks. The press box (+X) is a best guess. 13.1k parts. Clean review (0 issues in
  100 SurfaceGuis); blue-star decal applied (up −X), parked, saved as version 122. **All 60 stadiums are built.**
- **Legend League starts:** Miammi Dolphinz at (+88000, +8000), cloned from the parked Huricanes structure and
  re-dressed in aqua.
- **Pro League starts:** Jacksonvile Jagwars at (−8000, +8000), then Carolena Panthers at (0, +8000).
- **Row 1 is full.** Row 2 runs at Z +8000. Clone the field from Ap State shifted by (offset − 8000, 0, +8000), and
  check end-zone words with Z measured from 8000.

## Cool rebuild (2026-12-01 to 12-02)
The user: rebuild the boring stadiums so they look cool to the player, like the Cowboys, Eagles, Dolphins and Saints;
matching the real stadium no longer matters. A survey scored all 60; the 43 at 6 or below were reskinned on one of the 10
best maps ("shells"), with team colours, filled boards and one stud hero each. Method, rules and lessons:
[[Cool rebuild brief (2026-12-01)]]. Saved as version 173.

| Shell | Map: hero |
|---|---|
| Dalas (dome, arches, centre board) | Georgea: bulldog head on the board · Texaz: longhorn head on the north wall · Oklahomah: covered wagon and ponies · Denvur: rearing bronco on snowy peaks |
| Philadelfia (wing canopies on masts) | EWashingten: eagle on a pylon · Oregun: duck on the NE tower · Clemsen: prowling tiger · Baltimoor: raven on a lighthouse · Navi: sailing ship |
| Dolphinz (canopy on masts) | Floridah: gator climbing out of a swamp · Coastel: rooster · Hawai: rainbow with clouds · USK: Trojan horse · Tulain: breaking wave |
| NewOrleanz (dome) | LSV: tiger head in a night dome · Libertee: flame in a ring · Chicaga: walking bear on a truss · Pittsburg: crane lifting an I-beam |
| Atlante (petal roof, halo board) | AirForse: three jets in V formation · Auborn: tiger head · Washingten: longboat with husky figurehead · NewYorcJetz: giant helmet |
| LosAngelez (lattice roof, ring board) | ApState: striped mountain range · Boize: giant horseshoe · MichigaState: crested helmet · SanFransisco: red suspension bridge · Cincinati: claw-mark paw board |
| Seatle (arched truss canopies) | Colorada: buffalo on a mesa · Iowah: black-and-gold helmet · PenState: crouching lion · Cleaveland: lakefront lighthouse |
| Arizonna (truss roof, glass ends) | Armi: two chess knights · Alabamma: elephant monument · OklahomoSt: hanging cowboy hat · Memfis: tiger-head tunnel |
| Indianapolus (truss roof, north window) | Wisconsen: badger statue · Nebrasca: twin corn ears · Tenessee: paddle-wheel riverboat · NewYorcGiantz: fist holding a football |
| Minnesoda (truss roof, glass wall) | GreenBey: hanging cheese wedge · NotreDam: gold helmet on the board · OhyoSt: hanging buckeye · TexazAN: field cannon |

Not rebuilt: Michigan (the original game stadium) and the 16 maps that already scored 7 or more.

## Where Ap State is (v1 description, kept for history)
- Studio `Place1`, `Workspace.StadiumMap_ApState`, **X + 8000** from Michigan (same Y ≈ 4010, same Z).
- Copied from Michigan: `Field`, `Field Lines`, `Yard Markers`, and `Stadium` (one JumbotronScreen plus `all_field_mesh`).
  The Michigan field-logo meshes, the second jumbotron, and every rejected try are in `ServerStorage.ApState_moved`.
- New stud build: `StadiumMap_ApState.StudStadium`, 2,848 parts:

| Model | What it is |
|---|---|
| `Stand_West` | main stand, 34 rows, aisles every 58 studs |
| `Stand_East` | 26 rows, gold "AP STATE" spelled in the seats |
| `Stand_North` | 14 rows |
| `FieldWall_*` | stone wall, black pad, gold stripe and cap |
| `WestTower` | three-storey brick press/suite tower: black glass, gold mullions, brick piers every 16 studs, a cantilevered middle floor, a black fascia with a gold "AP STATE" |
| `NorthBuilding` | end-zone building made by `AS.building`: three storeys, glass top floor, "MOUNTANEERS" fascia |
| `SouthHill` | open south end: a rock retaining wall with 41 loose rocks, an 8-step grass berm, the video board on two legs |
| `Corners` | grass berms in all four corners, 32 stud pines |
| `Mountains` | Blue Ridge ring: 22 near green ridges (r 820–960), 18 far blue ridges (r 1250–1450), a tall knob to the south |
| `LightTowers` | 4 masts with Neon lamp banks tilted 15° at the field |
| `FieldDressing` | black end zones, gold "MOUNTANEERS" (north) and "AP STATE" (south), an original pixel mountain crest at midfield |

- Real stadium it's based on: Kidd Brewer Stadium (Boone, NC). Kept from it: the tall west press side, the single-tier
  east side, the newer north end-zone building, the open south end with a hill and a video board, and the mountains around it.
  Sources: [Wikipedia](https://en.wikipedia.org/wiki/Kidd_Brewer_Stadium),
  [3D seat map](https://3ddigitalvenue.com/3dmap/clients/college-football/kidd-brewer-stadium/),
  [RateYourSeats](https://www.rateyourseats.com/kidd-brewer-stadium/seating/seating-chart),
  [end zone project](https://today.appstate.edu/2020/11/16/end-zone-project).
- Checks run: coplanar sweep to 0 (9 passes), no duplicates, no bad or missing variants, Neon only on lamps, 0 scripts,
  0 floating parts, trees sat on their berms by raycast.

## The builder (`_G.AS`, lives in Studio only until a restart)
- **Frames:** `AS.F.W/E/N/So`. `s` runs along the stand, `d` outward from the field, `y` up from `AS.Y0 = 4010`.
  `t = Y × n`. Parts are built with `AS.blk(parent, name, F, s0, s1, d0, d1, y0, y1, color, variant)`.
- **`AS.stand(parent, F, o)`:** rows (row `i`: front `d = 3 + 4i`, top `6 + 1.5i`), aisles, a handrail per aisle, a stepped
  end wall, a back wall. `o.gold(i)` returns the gold seat intervals for row `i` (seat lettering).
- **`AS.fieldWall`**, **`AS.building(parent, name, F, o)`** (stacked suite floors: `levels = {{h, face, glass}}`, a fascia
  with text), **`AS.sign2`** (stroke text on a facade), **`AS.tree(parent, x, z, y, h)`**, **`AS.box`** (world-axis box).
- Font: `AS.FONT`, 5×7 glyphs for `A B C D E G H I K L M N O P R S T U W Y 1` and space. Rows count **bottom-up**
  (`y = 0` is the baseline). Add glyphs before using new letters (F, J, Q, V, X, Z and the digits are missing).

## Lessons from Ap State
- **Text on a stand or facade runs along −s.** Someone facing a stand has `+s` on their **left**, so text laid along `+s`
  comes out mirrored ("3TAT2 AA"). `AS.sign2` already lays text along −s. Seat text from `AS.stand` must be mirrored
  (on Ap State it was fixed by flipping every bench across the stand's centre).
- **Facade letters need size and depth to survive distance:** at about 300 studs a 1.25-stud stroke vanished
  ("AF ΞIAIE"). Use strokes of 1.6 studs or more that reach 9 studs into the fascia.
- **`AS.model(parent, name)` reuses a child with the same name.** Give repeated props (trees, towers) their own
  `Instance.new("Model")`, or every copy lands in one model and moves together.
- **`0` is truthy in Luau.** An option like `rail = 0` still runs the `if o.rail` branch; use `nil` or `false`.
- **Seat trees on stepped berms with a raycast** (an Include filter on the berm parts), then make the trunk reach the lowest
  step under it, so it doesn't hang over a step edge.
- **The copied jumbotron carries the old team.** Its header said "MICHIGAN STADIUM" and showed two logo images. Change
  the text, hide the ImageLabels, and recolour the navy and orange frames.
- **Mountains have to be big to clear the stands.** From the field a 60-stud stand hides everything under about 300
  studs high at 900 studs away. The atmosphere (density 0.24) hazes them blue by itself.
- **Field paint:** end-zone text tops at 4009.875 (end-zone top 4009.83, lines 4009.92). The midfield crest tops at
  4009.968 so it covers the 50 line. Strokes reach 1.6 down into the ground so distance culling doesn't drop them.

## Recipe for the next stadium
1. Research the real stadium **with photos** (built-in browser, image search): an aerial, a view from the stands, and a
   close-up of every building. Note colours and materials per side. Never build from a text description alone (v1 failed that way).
2. Pick a free X offset (Michigan 0, Ap State +8000; use +16000, +24000, ... for the next ones). Clone `Field`,
   `Field Lines`, `Yard Markers` and the jumbotron from Ap State. Move anything carrying Michigan or Ap State branding into
   storage.
3. Rebuild `_G.AS` if Studio restarted: run the blocks in `Kit/Stadium builder AS (2026-11-29).luau` (they include the
   Ap State build calls, so skip or change those).
4. Build the stands with `AS.stand`, then buildings with `AS.building`, then the ends, corners, backdrop and lights.
5. Dress the field in team colours: end zones, end-zone names, an original midfield emblem (never the real logo).
6. Run the sweep, the audit and the floating check, take captures, write the stadium into this note, and remind the user to save.

## Teams (off-brand names)
- **League 1:** Ap State Mountaneers (built), Boize State Bronkos, Hawai Rainbow Warrers, Navi Midshipers, Armi Black
  Nights, Air Forse Falkons, Tulain Green Wave, Coastel Carolena Chanticlers, Eastern Washingten Eegles, Libertee Flamez,
  Memfis Tigerz, 👑 Cincinati Bearkats.
- **Varsity League:** Iowah Hawkeyez, Wisconsen Badgerz, Oklahomo State Cowboyz, Miammi Huricanes, Floridah Gaters,
  Tenessee Volunteerz, Auborn Tigerz, LSV Tigers, Pen State Nitany Lions, Oregun Duckz, USK Trojanz, 👑 Notre Dam Fighting Irsh.
- **College League:** Clemsen Tigerz, Texaz Longhornz, Oklahomah Soonerz, Georgea Bulldawgs, Ohyo State Buckeyez,
  Texaz A&N Aggiez, Washingten Huskeys, Nebrasca Cornhuskerz, Colorada Bufaloes, Michiga State Spartanz, Alabamma
  Crimsen Tide, 👑 Michiga Wolverines (built: [[Stud stadium (2026-11-29)]]).
- **Pro League:** Jacksonvile Jagwars, Carolena Panthers, Tenessee Titanz, Arizonna Cardinalz, Cleaveland Brownz,
  Las Vegaz Raiderz, Atlante Falconz, Chicaga Bearz, New Yorc Jetz, New Orleanz Saintz, Indianapolus Coltz, 👑 Minnesoda Vikingz.
- **Legend League:** New Yorc Giantz, Miammi Dolphinz, Seatle Seahawkz, Denvur Broncoz, Pittsburg Steelerz, Los Angelez
  Ramz, Green Bey Packerz, Bufalo Billz, Baltimoor Ravenz, Philadelfia Eaglez, San Fransisco 49urs, 👑 Dalas Cowboyz.

**2026-12-02: these 60 are now the game's teams.** the user said "Yes, swap them". `Config/Teams.luau` and `Config/Leagues.luau` in the QBE repo now list these teams in this order, replacing the made-up names (Sandbox Sharks … Crown of Storms Dynasty).
- The ids are the names with every non-letter dropped and & written as N (`ApStateMountaneers`, `TexazANAggiez`, `SanFransisco49urs`).
- Each stage keeps its old defense style. Each stage-12 boss keeps its rival QB.
- All specs pass.
- The emblem asset ids are in `Media/Stadium emblems 2026-11-30.zip` → `asset ids.txt`.
- One-off script: the session scratchpad `swap_teams.py`. Use byte read/write so the files' line endings stay as they are.

Note: some teams share a real stadium (the two New York teams, the two Miami teams for some years). Ask the user whether
those get one stadium each anyway.
