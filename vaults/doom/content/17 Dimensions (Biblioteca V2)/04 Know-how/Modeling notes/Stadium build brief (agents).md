# Stadium build brief (for each stadium agent)

The user approved Ap State on 2026-11-29 and said "keep going": build the other 58 team stadiums. Each agent builds
**one** stadium, following this brief. The quality bar is **Ap State as it is now** (`Workspace.StadiumMap_ApState`)
and Michigan (`Workspace.StadiumMap`). Recipe, history and lessons: [[Team stadiums (2026-11-29)]].

## Read first
1. `04 Know-how/Modeling notes/Team stadiums (2026-11-29).md`: all of it, especially "v2 lessons", "v3 lessons",
   "QA round 1" and "round 2".
2. `04 Know-how/Modeling notes/Modeling — start here.md`: the Lessons list.
3. `00 Start here/Your rules for Claude.md`.
4. The studify skill: `C:\Users\<you>\.claude\skills\studify\SKILL.md`.
5. `Kit/AS library (clean, 2026-11-30).luau`: the `_G.AS` builder (definitions only). Read it to learn the functions.

## Studio
- Place "Stadiums.rbxl", studio_id `baa23482-72f4-442b-98ff-3d4bdb2a3af1` (since 2026-12-02; ids change whenever Studio reopens the place, so check `list_roblox_studios` first), Edit datamodel. (The old id `d2837e6e-…` is
  gone since Studio restarted on 2026-11-30.)
- `_G.AS` lives in memory only. If `_G.AS` is nil (after a Studio restart), run
  `loadstring(game.ServerStorage.AS_Library.Source)()` or `require(game.ServerStorage.AS_Library)` to load it again.
  The ModuleScript is saved with the place. Never edit it; put your own helpers in your own table.
- **Unsaved work is lost if Studio restarts** (batch 2 was lost this way). The lead saves the place after each batch.
- **Other agents build other stadiums in the same Studio at the same time.** Touch only your own
  `Workspace.StadiumMap_<Team>` and `ServerStorage.<Team>_moved`. Don't change Lighting, the sky, MaterialService, other
  maps or existing `_G.AS` functions. Put new helpers in your own table (for example `_G.AS_BOI`), or make them local.
  `ChangeHistoryService:TryBeginRecording` can return nil while someone else records; handle that.
- Before every `screen_capture`, run
  `powershell -NoProfile -ExecutionPolicy Bypass -File "<your scratchpad>/restore.ps1"`.
  Always pass `camera_position` and `look_at_position`.
- **Never delete, not even your own fresh junk.** Never call `Destroy()` or `ClearAllChildren()`. Move anything you
  replace into `ServerStorage.<Team>_moved`. If a generator over-produces, cap it before it runs; if it already ran,
  move the extras to `_moved`. (Wisconsen destroyed 586 of its own extra houses; that broke the rule.)

## Steps
1. **Research the real stadium with photos** (WebSearch, WebFetch, or the built-in browser to view images): an aerial, a
   view from the stands toward each side, and a close-up of every building. Use the **current** layout (check the photo's
   year; Ap State was first built from a 2019 photo and was wrong). Write down per side: tiers, rows, roof and canopy,
   press box, end-zone buildings, scoreboard, colours, glass, brick, surroundings (city, trees, mountains, water).
2. **Set up the map at your X offset:** clone `Field`, `Field Lines`, `Yard Markers` and `Stadium` (the jumbotron)
   from `StadiumMap_ApState`, shifted by (your offset − 8000) in X, into a new Model `StadiumMap_<Team>`. Recolour the
   field paint, end zones and jumbotron to the team (off-brand name only). Michigan is at 0 and Ap State at +8000, so the
   field centre is at X = offset, Z = 0, and the field top is about y 4009.9.
3. **Build `StudStadium`** with `_G.AS` (frames `AS.F.W/E/N/So` are built around X = 8000; make your own frames
   around your offset with the same fields `O`, `n`, `t`, `name`). Build the stands, then the press box and buildings,
   then the ends and corners, then the backdrop, lights and dressing. Match the real stadium's shape, tiers and colours
   at Ap State's detail level.
4. **Lettering and emblem:**
   - SurfaceGui decal text: RobotoCondensed Heavy Italic, an outline, `MaxDistance = 3000`, and TextSize 100 with a UIScale
     for big words.
   - Use `AS.decalText`, `AS.facadeText` and `AS.crest`-style emblems built from cylinders and wedges.
   - **Use the off-brand name only** (exact spelling from the team list), and **no real logos or real wordmarks**. Make
     an original emblem that fits the mascot.
   - No uploaded images.
5. **Finish:** boundary walls (invisible, collidable, CanQuery and CanTouch off). Check for washed-out end zones (an
   `all_field_mesh`-type overlay).

## Rules learned the hard way (each one was a rejection or a QA fault)
- **Hills and berms:**
  - Build them from WedgePart slopes (2–3 grades getting flatter toward the top), never flat grass steps (they read
    as bleachers).
  - **No visible wedge side faces**: hide slope sides inside buildings or stands, or leave flat grass.
  - No corner-wedge "pyramids".
- **Trees:**
  - Use AS.broadleaf / AS.pine, each in its own Model, seated on the ground by raycasts at the 4 trunk corners
    (trunk 0.4 below the lowest hit).
  - **0 trees clipping into buildings or into each other**: push the smaller tree away, test against buildings but
    not the ground, and move a tree out only when no spot is free.
  - Back them with a forest mass.
