---
name: dimensions-pack-a-punch-model
description: "The Pack-a-Punch machine is the Black Ops lore machine in studded blocks (PackAPunchModel.luau), with pixel-art sign art; the user rejected generic/emoji/\"AI slop\" versions and wanted lore accuracy"
metadata:
  node_type: memory
  type: project
  originSessionId: 97596c4a-1874-4245-ba72-a806fc989b6f
  modified: 2026-10-09T01:09:03.446Z
---

Dimensions' Pack-a-Punch machine (rebuilt 2026-10-01) is `ServerScriptService/Combat/PackAPunchModel.luau`. PackAPunchService builds it at runtime and adds the PunchPrompt to its "Mouth" part, its price and its tag.

**Look:** matches the user's photo of a Black Ops PaP replica. It went through two rejected versions: a box ("pizza oven") and a rounded bath tub ("looks like a bath tub").
- Body: a long steel-blue HEXAGON (flat top and bottom, sides angled out to a point just below the middle), built with `frame()` blocks laid along an eased polygon outline, with a worn lighter lip.
- Opening across the upper half: three cream drum rollers with black gear cogs between them (inside the Roller models, so they spin) and a black comb under each.
- A ribbed lower panel with the fist badge at the lower right.
- Four short splayed silver legs on round disc feet; the plaque on a pedestal on top, a small tab top-right, and the sign on a teal post above.
- 153 parts and about 288 textures, with the stud tile on visible faces only (`studFaces`).
- **Lesson:** when the user sends a reference photo, match its SILHOUETTE first. Don't reinterpret the shape.

**Sign art:** studded pixel art by a subagent (`mcpack/lib/pap_art.js`), uploaded as sign 81018790743294, plaque 115540261977796 and badge 119227797431177. It is ransom-note cut-out letters, "PACK A PUNCH" on pastel paper tiles over a yellow splash, matching the user's close-up of the real sign. Emojis and fonts were rejected ("trash ass emojis", "text is so ass, make it look more like COD").

**Client:** `UI/CombatExtrasHUD` spins Roller1-3 (Models with a RestOffset attribute measured from the machine pivot): slowly at rest, fast for UpgradeTime after a "Punched" event.

**Gotcha:** `Model.WorldPivot = ...` set right after assigning PrimaryPart did not stick. Set `PrimaryPart.PivotOffset` instead, or the model sinks.

