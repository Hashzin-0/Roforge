---
name: dimensions-weather-lx
description: "2026-11-09 the user's purchased LX Weather System integrated without its sky/clock (DayNight keeps Lighting); per-world weather via LX zones; Warden aurora; Nether sky = pick C (starry sky + blood moon in the sun slot); security review + import route"
metadata:
  node_type: memory
  type: project
  originSessionId: f0813ac6-9976-4110-9255-2ce221f5ceb6
  modified: 2026-11-09T22:21:35.373Z
---

**What:** the user bought LX Weather System v1.0 (Downloads/LX-Weather-System-v1.0; licence allows use in paid games; no resale/redistribution). They asked to avoid its meteor shower and day/night cycle.

**Import route (MCP can't LoadLocalAsset):**
- Copy the rbxm into the kit's writable Studio content folder (`C:/Program Files/Roblox/Versions/<ver>/content/textures/claudefx/lximport/`).
- Run `game:GetObjects("rbxasset://textures/claudefx/lximport/LX_Weather.rbxm")` in Edit, disable every script, and parent to ServerStorage.
- Sources were posted to a localhost receiver (scratchpad lx/tools/receive.js) for grep review.

**Security review result:**
- No require(id), loadstring, Http, Marketplace, Teleport, DataStore or obfuscation.
- Press remote and chat commands are owner-only (`isAdmin`: Studio, CreatorId, group rank 255, Config.Admins) and rate-limited. Lightning damage is 0.

**Install (Studio + Script Sync mirrored to disk):**
- `RS.LX_Weather`, `SSS.LX_WeatherService` + `LX_WeatherServer`.
- Patches: service has no takeSky/backup, no Heartbeat ClockTime write, no latitude, COMMANDS = weather + strike only.
- Config: Buttons Off, Fog off, all 6 events Enabled=false, SunRays/WetParts false.
- Weathers gains zone-only Ashfall/Dusty/Void.
- Archive: `ServerStorage.__LXArchive` (village Props + LX's own LX_WeatherClient).

**Dimensions code:**
- **`ReplicatedStorage/Visuals/WeatherConfig`:** ForKind Desert=Dusty, Nether=Ashfall, Rift=Void, Site19=Rain; Events per zone weather (Ashfall: EmberStorm 0.8 + BloodMoon motes; Void: Aurora); Boss = Warden aurora (range 450, fade 5/8 s); Mood and Flash camera CCs.
- **`SSS/Visuals/WeatherZones.server`:** mirrors `RS.Visuals.DimensionZones` (Kind/CFrame/Size) into `workspace.LX_WeatherZones` (a Persistent Model) zone parts, so the LX server's strike picker respects them.
- **`StarterPlayerScripts/FPS/Weather`** (started from FPS/Init in task.spawn) is LX's client loop minus SkyFx/Clouds/Wetness/Lamps/Props/Breeze/Buttons:
  - a SkyFx stand-in (`flash`, no-op `warm`);
  - `s.clock` from Lighting.ClockTime;
  - each event goes only to its module (Aurora / Embers=EmberStorm / Events=BloodMoon);
  - in other worlds, birds get a rainy state and the rainbow is zeroed;
  - camera ColorCorrections WeatherMood and WeatherFlash.
- **Cost:** ScriptMs about 0.3-0.4.
- **Studio switch:** Workspace attr `DevWeatherEvents`.

**Nether sky: the user picked C (2026-11-09), and it's in** LookConfig THE_NETHER Sky: the Starry Night Sky HD faces (2673538589 Bk / 2673539004 Dn / 2673539964 Ft / 2673539358 Lf / 2673539638 Rt / 2673538178 Up) plus the blood moon 120496901915701 as SunTextureId (SunAngularSize 26, CelestialBodiesShown). The sun-slot trick keeps the Nether bright. Rejected: A (red skybox + the moon) and B (833851462 on all faces, for its seam).

**Traps:**
- DataService session lock: was 150 s after a playtest stopped. FIXED 2026-11-09: in Studio, attemptClaim may take over a claim whose Owner starts "studio-" (`leftByStudio` in DataService), never a live server's JobId claim; saves stay strict.
- Clicking the loading screen's Play before the save loads does nothing.

Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_nether_skins_props|dimensions-nether-skins-props]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_map_kit|dimensions-map-kit]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_boss_cutscene|dimensions-boss-cutscene]].
