# Cool rebuild brief (for each rebuild agent, 2026-12-01)

The user, 2026-12-01: "go back and all of the boring stadiums, rebuild them and make them cool, like the Cowboys, Eagles,
Dolphins, Saints … It doesn't matter if it is not going to match what the stadium looks like anymore. It just matters
the look. For the player."

So for a rebuild, **the look for the player beats realism**. Keep the team's identity (colours, off-brand name, emblem,
a nod to its setting), but build the stadium a player would find exciting to walk into.

This brief adds to [[Stadium build brief (agents)]]. Every rule there still holds (Studio setup, never delete, no Undo,
stud variants, text rules, end-zone word check, sweeps, audits, captures, report format) except where this note says
otherwise. Read both.

## The bar: the four cool maps
Study these before building (read or clone them in code from `ServerStorage.ParkedStadiums`; never move them):
- **`StadiumMap_Dalas`**: a closed three-tier bowl, two giant box-truss arches over the roof, a dome ceiling with a
  translucent vault, a huge centre-hung board, and sloped glass end walls.
- **`StadiumMap_Philadelfia`**: a continuous bowl, wing-shaped translucent canopies on masts with cables, big end
  boards, and towers at the corners.
- **`StadiumMap_Dolphinz`**: canopy roof on masts over a bowl in strong team colour.
- **`StadiumMap_NewOrleanz`**: a dome.

## What every rebuilt stadium must have
1. **Enclosure.** A continuous bowl on all four sides, with no open grassy ends and no low gaps. At least 3 tiers
   (lower bowl, club/suite band, upper deck), and the rim at least as high above the field as the cool maps (measure
   Dalas and Philadelfia). Ends get full end stands, or a tall glass/club end wall with party decks.
2. **Something overhead.** Each map uses its assigned roof type (see your task). It must read clearly from the field
   and from the upper corners.
3. **Big boards.** Either a centre-hung board, or two giant end boards (at least 250 studs wide), with the off-brand
   team word big on them (TextScaled off, TextSize 100 plus a UIScale, as on Dalas).
4. **LED ribbons** on the front of every tier, with team words and accent colour.
5. **Strong team colour in the seats.** Two-tone patterns, a stripe band, or the team word spelled in seats in one
   stand.
6. **One hero feature for the team**, built from stud parts: for example a mascot statue on top of the board, a
   lighthouse, a ship's prow, flame towers, a giant helmet, a mountain peak behind an open corner. One per map, big.
7. **Lights.** Lamp banks or a ring rig on the roof. Neon only on lamp faces.
8. **Drama beyond.** Where the bowl has an opening (a corner, a roof slot), something exciting shows through: a skyline,
   mountains, sea or a sunset glow. You may reuse the map's existing backdrop.

## Keep and replace
- **Keep in place:** `Field`, `Field Lines`, `Yard Markers`, the `MidfieldEmblem` (the Codex decal; it is inside
  `StudStadium.FieldDressing`), end-zone words, sideline benches, field-level boundary walls, the map's name and X/Z
  position.
- **Replace:** the stands, roof, boards, buildings and dressing that make the map look boring. Move each replaced
  group, whole, into `ServerStorage.<Team>_moved.OldStadium_2026-12-01` (create it). Never Destroy anything. Keep
  `FieldDressing` (with `MidfieldEmblem`) inside the new `StudStadium`.
- **You may clone structure** from the four cool maps and from your own map, then reshape, recolour and re-dress it.
  Cloning is fast and encouraged, but the result must not look like a copy of its source: change the roof type to
  your assigned one, the colours, the boards and the hero feature.
- **Part budget:** StudStadium at most about 16k parts. Use long parts rather than many small ones where nobody looks.

## Studio during the rebuild
- Your map is parked in `ServerStorage.ParkedStadiums`. Move it to Workspace to work on it (this is the one exception
  to "never move a parked map back"). Leave it in Workspace when you finish; the lead reviews it and parks it.
- Up to 9 agents work at once. Keep each `execute_luau` call under about 20 s.

## Report
Report as in the build brief, plus: the roof type and hero feature you built, and before/after captures from the same
two views (upper corner wide: camera `c + (-200, 85, 270)` looking at `c + (40, 25, -60)`; midfield player height:
camera `c + (-30, 8, 0)` looking at `c + (300, 40, 0)`).

## Survey and plan (lead, 2026-12-01)
- A survey captured all 60 maps from the two views above and scored them for a player (sheets and `captures.json` in
  `scratchpad/survey/`). The cool four scored 8–9. **43 maps scored 6 or less**: a sea of white/grey seats, low or open
  grassy ends, no roof, small dark boards. Almost every board, the cool ones included, is a blank dark box.
- **Michigan is not rebuilt** (the original game stadium, hand-tuned with the user).
- **Method: shell reskin.** Instead of building 43 from scratch, each boring map gets the bowl, roof and boards of one
  of the 10 best maps (the "shell"), cloned to its position and re-dressed:
  - seat, ribbon and accent colours mapped to the team's colours (neutrals like white trim, steel, glass stay);
  - every word swapped to the team's off-brand words;
  - the source team's hero pieces swapped for one hero feature of the new team;
  - board faces given content (team word, score line), never blank;
  - the map's own field, emblem decal, end-zone words, benches and backdrop kept; backdrop pieces that clash with the
    new bowl move to `_moved`.
  A shared helper does the cloning and recolouring: `ServerStorage.RESKIN_Library` (ModuleScript), made by the pilot.