- **Mountains and backdrop:** round, as stacked upright cylinders in one colour per dome. No striped octagons.
- **Rocks:** clusters (3–5 blocks, 15° yaw steps, 2–3 tones, no stud variant, TopSurface Inlet), and never taller than
  the wall they sit against.
- **Stands:**
  - Seat standards only in full columns at aisles and stand ends (never at every bench break).
  - Portals and tunnels: cut every row that crosses them. Find parts by **name AND position**: `FindFirstChild` returns
    the first same-named part.
  - Ribbon text panels sit centred between aisle handrails.
- **Stud variants:**
  - `Studs_2` on benches, treads, stand walls, end walls, portal and tunnel walls.
  - `Universal` only on big ground and building faces (its stud-and-hole pattern looks broken on light stand walls).
  - `Weld` on structural members.
  - No variant when 2 or more dims are < 0.6. Neon only on lamps.
- **Text and frames:**
  - Text on a stand or facade runs along −s.
  - `AS.at` adds Y0 (4010) to y.
  - `AS.model` reuses same-named children.
  - `0` is truthy in Luau.
- **Scoreboard and blank walls:**
  - Anything behind a crest needs a visible plinth (the hovering-scoreboard fault).
  - Blank building walls get window grids and floor bands. Place each window only where `GetPartBoundsInBox` hits
    nothing but its host wall.
- **Colours from photos:** grey-blue glass, real brick tones. Not saturated royal blue.
- **Only the inside matters:** the view from the field and stands. No cartoon skies, no stairs or spawn points.

## Lessons from batch 1 (Boize State, Hawai, Navi, 2026-11-29)
- **Browser:** the browser pane is shared between agents, so another agent's search can replace your page. Open your own
  tab (`preview_start` with a url) and pass its `tabId` on every call. When the pane is hidden its screenshots time
  out. In that case, WebFetch a direct image URL (it saves the JPEG to tool-results) and Read the file.
- **Compass:** Ap State has north at +Z, which mirrors the real stadium as seen from the field. Boize used north = −Z so
  that it matches real life from the press box. Either works; say which one you used in your report.
- **Rotated parts:** `AS.sweep` skips anything not square to the world axes. Curved corners (built from 15° or 30°
  facets) need a sweep that handles rotation, plus a check for tops at the same height across different rotations.
  `_G.AS_BOI.sweepAny` and `crossY` do both.
- **Curved corners:** make them 30° segments with the joints on 15° lines, and put an aisle step along each joint. Cut the
  first and last facets at the radial line so they don't clip the sideline stands.
- **Stand details:**
  - Seat supports must stick out about 0.06 past the bench end, or the two faces flicker.
  - `AS.stand2` handrails have no posts and float, so add rail posts.
  - A rail top that sits exactly on its posts reads as floating; sink it 0.06 in.
  - A vomitory needs a dark back face that rises to the next row's top.
- **Cloned scoreboard:** use `CFrame.new(pos)` so it faces −Z. Work out the sightline from the field: the legs have to
  show above the stand in front.
- **Backdrop:**
  - Foothills: wide, low domes 1,450–1,650 studs out with a higher ridge at 2,000–2,300. Tall domes close in look like
    boulders.
  - Treelines behind a low end need trees 85–100 studs tall.
  - Parts are capped at 2,048 studs per axis, so a bigger ground plate is clamped without warning.
- **Order and spacing:** build the light masts before planting trees. `AS.broadleaf` has a canopy half-width of about
  0.48 × its height.
- **`AS.crest` wedges** can draw two spikes instead of one peak. Which fix works depends on the frame (see the Washingten
  lesson), so test with one capture. The crest should read upright from the press-box side, the way Ap State's does: its
  top points away from the press box.
- **Captures:** SurfaceGui text often shows up blank or stale in the first capture after a change, so capture again before
  "fixing" it. `screen_capture` can fail with "Target is not reachable" while other agents capture; retry.

## Lessons from batch 2 (Armi, Air Forse, Tulain, 2026-11-30)
- **Check the layout against an aerial.** Twice the lead's one-line description put a building on the wrong side (Tulain's
  premium building is east; Armi's Kimsey is south and the reservoir east). Trust the aerial, and say what you changed.
- **Squashed parts:** before reporting, list every visible part with a dimension under 0.01. Tulain's whole north
  checkerboard had collapsed to Size.Z 0.001 and was invisible; arc generators also leave zero-height slivers.
- **Corners:**
  - Joint items on faceted corners need a mitre depth of (R + d) / cos 15° − R, not d.
  - The straight stands next to a corner need mitred half-facet extensions, or you get steps of 3–7 studs.
  - Corner aisles at 0° and 90° line up with the straight stands' treads. Run `sweepAny` and `AS.sweep` one after the
    other, for up to 30 passes, until both report 0 in a single pass.
- **Rotated `AS.blk` parts** keep their depth on Size.Z. Resize them along their own axes, never along world X.
- **The cloned board at the −Z end** needs `CFrame.new(pos) * CFrame.Angles(0, math.pi, 0)` to face +Z.
- **Long sweeps:** never run a sweep over the whole map in one `execute_luau` call; Studio blocks for minutes and MCP
  drops. Start it with `task.spawn`, store the result in `_G`, and poll.
- **Forest columns:** give them random bottoms (identical bottoms leave hundreds of coplanar pairs). Lower them over
  about 140 studs toward clearing edges, or they read as pillars.
- **Trees:** check them against parking asphalt too. A canopy turned 45° reaches √2 × its half-width, so test spacing
  with `GetPartsInPart` on the real canopy parts.