**Why:** the user wants lore-accurate recreations ("accurate lore pack a punch model"), translated into the game's studded cube style rather than invented sci-fi. Using subagents and skills is expected for visual work. Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_cube_mob_pipeline|dimensions-cube-mob-pipeline]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/feedback_codex_coordinator|feedback-codex-coordinator]].
- **The stem and pedestal flare in a curve** (the user asked for a "slanted curve", not a straight pole). `flare()` stacks core bands with a WedgePart on each side, which fills the triangle out to a t² curve. WedgePart orientation: the right angle sits on the local -Y/+Z edge, so use `CFrame.fromMatrix(pos, Y:Cross(Z), Y, Z)` with Y = (0, -up, 0) and Z = (-side, 0, 0).
- **Avoid rotated thick blocks for fills.** Their perpendicular thickness pokes out as "horns". Keep the plaque, stem and sign in one plane (SPINE_Z) at the same depth as the sign.
- **Upgrade animation (2026-10-02):** `StarterPlayerScripts/UI/PackAPunchFX.luau` owns all the machine's client motion.
  - At rest: the rollers spin and the light breathes. These were moved out of CombatExtrasHUD, which now only sets the prompt text and shows the toast after UpgradeTime.
  - On a "Punched" event: a client-side copy of `ReplicatedStorage.Weapons.Assets[weapon]` is carried along the machine's PunchIntake → PunchRollers → PunchInside → PunchHover attributes. It fades out inside and comes back out glowing purple, then flies home and shrinks. Meanwhile the rollers run fast, the light flickers teal/purple, sparks fire, and COD's upgrade jingle plays (rbxassetid://112123253956441).
  - `PackAPunchConfig.UpgradeTime` is 4.2 s, and the server applies the upgrade at the end of it.
  - The weapon assets contain half-transparent "Handle"/"Handle_2" grip-marker Parts; hide them in any display copy.
  - For a free test in Studio, set `ServerScriptService.DevFreePunch = true`.
- **Random skins (2026-10-02):** `ReplicatedStorage/Combat/PackAPunchSkins.luau` defines 9 weighted skins as Color + Material over the weapon meshes:
  - Gold (Foil), Lava (CrackedLava), Frost (Ice), Ruby (Glass), Toxic (Glass), Cobalt (Foil), Diamond (Glass), Dark Matter (CrackedLava, purple), Rainbow (animated).
  - Each part's lightness is kept.
  - Skipped: Neon parts, non-mesh Handle/Handle_2, and `Reload_*` props.
  - PackAPunchService picks the skin, stores it, publishes the `PunchSkins` attribute ("|AK47=3|"), and sends it as the 5th "Punched" argument.
  - CombatExtrasHUD paints the tool and the view model. PackAPunchFX paints the eject copy.
  - **The user LIKES the purple Highlight outline** ("i like how you did the purple outline"). Keep it, with only a faint fill (0.9) so the skin shows.
  - Rejected after rendering: ForceField (nearly invisible on meshes) and plain dark Basalt (reads as black).
  - The MCP Server thread can't loadstring or require game modules. Test module logic in Edit only.
- **Compact top (2026-10-02):** the user said the stem and pedestal were "too long, expanded vertically". Matching their close-up of the real sign, the top is now SIGN_Y=TOP+3.0 and PLAQUE_Y=TOP+0.72, with a 2-step pedestal and a short 3-step neck flaring 0.55→1.2. The sign sits right above the badge oval. Don't stretch it back out.

**2026-10-06 mix-up, then restored:**
- The user sent a screenshot of TWO machines (the real code-built one plus the `__PaPPreviewNew` preview) with "remove the machine its useless rn".
- I disabled BOTH: PackAPunchConfig.Enabled=false, and the preview moved to `ServerStorage.__Archived`.
- The user was angry: only the extra copy was meant.
- Enabled is back to true. The preview stays archived.
- `Workspace.__CoinGallery` (the coin style preview) is still in the workspace.
- Lesson: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/feedback_ambiguous_removal|feedback-ambiguous-removal]].

**Edit-mode copies (2026-10-06):**
- The user wants code-built world assets visible in Edit mode.
- `Workspace.PackAPunch` and `Workspace.Leaderboards.Leaderboard_<Key>` are now real models saved in the place.
- PackAPunchService and LeaderboardService ADOPT those copies where they stand, so no duplicates appear in play.
- If PackAPunchModel.luau changes, rebuild the Edit copies (loadstring the module, Build(), PivotTo the old pivot).

**Plot lobby (2026-10-07):**
- `Workspace.Map.Lobby` has 8 plots: unnamed 200×200 "Model"s in 2 columns × 4 rows.
- Each plot model now holds a `PackAPunch`, tagged PackAPunchMachine, on its aisle-side +Z corner, facing the plot centre.
- Each also holds a `PlotSpawn`, a SpawnLocation tagged PlotSpawn with attribute Plot = 1..8.
- PackAPunchService now runs EVERY tagged machine, plus the old Workspace.PackAPunch by name.
- `ServerScriptService/Spawn/PlotSpawns.legacy.luau` gives each player a random free plot and sets RespawnLocation to it.
- The old Workspace.SpawnLocation is Enabled=false.
- 2026-10-08: the user then rearranged the plots by DUPLICATING them, so they now sit directly under Workspace as "Model" and copies carry duplicate Plot attributes (2 and 7). So:
  - PlotSpawns renumbers plots at server start (sort by Z, then X).
  - It builds a runtime ring of 8 hidden MobSpawn markers (radius = half the plot's size minus 22, at 22.5° + k·45°) in each plot model's `MobSpawns` folder.
  - SpawnPointRegistry.GetPoints prefers MobSpawn points whose Plot matches a LIVING player's Plot attribute, interleaved plot by plot. It falls back to the LoadedMap ring when no plot is occupied.