- **Shells:** Dalas (dome and arches), Philadelfia (wing canopies on masts), Dolphinz (canopy on masts), NewOrleanz
  (dome), Atlante (petal roof and glass wall), LosAngelez (lattice canopy and ring board), Seatle (arched truss
  canopies), Arizonna (truss roof and glass ends), Indianapolus (truss roof and big window), Minnesoda (truss roof and
  glass wall).
- **Assignments (shell ← maps):**
  - Dalas ← Texaz, Georgea, Oklahomah, Denvur
  - Philadelfia ← EWashingten, Oregun, Clemsen, Baltimoor, Navi
  - Dolphinz ← Floridah, Coastel, Hawai, USK, Tulain
  - NewOrleanz ← LSV, Libertee, Chicaga, Pittsburg
  - Atlante ← AirForse, Auborn, Washingten, NewYorcJetz
  - LosAngelez ← ApState, Boize, MichigaState, SanFransisco, Cincinati
  - Seatle ← Colorada, Iowah, PenState, Cleaveland
  - Arizonna ← Armi, Alabamma, OklahomoSt, Memfis
  - Indianapolus ← Wisconsen, Nebrasca, Tenessee, NewYorcGiantz
  - Minnesoda ← GreenBey, NotreDam, OhyoSt, TexazAN
- **Pilot:** EWashingten (Philadelfia shell) and Georgea (Dalas shell) first, to prove the helper; then the rest.

## Pilot result and lessons (2026-12-01)
- **EWashingten** (Philadelfia shell, red/black, stud eagle on a pylon behind the north stand) and **Georgea** (Dalas
  shell, red/black, two-faced bulldog head on the centre board) were both approved by the lead. Saved as version 131.
- Helper: `R = require(game.ServerStorage.RESKIN_Library)` (also `_G.RESKIN`); source in
  `Kit/RESKIN library (2026-12-01).luau`. `R.reskin(spec)` runs the whole pipeline as a background job; poll it with
  `R.poll(map)`. Then `R.sweepJob(map)`, `R.auditJob(map)`, `R.checks(map, sourceWords)`.
- **Press-box side changes with the shell.** After a reskin, the midfield emblem must read upright from the NEW press
  box: its up (`-EmblemDecal.CFrame.RightVector`) points away from the press box. Georgea needed a 180° turn.
- **Face-down boards:** rays that start inside a part miss it; detect blank boards with an overlap probe.
  Centre-hung screens face the stands, not the field.
- **Clipping moves leave orphans** (hedge tops, forest canopies). Re-run the audit and move them too.
- **Shifts beyond about X ±65,000** make hundreds of new same-plane pairs; sweep until a 1-pass run reports 0.
- **One-colour teams need a contrast band** (red seats on red turf read flat until a black band was added).
- **Place the hero where the survey corner view sees it.** On Dalas-shell maps the centre board hides the far end.

## Rollout result (2026-12-01 to 12-02)
All 43 boring maps were reskinned by 9 Opus agents (4–5 maps each), each reviewed by the lead from before/after sheets
(`scratchpad/survey/after_<Map>.png`) and parked. Saved as **version 173**. Michigan was left as it is; Ap State stays
in Workspace (field clone source).

**Rollout lessons (add to the pilot lessons above):**
- **Boundary walls must match the new shell.** 29 maps kept their old, smaller invisible walls, which cut through the
  new stands (Air Forse's stopped halfway up the east upper deck); Pittsburg had none. The lead swapped in the shell's
  `StudStadium.BoundaryWalls`, shifted to the map and widened to the larger of old and new extents. The old walls are in
  `<Team>_moved.BoundaryWalls_old`. Do this as part of every reskin.
- **Chants and slogans get the Z treatment** in reskins too: ROCKY TOP → ROCKY TOPZ (Tenessee), WE ARE → WE AREZ
  (Pen State, 31 signs), J-E-T-Z, CHEESEHEADZ, ROLL TYDE.
- **Real-name scan must be whole-word**, and cover every team, not only the pilots (`R.REAL_NAMES` held only pilot
  names; a substring scan flags FLORIDA inside FLORIDAH).
- **`dressBoards` misreads boards** whose words sit on a separate transparent or CanQuery-off part (ribbons, ring
  words, `SignText`): it lays opaque screens over existing text. Agents moved those screens to `_moved`. Animated
  1920×1080 jumbotron canvases look blank in Edit; run `R.boardGui` on them directly.
- **Shell-specific outside groups** must be passed in `srcExclude`: Seatle `Ground`, `Skyline`, `EventCenter`;
  Minnesoda `Outside`, `HornPlatform`; LosAngelez `Grounds`, `Palms`.
- **Maps without `StudStadium.FieldDressing`** (Jetz, Giantz) keep their emblem and end-zone words in `TeamDressing`;
  move them into a `FieldDressing` first, or `moveOld` takes them.
- **Hero spots per shell:** Dalas = north party decks; NewOrleanz = hung from the dome hub (y 135–165); Indianapolus =
  north window party deck; Arizonna/Minnesoda = hung from the roof truss or outside the glass end; LosAngelez = east
  upper deck (roof chords cap height at ~125); Dolphinz = north roof (props' bottoms above the 0.6 roof skin) or hung
  under the inner truss; Atlante = hung under the roof or halo (only ~55 studs over the rim).
- **Saturated colours wash out** in this lighting: crimson about (116,12,30), navy (13,32,88), orange (214,90,8) not
  (194,62,4). Grey seats read white, so keep them to bands.
- **Look at other agents' heroes first**: two agents on different shells both hung a helmet; Giantz switched to a fist.
- **Captures:** the shared restore.ps1 can bring the wrong Studio forward when several are open; a copy that targets
  the Stadiums window is at `scratchpad/lax_restore.ps1`.