- **Smaller details:**
  - Seat arm standards on chairback rows stop below the back top.
  - Wires thinner than about 1 stud look dashed beyond 800 studs.
  - Field-paint layers need 0.02 between them, or they flicker at distance.
  - Window panes are embedded 0.2–0.3 into their wall.
  - Upper decks need a fascia, a soffit and columns.
  - Crests facing −Z need right = +X.
- **A raycast that starts inside a part doesn't hit that part.** Check footprints instead of trusting a miss.
- **Studio can drop off MCP for a minute** while others capture. Run restore.ps1 again and retry; `_G` survives.

## Lessons from batch 3 (Coastel, Eastern Washingten, Libertee, 2026-11-30)
- **Colours render brighter than in photos.** Saturated turf, teal and brick wash out in Studio's lighting. Pick colours
  about 20% darker than the photo: red turf about (150,20,32), teal turf about (0,100,106), brick about (136,64,48).
- **Hillside letters and emblems:** a flat pale "clearing" patch on a dome mountain looks like a sticker. Either use
  horizontal strips on each tier at that tier's radius, or leave the hillside plain. Never copy the real hillside letters.
- **Size the cloned board to its canvas:** 104 × 58.5 for the 768×432 canvas, so it isn't stretched.
- **Michigan's cloned field lines spill outside the field** (gold media lines and bench boxes reach X ±162). Move them out
  before you lay a track or a coloured surround.
- **A track around the field:** shrink the turf part to the field, then stack the track, the infield and the side strips
  below it, 0.02 apart.
- **Don't trust a game-day memory or an empty-bench aerial.** Aluminium benches seen from above look like a metal roof.
  Check a game-day photo from the same season.
- **Flat emblems:** the emblem's right is u × n (u = up, n = normal), or it reads mirrored. Test it with an asymmetric
  shape.
- **Text on a part turned to face up:** use `AS.decalText` (Top face). A SurfaceGui on the Front face of such a part stays
  blank.
- **Rotated wedges:** to make a WedgePart rise toward +n, use `CFrame.fromMatrix(pos, Y:Cross(n), Y)`.
- **Curved walls:** give each segment its own `AS.frame` and hide the joints with piers.
- **Map audit false alarms:**
  - "Possibly floating" flags parts that only touch; sink them 0.15 into their host.
  - It also flags ground tiles, because nothing is under them.
  - The tree-clip test counts invisible boundary walls; plant trees before building the walls.
- **Roads and slabs longer than 2,048 studs** are clamped without warning. Build them in chunks of 1,200 or less.
- **Parked cars cost parts.** Keep only the ones you can see from inside the stadium.

## Concurrency (2026-11-30)
The user asked for more speed twice, so up to **9 agents** now build at once in the same Studio. Keep every `execute_luau` call
short (under about 20 s): use `task.spawn` with results in `_G` for sweeps and audits, and build in chunks. One long call
freezes Studio for everyone. If Studio drops off MCP, wait and retry; don't restart anything.

## Parked maps (the user, 2026-11-30: "Yes, do both")
- Finished stadiums live in `ServerStorage.ParkedStadiums`. That keeps Workspace light; at 39 maps, parking took it from
  about 660k parts to about 100k.
- Only `Workspace.StadiumMap` (Michigan, the original game stadium) and `Workspace.StadiumMap_ApState` stay in
  Workspace. Ap State is the field clone source and the quality bar.
- Your own map stays in Workspace while you build. The lead parks it after review.
- To study a finished map (e.g. to clone Huricanes' structure for Dolphinz), read or clone it in code from
  `ServerStorage.ParkedStadiums`. Never move a parked map back.
- The overproduced Alabamma houses (9,432 parts) were cleared with the user's OK. Other `_moved` folders stay.

## Lessons from the rolling builds (USK, 2026-11-30)
- **Photos when the browser is full:** use the Wikimedia Commons API (list the category's members, then get a
  thumbnail URL) and fetch with WebFetch or curl.
- **CSG arches:** `AS.at` adds Y0, so a cutter cylinder goes at baseY plus its spring height. USK's cutter sat at field
  level, so `SubtractAsync` cut nothing and the arches came out square. After any subtract, check the cut with a raycast.
- **Stepped end walls make the sweep go round in circles** when their pieces share identical side faces. Make
  neighbouring pieces differ in thickness by about 0.05.
- **Corner video boards:** turning a board to face the field centre pushes its legs into the stand behind it. Keep the
  board parallel to its facet.
- **Wide SurfaceGui boards:** TextScaled stops at 100 px, so lower PixelsPerStud (for example 8 → 4) to get big letters.
- **Current aerial in one call (Clemsen):** use curl on Esri's `World_Imagery/MapServer/export` with a lon/lat bbox and
  `f=image`. Shrink 3–4 MB photos to about 1400 px wide with PowerShell before reading them.
- **Facet rows:** place facet rows at depth d·cos 7.5°. Facets then meet the straight stands and each other at the joints,
  with no mitre extensions.
- **If `AS.sweep` swings back and forth** (13 → 13 → 13), alternate it with an oriented-box sweep (parallel face normals
  plus a plane match). Both reach 0.
- **Seat letters on steep upper decks** need seat backs. Without them, the letters were nearly invisible from the field.
- **Statues on boards:** set them side-on. Head-on, Clemsen's tiger read as a robot.
- **Trust the aerial over the brief:** Clemsen's one-line brief put the Hill at the wrong end, and Texaz's put the board
  at the wrong end.
- **Official athletics facilities pages** have good current photos. Fetch the HTML with curl and pull out the image URLs.
- **Splitting rows for portals:** when the split pieces' ends line up on consecutive rows, `AS.sweep` oscillates forever,
  because it grows both sides. Grow only the side that coincides.
- **Audit duplicate key:** include orientation. Mirrored wedges that share a hypotenuse have the same position and
  size, so they show up as false duplicates.
- **Tree overlap tests:** exclude the cloned `Field` model. Its `Field.Base` is a transparent 1910 × 1910 slab that
  blocks every tree.
- **Burnt orange:** (138,56,16) worked. (126,50,14) reads brick-red, and (150,60,14) reads bright orange.
- **Cloned goal meshes (Georgea):** removing their SurfaceAppearance turns them black. If they look wrong, build stud
  goalposts instead.
- **`AS.at(F, s, d, y)`:** the arguments go s, d, then y. Swapping d and y left a sign floating 130 studs up.
- **`AS.facadeText` and `AS.decalText` don't set MaxDistance.** Set it to 3000 after every call.
- **Rounded corners:** extend each straight with a mitred half-facet of width (R0 + d)·tan 15°, and put a full-depth step
  part on every joint.
- **Board score lines wrap onto two lines.** Turn TextWrapped off and use a fixed TextSize.
- **The midfield emblem reads like Ap State's crest:** upright when seen from the press-box side, with its top pointing
  away from the press box.
- **Cutting parts by their position along a side (Texaz A&N):** check that the part faces that side and sits at the right
  depth. Band models hold parts from several sides, and a tunnel cut split the other sides' walls.
- **Handrail posts are 3 tall.** Projecting them onto the rail on steep decks made them short, and every rail was then
  flagged as floating.
- **Star wedges:** `side<0 → −n` (as in `AS.crest`) gives one peak; the opposite draws 10 spikes.
- **Maroon:** (92,20,30) renders pink. Use (64,10,18), and for seats (70,14,22) and (62,12,20).
- **Trunk floating check:** start the ray above the ground. A ray that starts inside the ground misses it.
- **Commons API 429 (Cleaveland):** with many agents running at once, the API rate-limits. Build the thumbnail URL
  yourself, `/thumb/<md5[0]>/<md5[0:2]>/<File>/1280px-<File>` (md5 of the underscored file name), and fetch it with WebFetch;
  curl gets HTML back.
- **One polygon helper for rounded bowls:** half-length plus (R0 + d)·tan 15°, using the same frame lines for every tier.
  It builds all tiers, walls and fascias without special cases.
- **Mitred ring bands** share top and bottom heights across different rotations. `AS.sweep` can't see this; the oriented
  sweep found 1,246 cases on its first run. Joint steps alternate their width by 0.06 per row.
- **Jetz lessons:**
  - **Moving parts "outside the walls" by bounds** also catches `Base (Underneath)`, and the field then shows tan. Exclude
    it by name.
  - **Thin far objects disappear:** a 3.2-stud rim vanished at 2,300 studs; 7 studs reads.
  - **Greens:** hunter green (14,74,52) renders teal. (10,60,38) reads as Jets green.
  - **Cloned Jumbotron text:** set the canvas and frame to 588×216 with UIScale 1, or TextScaled caps the big word small.
  - **Enclosed bowls** hide the surroundings from the field. Only tall features (over 300 studs, 2,000+ out) show from
    the top rows, so spend backdrop parts on skyline height.
  - **Shared stadiums:** keep all team dressing in `StudStadium.TeamDressing` so the second team can clone the structure
    and re-dress it.
- **Atlante lessons:**
  - **Pinwheel roof:** a pinwheel of triangle wedges shows sky slivers at its shared edges. Grow each petal about 1.2% from
    its centre to close them.
  - **Curved halo board:** a flat cloned board on it covers the panels beside it. Blank those panels or fill them with a
    gradient.
  - **Corner concourse floors:** lay one floor per facet, with tops 0.02 apart. A single full-width slab roofs over the
    corner rows.
  - **Red upper decks** read grey-pink until they get seat backs and darker steps.
  - **`facadeText`** adds no UIScale below an em of 10, so set TextSize directly.
- **Las Vegaz lessons:**
  - **WedgePart:** its right angle sits at local (−Y, +Z). A triangle helper that assumes (−Y, −Z) draws the wrong half.
  - **Flat emblem layers:** keep them about 0.02 apart; 0.005 z-fights.
  - **Translucent roof:** at 0.45 transparency, far towers ghost through it; 0.3 hides them.
  - **Glass:** 0.82 transparency in a neutral colour reads clear; 0.72 tints the view blue.
  - **`AS.sweep` on a big map:** run it in X strips so each call stays short.
  - **Captures:** screen_capture can sometimes return another agent's map. Retry until it shows yours.
- **EMBLEMS: NEW RULE (the user, 2026-11-30, replaces the emblem rules below).** "All of the emblems suck. They need to
  be like the actual field's emblem." He chose:
  - **Off-brand look-alikes:** the same shape, colours and layout as the real midfield logo, changed the way the names
    are. Example: the Raiders-style shield, eye-patch face and crossed sabres, with "RAIDERZ" in the band.
  - **Codex image decals, not parts:** one image per team from `/codex` (codex-ui-image, DESIGN mode). It is uploaded
    with `upload_image` and laid on the field. He OK'd the uploads.
  - **Recipe (pilot: Las Vegaz, 2026-11-30, saved as version 109):**
    1. Prompt (DESIGN mode, flat sports-logo style): describe the real midfield logo's parts and layout in your own
       words. Leave every text area as an EMPTY band ("no letters, text is added later"), so Codex can't write a real
       name. Quality medium, about 18k tokens.
    2. Check the alpha and measure the empty band in the PNG (PIL: dark-pixel runs down the centre column).
    3. Serve the folder (`python -I -m http.server <port> --bind 127.0.0.1`), then `upload_image`. Look at the image
       first for anything automod could misread.
    4. Move the old part emblem into `<Team>_moved.MidfieldEmblem_<desc>_<date>`. Inside `FieldDressing.MidfieldEmblem`
       add one part `EmblemDecal`: 84 × 0.1 × 84, Transparency 1, no collision or shadow, at (cx, 4009.98, cz), rotated
       so its RightVector points toward the press box. Give it a Top SurfaceGui (FixedSize 1024², MaxDistance 3000,
       LightInfluence 1) with an `ImageLabel` "Art" filling it. Add a `TextLabel` "Word" over the measured band:
       off-brand word, Montserrat Heavy, TextScaled, colour taken from the logo, and a 3 px dark UIStroke.
    5. The first capture is blank (the image is still loading). Capture again.
  - **Rollout (2026-11-30, "Yes, do all"):** 6 Opus agents each took about 10 teams. They worked from a shared brief
    (`scratchpad/emblems/BRIEF.md`), wrote a `result.json` per team (asset plus word boxes), and the lead applied all of
    them with one helper (`_G.EMB.apply`, source in `scratchpad/emblems/apply_emblem.luau`). The helper moves the old
    emblem child into `<Team>_moved.MidfieldEmblem_parts_2026-11-30` and sets the decal's up direction per map.
    - Codex sometimes paints a checkerboard instead of real transparency (Ohio State, Denver). Key it out and keep the
      raw file.
    - Most real logos have no empty text band, and letter logos keep their letters as shapes. Only Las Vegaz, Navi,
      Jetz, Pittsburg and Baltimoor have an in-game word.
    - Upload in batches of 1–4. Ten at once failed with "Target is not reachable" while other agents were uploading.
    - Each new image is blank on the first capture after it's applied, and SurfaceGui words can be blank too. Capture
      twice.
    - About 15–30k Codex tokens per emblem; the 59 cost about 0.9M in total.
  - Look-alike is the goal now, so the "must not copy" rules below no longer apply to emblems. Still never use real
    names, wordmarks, league shields or sponsors.
  - **Emblems must not copy the real mark's distinctive design.** The team's animal or object on its own is fine; a
    Dolphinz dolphin or a Panthers cat is unavoidable. Don't copy how the real logo is put together:
    - dolphin plus sunburst;
    - shield plus crossed swords (the lead suggested this for Las Vegaz; the user had it swapped for a starburst);
    - an oval wordmark;
    - a letter monogram;
    - hypocycloid diamonds;
    - a curled horn in a circle.
- **Dolphinz lessons (cloning a parked map):**
  - **Cloning:** clone child by child, then PivotTo and parent. About 13.8k parts takes 2–3 calls of 1–2 s each.
  - **Recolouring the clone:**
    - Number outlines are black MeshParts (0–5, G) plus `Arrow` unions under `Field.Numbers`; recolour them per team.
    - `Field` has two children named `Goalposts`, so search all descendants.
    - The goal pads ignore Color, because a SurfaceAppearance covers it.
    - Orange: (214,84,16) renders peach; (196,64,8) reads as true orange.
  - **Code gotchas:**
    - `table.unpack(...)` in the middle of an argument list passes only its first value.
    - An approved map sweeps dirty again once you add to it. Re-sweep after every re-dress.
- **Saintz lessons (domes):**
  - Set `CastShadow = false` on every dome or roof part, so the bowl lights as if it were open. White ceiling panels
    at (224,224,220) and (208,209,212) then read bright.
  - Build the dome as scaled copies of the bowl's back outline: 64 points around, 11 bands at
    h(f) = rim + rise·(1 − f²), and one radial rib per point.
  - To cut vomitories into existing rows, move the whole row model to `_moved` and rebuild it with a cuts function.
    That is cleaner than splitting parts. If a vomitory spans an odd number of rows, size the last wall to one row.
  - SurfaceGui text in captures can be stale on the first try. Capture twice before fixing anything.
- **Giantz lessons (cloning to a far offset):**
  - Studio keeps positions to about 0.008 stud at X ≈ 80,000 (about 0.004 at 56,000). Faces a sweep had separated can
    land on each other again after a move: 152 new same-plane pairs. Always re-run both sweeps after cloning a map to a
    new offset.
  - "NEW YORC GIANTZ" needs TextSize 19 on a 15-stud sign. 40-stud ribbon panels fit "GO BIG BLUE" at TextSize 46–52.
- **Chants are names too.** Team chants that are trademarked ("SKOL", "WHO DAT", "FLY EAGLES FLY") get the Z treatment:
  "SKOLZ", "WHO DATZ", "FLY EAGLEZ FLY". Add them to the real-names check.
- **Minnesoda and Indianapolus lessons:**
  - If OpenStreetMap has no pitch, read the field bearing off the aerial (the roof seam worked).
  - To see a skyline through glass, pull the towers in to about 700 studs plus the real distance in metres, and scale
    them about their base so the angular size holds. Use glass at T 0.8, or leave the window centre open.
  - A low end board hides the upper seats behind it. Move those seats to `_moved` and put a banner higher on the end
    wall.
  - Turn tall props (like the horn) side-on to the field. Facing the field, the horn read as a small scoreboard.
  - A `UIScale` on a cloned board's score line pushes the text off the canvas. Use TextSize 66 with no `UIScale`.
  - `ApState.Stadium` is a Folder, so `TranslateBy` fails on it. Move its parts by CFrame.
  - A failed first call can leave a ChangeHistory recording open. Saving still works.
- **Seatle lessons:**
  - Build an arch roof from tilted deck slabs. Take each slab's depth axis as outward-down with its along-edge part
    removed, so the slab stays a true rectangle. Cap the back cladding with wedges to follow the rising arch.
  - A tread that crosses several vomitories needs the split looped until a pass finds nothing (6 passes here).
  - Three sweeps reach 0 together: `AS.sweep`, a sweep in each part's own rotated frame, and a check for equal tops
    across different rotations (mitred corner joints).
  - Make GUI panels 0.35–0.65 thick and push them into their wall, or they get flagged as floating.
  - **The never-delete slip keeps coming back** (Chicaga and Seatle each deleted a part made in the same call). Put the
    rule in every agent prompt: "not even a part you just made".
- **Denvur lessons:**
  - Ridged mountains: a hip-roof shape from 2 WedgeParts and 4 CornerWedgeParts. Check each CornerWedge's handedness
    (swap X and Z if X × Y ≠ Z). A snow cap is the same shape scaled about the peak, or rock pokes through it.
  - Check mountain footprints against parking lots and lawns. Push them out in steps until clear, then darken them
    about 25% for the extra haze.
  - For a rail's height above a post, use the post's horizontal position along the rail, not a 3D dot product with the
    sloped rail (that flagged 50 rails as floating).
  - A rim that steps by section needs end walls and side cladding under each step, or dark slots show outside.
  - For overlap tests, keep one reusable query part for `GetPartsInPart`. Never create and Destroy a test part per
    check.
  - Corner-tower roofs taller than a low corner's back wall look like discs hovering over the stands.
- **Swapping an emblem (lead, Las Vegaz, 2026-11-30):** older maps can keep the emblem's text on a loose, invisible part
  next to the model (`FieldDressing.EmblemText`). When you swap an emblem, search for text within about 60 studs of
  midfield and move any leftover to `_moved`. Otherwise the old word shows doubled over the new banner.
- **Chicaga lessons:**
  - **Never Destroy, even a part you just made.** Resize it, or move it to `_moved`. Never Undo either, because the
    history is shared with the other agents.
  - A stand built in the brief's frames can't be both tapered and cantilevered without a ragged end. Keep the row
    width constant and close the end with a block-plus-wedge cheek wall.
  - `AS.sweep` can creep down by 2 per pass after rows are clamped. It reaches 0 in about 20 passes, so let it run.
  - When you sink a part 0.15 into its host to pass the floating check, make sure it reaches the real host. One
    stylobate only touched the cornice strip and hid a 1.9-stud slit behind it.
- **Octagonal bowls (Tenessee Titanz):**
  - Row length at its outer depth is L0 + tan 22.5° × d.
  - Cover each joint with a 4.2-wide step strip along the bisector at depth d / cos 22.5°.
  - Lift diagonal rows 0.012.
- **Vertical banner text:** use `TextLabel.Rotation = -90` with a fixed-offset label size.
- **Arizonna lessons:**
  - A SurfaceGui panel about 470 studs wide at 4 px/stud renders blank. Split ribbons into panels of 110 studs or less.
  - Anything poking through translucent roof fabric shows through it. Cap the walls under a sloped roof with wedges.
  - Retracted roof panels parked above a fixed roof leave sky slits at the sides. Add skirt plates.
  - `AS.decalText` end-zone words came out upside down in row 2 too. Check every map.
- **Exact field bearing (Carolena):** an OpenStreetMap Overpass query for `leisure=pitch` gives the field outline in one
  call. This helps when the aerial is blocked, for example by a concert stage.
- **Skyline heights:** scale them by real angular size (height ÷ distance). Compressing the distance makes towers loom too
  large.
- **Rescale towers** by moving and stretching their parts along Y, not by rebuilding them, so nothing goes to `_moved`.
- **`0` is truthy in Luau:** `lift = lift or 0.01` with `lift = 0` keeps the 0.
- **Captures:** keep corner cameras inside the back wall's radius. Just outside it, the capture shows a blurred close-up
  of a part.
- **Cap every generator's count BEFORE its loop runs (Alabamma).** A house loop made 3,304 houses and 9,432 extra parts
  went to `_moved`. Never leave a placeholder `:Destroy()` line in a script; one ran and deleted a board's UI.
- **Cloned field parts:** `Field.Base` and `FieldSize` are invisible. `Field Color.Sidelines."Sideline Color"` is the white
  border, so don't recolour it.
- **Joint treads oscillate in the oriented sweep** unless neighbouring rows alternate width (4.10 / 4.135). On stepped end
  walls, also alternate the inner face by 0.04.
- **Big text on a corner board:** for a 90 × 40 board, set CanvasSize to 486 × 216 and UIScale to 0.2.
- **Emblem text belongs inside the emblem model (lead, Michiga State).** That map's "MSV" banner text was a separate
  `EmblemText` part, so turning the emblem left the text behind. Keep every emblem part in one model.
- **SurfaceGui panels** should be at least 0.15 thick. At 0.1 thick, 0.06 in front of the face, the gap left gets them
  flagged as floating.
- **Seat standards** at every aisle bench end cost about 4,100 parts. Budget for them.
- **The oriented sweep can creep** down by about 2 fixes a pass. Allow 30+ passes.
- **S, N and Z look the same upside down.** Check end-zone words in code, not only in a capture.
- **Colour compares on cloned parts** need a tolerance, not `==`.
- **Dated current photos (Jacksonvile):** team-site pregame photo galleries have 2026 game-day shots. Make a contact sheet
  of the thumbnails first.
- **Corner facets near the corner point:** skip benches and joint steps when a facet's half-length is under 4.5. Raise
  each facet's tread tops by about 0.0025.
- **Light-rack frames** should be light grey. A dark frame makes the Neon lamps read as black boxes from the field.
- **Palms on an end deck hide the board.** Put them in the corner terraces.
- **Colours that held:**
  - Teal end zones (0,80,88). (0,100,106) still looks pale aqua.
  - River water (38,78,98). (46,94,116) looks cyan.
- **Parapets on a deck edge get flagged as floating.** Widen them 0.3 into the deck.
- **Rotation-aware sweep (Colorada):** grow parts along their own yaw group's axes. Growing along the nearest 90° axis
  never converges.
- **Past ±955 from field centre there's no cloned ground.** Lay a ground plate there before planting a forest.
- **Forest overlap test:** leave the ground out of it. Including it moved 242 columns into `_moved` as junk.
- **`OverlapParams.FilterType`** takes `Enum.RaycastFilterType`. There is no `Enum.OverlapFilterType`.
- **Haze:** features at 1,700 studs or more turn blue-grey. Put a signature rock feature about 1,100–1,300 studs out, in a
  darker, more saturated colour.
- **Studio can't fetch from localhost.** HttpService to 127.0.0.1 is refused, so paste build code inline.
- **`GetBoundingBox` on a frame-built model (Nebrasca)** is oriented to its first part, so it comes back rotated. Work out
  bounds from per-part world boxes (`AS.aabb`).
- **Don't lay a plaza slab over the field.** A slab topping above about 4009.85 turns the field grey from above, so leave the
  area inside the walls uncovered.
- **Facing emblems:** use `CFrame.lookAt(pos, pos + n)`. A `fromMatrix` call with the wrong-handed Z gives a mirrored frame.
- **Corner fans:** centre the 30° facets on the wall corner (±150, ±250). Extend the straight rows by (d + 4.3)·tan 15°, and
  put full-depth steps on the 15° joints.
- **The field green plate (Ohyo State):** `Field Color.Outer."Base (Underneath)"` (1597 × 1165) also covers the ground
  outside. Shrink it to the bowl interior before laying plazas, and save its old size and CFrame as attributes.
- **Goal mesh:** hide it and build posts from parts. Don't strip its SurfaceAppearance.
- **Horseshoe curve:**
  - Size each row's tread to the segment width at its back edge, and stop benches 2.25 short of the joint.
  - Put joint aisle steps at depth (R + d)/cos 15° − R.
  - Offset neighbouring segments' tread tops by 0.006 / 0.012.
- **Tunnels:** split field-wall stripes and caps around the opening, and give the tunnel floor a dark slab.
- **Distant skyline:** use wide vertical window strips. Horizontal bands on 600-stud towers cost about 900 parts.
- **Long segments** (rivers, roads): clamp their ends to the map bounds.
- **Press box:** about 0.6 of the upper deck's height, or it looks tiny from the far stand.
- **Wedge flip depends on the frame (Washingten).** For a flat field emblem (n = +Y, up = +X), the batch-1 "flip X"
  fix drew two spikes per ear. Test with one capture.
- **The cloned ground is turned 90°.** "Base (Underneath)" covers x ±582 and z ±798. Read its world extents before laying
  water or lawns beside it.
- **Bounds check on rotated cylinders:** use centre ± radius. `AS.aabb` overstates them.
- **Cantilevered roofs:** the bottom chord must clear the upper deck's back wall and top rows. Back cladding between the
  top row and the roof stops the "roof on stilts" look, and the ends of an upper deck need columns under the soffit.
- **Angled 45° corners (Oklahomah):**
  - Row half-length is base + tan 22.5° × d.
  - Size the treads at the outer edge so they overlap at the joint, then cover the joint with a 4.2-wide step frame
    along the bisector.
  - Lift corner rows 0.012 so they don't share tops with the side rows.
- **Cap tree generators before running them.** A broadleaf is about 18 parts, and 575 trees came to about 10k parts.
  Plant detailed trees near the stadium and use a cheap forest ring further out.
- **Forest blocks:** move a block together with its top lobe. Moving only the block leaves the lobe floating.
- **Exterior signs rotated to face outward** must stand in front of the pilasters, on their own backing plate.
- **Crimson emblems turn pink in Studio.** About (98,12,20) holds.
- **Signature backdrop:** check its bearing from the photo's own camera angle. Texaz's Capitol and skyline hid behind the
  board until they were moved to their real bearings.
- **Sunken bowls:** put the outside plaza at concourse height. Trees then show over the rim the way they do in photos.

## Offsets (field centre X; Z = 0)
Michigan 0 · Ap State +8000 · Boize +16000 · Hawai +24000 · Navi +32000 · Armi +40000 · Air Forse +48000 ·
Tulain +56000 · Coastel −8000 · Eastern Washingten −16000 · Libertee −24000 · Memfis −32000 · Cincinati −40000 ·
Iowah −48000 · Wisconsen −56000 · Oklahomo State −64000 · Floridah −72000 · Huricanes −80000 · Tenessee −88000 ·
Auborn −96000 · LSV +64000 · Pen State +72000 · Oregun +80000 · USK +88000 · Notre Dam +96000. **Row 1 is full.**
Row 2 (Z = +8000) so far: Clemsen −96000 · Texaz −88000 · Oklahomah −80000 · Georgea −72000 · Ohyo State −64000 ·
Texaz A&N −56000 · Washingten −48000 · Nebrasca −40000 · Colorada −32000 · Michiga State −24000 · Alabamma −16000 · Jacksonvile −8000 · Carolena 0 · Tenessee Titanz +8000 · Arizonna +16000 · Cleaveland +24000 · Las Vegaz +32000 · Atlante +40000 · Chicaga +48000 · New Yorc Jetz +56000 · New Orleanz +64000 · Indianapolus +72000 · Minnesoda +80000 · Dolphinz +88000 (Huricanes structure, re-dressed) · Seatle +96000. **Row 2 is full.** Row 3 is at **Z = +16000**, starting at X −96000 (Denvur), then −88000 (Pittsburg), −80000 (Giantz, a clone of the Jetz structure), −72000 (Los Angelez), −64000 (Green Bey), −56000 (Baltimoor), −48000 (Bufalo), −40000 (Philadelfia), −32000 (San Fransisco), −24000 (Dalas). All 60 teams are placed. Clone the field shifted by
(X − 8000, 0, +16000), and check the end-zone words relative to Z 16000. Stay within ±100,000. The second row is at **Z = +8000** (X = −96000 … +96000, step 8000). The field centre is then (X, Z = 8000), so clone
the field shifted in Z as well as X, and build your frames around that centre.

## End-zone word check (lead, 2026-11-30)
- **End-zone words must read from midfield** (letter tops toward the end line). Iowah's north word came out upside down.
  Check in code: for an `AS.decalText` part (SurfaceGui on Top), text up = `-part.CFrame.RightVector`. It must point
  away from midfield: `upZ * sign(part.Z) > 0`. If it doesn't, rotate the part 180° about Y. Then confirm with a capture.

## Checks before reporting
- Run `AS.sweep(listOfYourParts, {}, 10)` and repeat until a 1-pass run reports 0.
- Map audit (`C:/Users/<you>/.claude/vault-router/audits/map_audit.luau` with ROOT set to your StudStadium). Expect
  0 duplicates, 0 variants that won't render, 0 Neon outside lamps, 0 scripts. Explain every "possibly floating" item.
- Tree checks: 0 clips into buildings, 0 tree overlaps, 0 floating trunk corners.
- Captures: midfield toward each of the 4 sides, two upper corners, and a close-up of each signature feature. Look at
  them yourself like a harsh QA reviewer and fix what you see (hard edges, slivers, clipping, noise, blank walls, wrong
  colours) before reporting.

## Report back (to the lead, not to the user)
- What you built per side and how it maps to the real stadium, with the photo sources.
- Part count and the check results.
- The capture file paths.
- Anything you couldn't match.
- Lessons for this note.

Don't edit vault notes; the lead merges them.

## Philadelfia lessons (2026-11-30)
- **Sweep grouping bug:** when grouping parts by axis direction, `string.format("%.3f", -0.0)` gives "-0.000", so
  parallel parts land in different groups and are never compared. Add `+0` before formatting. This hid 118 same-plane
  pairs.
- **Chained beam segments:** growing every flagged part by the same amount lines the neighbours up again. Add a small
  amount that depends on position.
- **Overpass:** overpass-api.de and private.coffee returned 406. The maps.mail.ru mirror worked.
- **Commons thumbnails:** curl with a browser user agent works but hits 429 after about 3 fast requests; wait about 8 s.
- **Canopy back columns** behind a back wall's cap float: put them over the cap, and add dark back walls up to the roof
  edge so it doesn't read as a roof on stilts.
- **Board side panels** standing in front of a board's backing float: make them thick enough to reach it.

## Dalas lessons (2026-11-30)
- **One offset-polygon generator for the whole bowl** (16 segments, facet normals at 15°/45°/75°) drove every tier,
  ribbon, suite band, ceiling ring and skin. A sweep grouping parts by canonical rotation axes converges well on it.
- **Ceiling panels on convex joints** must be sized to the outer-edge length; sized to mid-depth they leave slits up to
  3 studs wide.
- **Tilted end wall under a dome:** solve where the wall top meets the ceiling numerically, then stop the end ceiling
  rings at that depth.
- **A translucent vault over a dome opening** leaves sky slots at its ends and rounded corners; close them with end and
  corner-facet strips.
- **To embed a field-facing panel into its wall,** grow it, then move it by −LookVector (not toward the field).
- **Board big word:** TextScaled caps it small. TextScaled off, TextSize 100 and UIScale 4.4 reads big on a 984×432
  canvas.
- **Overpass** returned 406 from three mirrors; the Esri aerial was the only bearing source.

## Emblem decals: verified (2026-11-30)
- An Opus agent captured all 49 parked maps that got a decal this round (Michigan, Philadelfia and Dalas were checked by
  the lead). All passed: upright from the press-box side, words in their bands, no checkerboard, no cropping.
  - Almost every first capture of a parked map showed bare turf; the second showed the decal. Always capture twice.
  - Small looks to fix if the user asks: Tenessee's T reads gold rather than orange, Alabamma's A reads pink rather than
    crimson, Auborn has a thin white sliver where the U meets the A, and MichigaState has a faint smudge in the helmet.
  - Logos that keep real initials in close to the real design: EWU, ATM, "ny", OU. These are allowed under the
    letter-logo rule. The user saw the list and said "Keep them as is" (2026-11-30).
- Final check (version 122, nothing unsaved after): 60 maps, each with exactly one `MidfieldEmblem.EmblemDecal`. 58 are parked, and Michigan
  and Ap State are in Workspace.
