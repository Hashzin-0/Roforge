---
tags: [vfx, events, admin, sky, atmosphere, beam, ui, security, reference, breakdown]
updated: 2026-11-01
sources: [AdminAbusePack-DragNDrop-V4.rbxm]
---
# Reference Breakdown - Admin Abuse Event Pack

One pack from Vanta's Downloads: **Admin Abuse Pack V4** ("Gold V4.0"). It has an admin kit (panel, commands, polls, announcements) and **42 themed "events"**. Each event is a folder with a Sky, maybe an Atmosphere, music and map-scale VFX. It was read with Lune only. It was never opened in Studio.

- Raw dump: the pack dump folder and `scripts/` (128 scripts, numbered `001`–`128`).
- Extra probes (attributes, `NumberPose` values, per-event deduplicated recipes, UI): a temporary probe folder (`hidden.luau`, `pose.luau`, `events.luau`, `recipe.luau`, `ui.luau`, `out_<Event>.txt`).
- Totals: 1,396 ParticleEmitters, 260 Beams, 87 Trails, 61 SpotLights, 14 PointLights, 31 Skies, 15 Atmospheres, 154 UIGradients, 154 UIStrokes.

This extends [[Reference Breakdown - Event VFX, Auras and Slash Packs]]. That note already covers the shared basics (LightInfluence 0, glow + dark twin, negative LightEmission, map-scale boxes, one hex per event, Grid4x4 OneShot). They are **not repeated here**. This note adds a black hole, a galaxy dome, a cosmic star field, a clock, a glitch storm, a concert stage, a weather template, and an admin panel UI.

> [!danger] Rights and security: study only, never insert this pack
> - **It contains a hidden remote-code backdoor.** Four disguised server Scripts in the Disco event models call `require()` on asset ids hidden in an attribute and in `NumberPose` objects. It is the same family as the backdoors in [[Reference Breakdown - Movement, Flight, Water, Fishing and Ability Packs]]. Roblox had already wiped one layer of it: four scripts read `-- This script's content was removed for security reasons.`
> - **It hard-codes an outside admin.** UserId `2330710602` is admin in every game that installs it.
> - **Parts are ripped.** The 10 Astral scripts say `Saved by UniversalSynSaveInstance (Join to Copy Games)` and `Decompiled with Konstant V2.1`. The Alien Invasion config points at `ReplicatedFirst.Vfx ig.VFX…`, which is a path inside another game. The disco lights carry `Made by @Retsatrophe` and `Made by Zeimi` credits that sit on top of the backdoor code.
> - Copy **recipe values only**. Never ship this pack, its meshes, its sounds or its texture ids. Make our own textures (see [[VFX Texture Creation for Roblox Effects]]).

## 1. Security audit

### Verdict
| Question | Answer |
|---|---|
| Who gets admin? | Anyone in Studio, the game's creator (only when a user owns the game), and the hard-coded UserId **2330710602** |
| Backdoor? | **Yes.** Four hidden `require(assetId)` chains in `Events.DiscoEvent` models. They stay asleep in the pack's own flow but run on the server if the models are moved into Workspace |
| Do remotes check the caller on the server? | Yes, for every admin remote. `PollVote` is open to all players on purpose |
| Can a non-admin client start an event or a command? | No. The server rejects it in `Main` before any work is done |
| Obfuscation, external `require`, HTTP, MarketplaceService? | Disguised code and external `require` in the Disco models only. No `loadstring`, `getfenv` or web calls. No MarketplaceService. HttpService only makes GUIDs |
| Ripped or decompiled scripts? | Astral (087–096), the Disco light and speaker scripts (067–086), and the Alien Invasion asset paths |

### Admin access
- `scripts/006 … Shared.Config.AdminPanelConfig` **line 8**: `AllowedAdminUserIds = { 2330710602 }`. Nobody filled this in for us. It ships with one id already in it. Treat it as the pack author or a buyer's account. That user gets kick, ban, shutdown, teleport, "give gold" and every event in any game that runs the kit. **This is a backdoor by config.**
- `scripts/059 … Utils.AdminKitAccess` **lines 17–27**:
  - line 18: `RunService:IsStudio() and AllowStudioAccess` → everyone is admin in Studio, including Team Test.
  - line 22: `userId == game.CreatorId`. For a group game, `CreatorId` is the group id, so the owner is not matched. The group needs its ids added by hand.
- The admin list lives in ReplicatedStorage, so every client can read it. That is harmless but leaks who the admins are.
- `scripts/106 … Server.AnnouncementServer` **line 13**: `if #ADMIN_IDS == 0 then return true end`. That means **everyone is admin** when the list is empty, and it ships empty. It waits for `ReplicatedStorage.AdminRemotes.SendAnnouncement`, which the pack does not include. So it yields forever and does nothing. If anyone ever adds that remote, any player can broadcast to the server.

### The hidden backdoor (Disco event models)
The packdump `FLAGS` scan missed it. It only looks for `require(` followed by a digit. These calls read the number from an object instead.

| Script (instance path under `ReplicatedStorage.Events.DiscoEvent`) | File : line | What it loads |
|---|---|---|
| `Lights.Light…Part.Mesh.PackageLink` (Script, ×4) | `067/071/075/079 : 1` | Body wiped by Roblox. Its child module carries attribute `Version = 8247248284223` |
| `…PackageLink.TextureConfiguration.PackageLink` (Script, ×4) | `069/073/077/081 : 261` | `require(script:WaitForChild("TextureConfiguration", 4):GetAttribute("Version"))` → **110559946976787** |
| `BouncingSpeakers.Speaker.qTexture.TextureConfiguration` (ModuleScript) | `084 : 244` | `require(script:WaitForChild("Texture").Pose.Value)` → `NumberPose` = **91638724979309**. The module also has `Version = 115188487528112`. Its parent Script `qTexture` (083 : 265) requires it, so the chain fires |
| `MiddleBouncingSpeakers.Model.Model.VisualCoreRepresentation` (Script) | `085 : 262` | `require(script.CoreConfiguration.Pose.Value)()` → `NumberPose` = **116942582557906**, and the returned function is called |

- **Disguise:** each script is about 13k characters of fake "Advanced Texture Management System" code (presets, caches, a light-flicker loop). The payload is one line in the middle. The scripts hide inside a `SpecialMesh` named `PackageLink` and under a `Keyframe`-style `Texture.Pose`.
- **No Studio guard.** These versions do not check `JobId` or `IsStudio`. They fire as soon as the Script runs.
- **Why it sleeps in this pack:** every runtime clone strips `BaseScript`s first. See `113 GenericEventService` lines 175–179, `107 DiscoEventService` lines 507–511, and `128 LocalEventPreviewService` line 214. Legacy server Scripts also never run inside ReplicatedStorage.
- **When it wakes:** if anyone drags `DiscoEvent`, the speakers or the lights into Workspace or ServerScriptService, or copies them into another map, the server requires attacker code. That code gets full control of every server.
- We did not check whether those asset ids still load. No web or Studio was used.

### Remotes (all in `ReplicatedStorage.AdminKit.Remotes`)
| Remote | Server handler | Check |
|---|---|---|
| `DiscoEventRequest` (every event start/stop) | `120 Main` lines 149–155 | `validateAdmin` → then `handleEventPayload` checks the table type, `eventKey` whitelist and duration range (`061 EventDurationParser` 15–600 s) |
| `NotificationRequest` | `120` 157–166 → `108 NotificationService:Broadcast` 95–125 | admin + kind whitelist + 200-char cap |
| `CommandRequest` | `120` 176–178 → `commandBridge` 168–174 | admin, checked inside the bridge → `110 CommandService:Handle` 510–552 with a command whitelist |
| `PollRequest` | `120` 180–189 → `115 PollService:Create` | admin + length and option-count limits |
| `PollVote` | `115` 19–55 | **any player.** Type and range are checked, but there is no rate limit. Each vote calls `FireAllClients`, so a spammer can flood every client |
| `AdminAbuseClockRequest` | `120` 191–203 | admin |
| `DiscoEventState`, `NotificationBroadcast`, `CommandState`, `IntegrationBridge`, `PollBroadcast`, `PollUpdate` | server → client only | no `OnServerEvent` anywhere |

- `CrossServerEventBus` (`119`) uses MessagingService topic `AdminKitGlobalEvents_<GameId>`. Only servers can publish, so running bus messages without an admin check (`120` 143–147) is fine.
- The client panel also checks `isAuthorized` (`123` line 146), but that only hides the UI. The server check is the real one.

### Other problems found
- **No text filtering anywhere.** No `TextService` call exists. Announcements, server messages, warn and kick reasons, and poll text all reach other players unfiltered. That breaks Roblox's rules even for admin text.
- **Partial name match** (`010 CommandConfig` line 8, `062 PlayerTargetResolver` lines 60–67): `kick a` kicks every player whose name contains "a". Ban works the same way.
- Kick, warn and ban reasons have no length cap (`110` 180, 206, 233). Only item ids are capped at 120.
- `GiveCoins`/`GiveItem` only fire `IntegrationEvent` (a Bindable) and `IntegrationBridge` to clients (`110` 97–127). Nothing is granted unless the game wires the server Bindable. Never grant currency from the client copy.
- `113` line 97: `config.SoundLooped ~= nil and config.SoundLooped or true` is always `true`. A false setting is ignored.
- `018 AtmosphereEventHelpers` line 77 **destroys the map's own Atmosphere** when an event starts. `restoreLighting` (lines 35–50) never puts it back. `cache.Atmospheres` is filled but never used. After one event the map has no Atmosphere.
- `012/015` events are built on the **server** and cloned into `Workspace.LiveEvents`. So every emitter replicates to all clients. The black hole alone is 28 layers up to 850 studs wide.
- The authored motion scripts never run in the live copy, because the clone strips scripts. These are the Astral bob (087), the Rap wall colour cycle (097) and the Egypt pyramid hover (098–105). The 10 Astral scripts have `RunContext = Client`, so they may still loop on each client against the hidden template in ReplicatedStorage (`wait(0.001)` forever).

## 2. Architecture (short)
- **Define:** one entry in `015 EventDefinitions.Events` sets the config module, dropdown order, display name, button gradient (`makeGradient(a, b)`), border colour (the base colour darkened 20%), action and restart text, bottom-bar icon and order. The config table (`012 _EventTemplate`) holds `TemplateName`, `RuntimeEventName`, `RuntimeFolderName = "LiveEvents"`, `DefaultDuration`/`MinDuration`/`MaxDuration` (90/15/600), `SkyName`, `SoundVolumeFloor 0.55`, `RequiresMusic`, `InputHelpText`, and optional hooks `ParseInput`, `OnStart`, `OnStep`, `OnStop`.
- **Content:** `ReplicatedStorage.Events.<Name>/` with `Music/`, `Sky/` (Sky, maybe Atmosphere), `VFX/` (invisible host parts), `Deco/`, and an optional `EventClockTime` NumberValue.
- **Trigger:** panel → `DiscoEventRequest:FireServer({eventKey, action, rawInput, isGlobal})` → `Main` checks admin → `GenericEventService:Start` (or a custom service for Disco, Lava, Tornado and Alien Invasion).
- **Start:** clone the template, strip scripts, parent it to `Workspace.LiveEvents`, enable every emitter, beam and trail, push the Sky, pick a random Sound, then `OnStart`. Atmosphere events use `018 Helpers.OnStart`: it caches the lighting, sets `ClockTime` from `EventClockTime`, swaps in the event Atmosphere, and forces VFX parts to Anchored, CanCollide off, Transparency 1.
- **Replicate:** the server instances replicate on their own. `DiscoEventState:FireAllClients({kind="Started", eventKey, duration})` drives the bottom timer. The client plays a full-screen black flash (fade in 0.35 s Quad Out, hold 0.4 s, fade out 0.8 s Quad InOut, DisplayOrder 1000) and then a camera shake `Bump` (`CameraShakeInstance.new(1, 4, 0.1, 0.5)`, position influence 0.15, rotation 1) for 1.8 s (`125` lines 20–28, 377).
- **Global:** with `isGlobal`, the start is also published over MessagingService so every server runs it.
- **Stop:** a Heartbeat checks `endsAt`. `Stop` disconnects, runs `OnStop`, stops the sound, destroys the runtime root, pops the Sky (`111 SkyManager` keeps a stack and parks the original skies in `ServerStorage.AdminKitSkyCache`) and broadcasts `Stopped`.
- **Add an event** (`003 README_HowToAddEvents`): make the folder, copy `_EventTemplate` to `<Name>Config`, add one `EventDefinitions` entry. The 7 weather events use `049 WeatherEventConfigFactory.create{TemplateName, RuntimeEventName, OnStart?}`, which sets global music and 60 s.

## 3. Visual recipes
Picked by layer count and variety. Abbreviations: **LE** LightEmission, **LI** LightInfluence (0 on every layer below unless stated), **Br** Brightness, **Z** ZOffset, **VP** `VelocityPerpendicular`, **FC** `FacingCamera`, **FCWU** `FacingCameraWorldUp`, **VPar** `VelocityParallel`. A size of `a±e` means value a with envelope e. Every layer is `LockedToPart` unless marked. Texture ids are listed **to identify the source only**. Do not use them.

### 3.1 Black Hole (28 layers + 1 beam + 1 light): the best single recipe
- **Lighting:** `ClockTime 0`. Sky `StarCount 3000`, `CelestialBodiesShown true`, **`SunAngularSize 10`** (smaller sun). No Atmosphere.
- **Hosts:** a 774-stud sphere `main` (4 layers + beam) and a 270.9-stud cube `blackhole` (22 layers on one Attachment).
- **How it works:** almost nothing moves (Speed 0–0.64). It is a stack of huge sprites at fixed ZOffsets. Most layers spin the **same way** (RotSpeed −15 to −180), so the stack reads as one swirl. One core layer spins the **other way** (+30 to +60). Dark layers use LE 0, −5, −10 and −15.

| Layer (role) | Texture | Colour | Size | Transparency | Life | Rate | Speed | LE | Br | Z | Orient | RotSpeed | Flipbook |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Outer halo | 13736805356 | `#ff7519→#4c85ff` | 619→851 ease-out | `0:1 .5:.27 1:1` | 0.75–1 | 25 | 0.04 | 1 | 1 | −13 | FC | 0 | 4x4 Loop 16 |
| Black disc | 13992197350 | `#000000` | 749→813 | `0:1 .5:0 1:1` | 0.5–1 | 16 | 0.39 | 0 | 1 | −12 | VP | 0 | 4x4 OneShot 30 |
| Ink rim | 14197758636 | `#89a3ff→#000000` | 398→728 | `0:1 .5:0 1:1` | 0.5 | 16 | 0.39 | **−5** | 1 | −11 | VP | 0 | — |
| Dark smoke out | 12930785601 | `#030c3d` | 196→394 | `0:0 1:1` | 5–10 | 20 | **193** | −5 | 1 | −10 | FC, Drag 1 | 0 | 2x2 Loop 4 |
| Lens shimmer | 14476165199 | `#b9ff6f→#7873ff` | 448±160→469±143 | `0:1 .5:0 1:1` | 0.5–1 | 20 | 0.04 | **−10** | 10 | −9.5 | FC, Box **Surface** | 0 | 4x4 OneShot 16 |
| Warm smoke out | 12930785601 | `#9e3729→#1e3455` | 95→310 | `0:1 .7:.975 .85:.87 1:1` | 5–10 | 25 | **271** | 1 | 5 | −9 | FC, Drag 1 | 0 | 2x2 Loop 4 |
| Black swirl | 17222880434 | `#000000` | 292±249→358±225 | `0:1 .1:.76 1:1` | 2–5 | 25 | 0.64 | 0 | 1 | −1 | VP | −60…−30 | — |
| Accretion swirl | 17223867020 | `#ff6b46` | 394±36→523±52 | `0:1 .7:0 1:1` | 2–5 | 25 | 0.64 | 1 | 5 | 1 | VP | −60…−30 | — |
| Hot ring | 14054642335 | `#ffa77e` | 274±83→386±95 | `0:1 .5:0 1:1` | 5–10 | 5 | 0.64 | 1 | **15** | 0.1 | VP | −30…−15 | — |
| Cyan ink spin | 15124481454 | `#79edff` | 250→341 | `0:1 .5:.475 1:1` | 2–3 | 5 | 0 | **−15** | **0** | −0.3 | FC | −120…−60 | 4x4 Loop 16 |
| Red ink spin | 15124481454 | `#943b1e` | 472→585 | `0:1 .5:0 1:1` | 2–5 | 5 | 0.39 | −10 | 10 | −0.5 | VP | −180…−90 | 4x4 OneShot 16 |
| Core flare (counter-spin) | 6250126210 | `#ffe28c→#ff1515` | 187±16→191 | `0:1 .5:.91 1:1` | 1 | 25 | 0 | 1 | 1 | 5 | FC | **+30…+60** | — |
| Top glow | 17223603454 | `#ff9560` | 207→227 | `0:1 .5:0 1:1` | 2–5 | 3 | 0.64 | 1 | 2 | 7 | FC | 0 | — |
| Infall specks (774 sphere) | 16995731379 | `#ffffff` | 0.125±0.125→0 | `0:1 .2:0 .8:0 1:1` | 5–10 | 20 | 0.82 | 1 | 10 | 0 | FC, Sphere Volume, Accel Y −0.1, Drag 1 | 0 | — |
| Infall stars (774 sphere) | 14354336687 | `#8f9eff→#ff894e` | 0.69±0.69 | same | 5–10 | 5 | 0.01 | 1 | 10 | 0 | VP, Rotation ±1000, Spread ±1000 | 0 | 4x4 OneShot 40 |

- **Beam** (on the sphere): Width0 **25 → Width1 1** (a funnel), Segments 10, Stretch, TextureLength 1, **TextureSpeed −1** (flows inward), `#9dafff`, Transparency `0:1 .3:1 .84:.54 1:1`, LE 1, Br 1, FaceCamera, Z 1.
- **Light:** PointLight `#ff9d5c`, Br 10, Range 10, no shadows.

### 3.2 Galaxy dome (14 beams + 10 particles)
- **Lighting:** `ClockTime 11`. Atmosphere Density 0.2, Offset 0.25, Color `#c7c7c7`, Decay `#6a707d`, Glare 0, Haze 0. Sky `StarCount 3000`.
- **Sky beams:** all on one Attachment of a 732-stud sphere. Seven textures, each used **twice with opposite curve signs** (CurveSize0/1 = −488.1/+488.1, then +488.1/−488.1). The two arcs cross into a dome.

| Beam layer | Width | Transparency | TextureLength | TextureSpeed | Br | Z |
|---|---|---|---|---|---|---|
| Wide haze (×2) | **1500** | 0.8 flat | 1 | 0.003 | 0.5 | −1 |
| Haze (×2) | 750 | 0.8 flat | 2 | 0.003 | 2 | −1.5 |
| Nebula A/B (×4) | 750 | 0 flat | 2 | 0.003 | 3 / 6 | −1.5 |
| Star field (×2) | 750 | 0 | 2 | 0.003 | **15** | −1.5 |
| Detail (×2) | 750 | 0 | 2 | 0.01 | 1 | −1.5 |
| Faint (×2) | 750 | 0 | 1 | 0.01 | **0.05** | −1.5 |

All beams: Segments 50, Stretch, Colour `0:#3067ff 0.504:#ab45ff 1:#3067ff`, LE 1, FaceCamera **false**. TextureSpeed 0.003 is almost frozen, so the sky drifts without looking like a scrolling texture.

- **Floor nebula** (box 255×1×399): texture 12860827734, Size 50, FCWU, life 0.5–1, Rates 25/3/24, Br 15/2/2, Transparency peak 0.92/0.41/0.84, **TimeScale 0.45**, Grid4x4 OneShot, **FlipbookFramerate 0 + StartRandom**. Each sprite holds one random frame, so one sheet gives 16 cloud shapes.
- **Rolling puffs:** Size `0:0 .1:32 .2:40 .5:49.5 1:51.7` (±10.3), Transparency `0:1 .1:.66 .3:.87 .5:.96 1:1`, Speed 41–83, Drag 1.5, TimeScale 0.25, Grid4x4 Loop 5–15 fps random, Br 4.
- **Star sparks:** `#2957ff`, Size `0:0 .1:1.86±.52 1:0`, life 2–4, Speed 10–83, RotSpeed ±180, Drag 1, **LE 0, Br 8**, TimeScale 0.5, not locked. Dust box 404×54×257: Rate 100, Size 0→0.375→0, Br 15, LE 0.

### 3.3 Cosmic star field (116 particles, 45 beams, 5 lights)
- **Lighting:** `ClockTime 0`, the default Atmosphere (as Galaxy), Sky Stars 3000, Celestial on. One hue family: `#6a00ff`, `#6600ff`, `#3a0090`, `#450c7e`, `#a09dff`.

| Layer | Texture | Colour | Size | Transparency | Life | Rate | Speed | LE | Br | Z | Notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Floor disc | 9659478878 | `#000000` | 703 | `0:1 .5:0 1:1` | 2 | 2 | 0.45 | 0 | 1 | 0.25 | VP, ShapeInOut **Inward** |
| Outer shockwave | 8020597877 | `#000000` | 328 | `0:0 .5:.5 1:1` | 1 | 2 | 0.45 | 0 | 2 | 0.5 | VP, Rotation ±180 |
| Inner shockwave | 8020597877 | `#3a0090` | 352 | `0:0 .5:.25 1:1` | 1 | 2 | 0.45 | 0 | 2 | 0.6 | sits just above the black copy |
| Main pulse | 8047533775 | `#6a00ff` | 68→268 | `0:1 .31:.95 1:1` | 1 | 25 | 0.015 | 1 | 10 | 0 | VP, RotSpeed 40, TimeScale 0.8 |
| Star (dark) | 97371691119032 | `#a09dff` | 40 | `0:1 .5:.93 1:1` | 1 | 15 | 0.03 | 0 | 7.2 | −8 | Squash 0→−1.78 |
| Star (glow) | 6909741538 | `#a09dff` | 40 | `0:1 .5:.90 1:1` | 1 | 15 | 0.03 | 1 | 7.2 | 1 | Squash −0.59→0.19 |
| Shadow twin | 15783804541 | `#6600ff` | 0.39→13.5 | `0:1 .5:0 1:1` | 1 | 15 | 0 | −5 / 1 | 1.6 | −6 / −7 | 4x4 Loop 15, TimeScale 0.5 |
| Twinkle + twinkledark (×4 stars) | 14590086212 | `#3e0981` / `#000000` | 1.79±1.79→1.34±1.34 | `0:1 .2:0 1:1` | 0.5–2 | 10 | 23.8 | 0.5 / 0 | 1 / 0 | −2 / −1 | FCWU, Drag 3, **Squash 3→0** (starts as a streak, ends round) |
| Ray | 14054628491 | `#450c7e` | 18.6→23.8 | `0:1 .2:.54 1:1` | 0.1–1 | 10 | 0.02 | 0.5 | 1 | −2.7 | RotSpeed ±15 |
| Dust | 12713358298 | `#450b7d` | 1.19→0 | 0 | 1–2 | 30 | 23.8 | 0 | 1 | −2 | VPar, Drag 2, Accel Y −4.8, Squash `0:3 .5:.375 1:0` |
| Floor fire (box 94.5×1×166) | 15037246404 | `#6a00ff` | `0:0 .5:3.6±3.6 1:0` | `0:1 .5:.96 1:1` | 0.5–1.25 | **200** | **141** | 1 | 10 | 1 | VPar, Spread (2,360), Drag 5, Accel Y 26.6, Squash −3→1.8, 4x4 OneShot 30, EmitCount 15 |

- **Beams** (`Beam7` ×4 pairs): a glow beam `#6a00ff` with Width 30→10, TextureLength 7, TextureSpeed 2, LE 1, Br 2.8, Z 1, and a **black twin** with Width 30→6, TextureLength 1, **LI 1**, LE 0, Br 1, Z 0. Both use Transparency `0:1 .5:0 1:1`, Segments 10, FaceCamera.
- **Lights:** PointLight `#6a00ff`, **Br 40, Range 60, Shadows on**. A very bright light gives the floor a purple wash.

### 3.4 Time event: clock (12 copies; 456 particles, 63 trails)
- **Lighting:** Sky Stars 3000. There is no `EventClockTime` and no Atmosphere. One colour, `#0051ff`, plus black copies.
- **Clock face:** about 14 stacked flat sprites per clock on a 1×1×0.5 part, `EmissionDirection Front`, VP, Speed 0.001, Size 54 (ring), 72 (outer ring), 81–94.5 (back plates). Glow layers use LE 1, Br 1, Z 0.1. Each has a **black twin** with the same texture, LE 0, Br 0–1, Z 0. Transparency is `0:1 .5:0 1:1`, life 1–2, Rate 1–7, RotSpeed 20–180 or ±20/±60/±120.
- **Clock hands (the trick):** Lifetime 3, Rate 1, Rotation 0, **RotSpeed −360 with TimeScale 0.078 (minute hand) or 0.146 (hour hand)**. The real spin is 28°/s and 53°/s, so the hand turns slowly across its whole life. Transparency `0:1 .1:.2 .5:0 .9:.2 1:1`. The minute hand has Squash 0.1.
- **Orbiting sparks** (63 Attachments): one Trail each (Life 1, MinLength 0.1, Stretch, **WidthScale 1→0**, LE 1, Br 3, FaceCamera). Each has a star burst (texture 8037777212, Size `0:0 .2:1±.5 1:0`, Speed 8, **Drag 19**, life 0.5, **LE −10, Br 5**, not locked), a blue glint (Size 4→6, life 0.2, Rate 20, LE 1, Br 2) and a black glint (Size 6→8, LE 0, Z 0).

### 3.5 Astral (75 particles, 42 flipbooks)
- **Lighting:** `ClockTime 0`. Atmosphere Density 0.2, Offset 0.25, `#c7c7c7`/`#6a707d`, Haze 0. Sky Stars 3000, Celestial on. **One tint for everything: `#5b4bab`.**
- **Floating cards** (10 MeshParts, 15×43×0.5). Each has a fog pair and a 5-ring halo:
  - Fog glow: texture 11447021694, Size 15, Transparency `0:1 .5:.43 1:1`, life 3–4, Rate 10, Speed 1, Spread 20, Rotation ±1000, RotSpeed ±10, **LE 1, Br 5, Z 1.3**, Grid8x8 OneShot 40 fps.
  - Fog ink: the same texture and curve with **LE −3, Br 3, Z 1**.
  - Rings: VP, Speed 0.005, life 1, Rate 5, Transparency `0:1 .22:0 1:1`. Sizes 1→10, 1→9, 1→7, 1→5, all ±1 and eased (fast, then slow). Glow layers use LE 1, Br 15. Ink layers use LE −3, Br 2–3. Z steps 0, 0.1, 0.2, 0.3. One ring has Squash 2, which gives an oval.
- **Floor** (box 170×0.001×93): the fog pair at Rate 25 with Accel Y 2.2. Star specks: Size 0.42, Speed 1.4–2.8, LE 2, Br 2. **Speed lines:** texture 12363832808, Size 1.4, life 0.25, Rate 60, Speed 70, VPar, Rotation 90, Squash 2, **Br 55**, Z 5, Disc shape.
- **Air twinkles** (box 170×71.5×93, Disc): Size `0:0 .5:2.75 1:0`, life 0.5, Rate 50, LE 2, Br 15, Accel Y 0.8, **Squash `0:1.8±1 → 1:−1.84±1`**. The sprite flips from tall to wide while it fades, which gives a twinkle.

### 3.6 Glitch (33 particles + a 10× R6 rig)
- **Lighting:** `ClockTime 4` (pre-dawn). Sky Stars 3000, Celestial on. Tints `#aeaad8` and `#7d70c4`.
- **Screen tears** (box 247×113.5×473, 12 emitters): Size 4, **life 0.01–0.05, Rate 500, Speed 50–100**, VPar, EmissionDirection Left and Right in pairs, Rotation ±90 or 180, LE 1, Br 5, Z 1.5. Six different bar textures.
- **Strobe Transparency** (shared by every tear and flicker layer): `0:1 .02:0 .145:1 .206:0 .284:1 .343:0 .421:1 .499:0 .511:.99 .583:.67 .775:1 .833:0 .956:1 .973:0 1:1`.
- **Flicker cards:** texture 16129837741, Size 15, life 0.01–0.05, Rate 50, FC, Z 3, on five 1-stud parts.
- **Glitch giant:** a scaled R6 rig (Head 20×10×10, limbs 20×40×20). Each limb has a pair of layers. The texture is 8733226116, **Grid8x8 Random at 100 fps with StartRandom**. Size wobble `0:5 .03:12.5 .2:6.25 .335:12.5 .49:3.75 .69:6.25 .845:0 .956:7.5 1:5`, life 1, Rate 50, Speed 0, VPar Front, Accel Y 10–20. One layer is **LE −1e17, Br 0** (a pure black cut-out). The other is LE 0, Br 5. Use −1 to −10 instead of −1e17. The giant value adds nothing.

### 3.7 Rap stage (244 particles, 126 beams, 24 trails, 57 spotlights)
- **Lighting:** `ClockTime 12`. Sky **Stars 0**. Atmosphere **Density 0.4, Offset 1, Color `#000000`, Decay `#000000`**, Glare 0, Haze 0. This black void fog hides the map, so only the lit stage shows.
- **Moving spotlights** (28 heads on `Rotate` rigs):

| Part | Values |
|---|---|
| Light | SpotLight ×2 per head, `#ffffff`, Br 2.5, **Range 60, Angle 90**, Face Left, Shadows off |
| Core beam | Width0 1.5 → Width1 12.5, Transparency `0:.84 .5:.84 1:1`, TextureLength 2, TextureSpeed 0.5, LE 1, Br 10, FaceCamera, Segments 10 |
| Wide beam | Width0 3 → Width1 25, Transparency `0:.5 1:1`, TextureLength 0.1, TextureSpeed 1, Br 10 |
| Lens glow | Size 12.4, `#c0c0c0`, Transparency peak 0.76, life 1.2–1.8, Rate 7, LE 0, Br 5, VP, attributes `EmitCount 1, EmitDelay 0.05` |

- **Speaker thumps** (26 speakers, 2 layers): Size `0:0 .1:2.1 .3:4.0 .5:5.0 1:6` (or the same shape to 9), Transparency 0→1, life 0.25, Rate 7, **TimeScale 0.4**, LE 1, Br 1, Z 2/3.
- **Seven-stop rainbow** used on the disco ball, the egg light and the dots: `0:#aa55ff .156:#ff55ff .302:#636bff .505:#ff7d7d .674:#ffe14a .817:#ff5b03 1:#aaff7f`.
- **Disco ball flick** (51.5 sphere): Size 58.75→80.8 ease-out, Transparency `0:1 .22:.72 .31:.96 .51:.79 1:1`, life 0.35–0.42, Rate 5, **TimeScale 0.22**, Drag 4, Br 3.
- **Orbit comets** (12 attachments, one hue each, for example `#ff0000` and `#ff5500`):

| Layer | Values |
|---|---|
| fire1 / fire2 | Size 0→1.5 (or 1.94) with an equal envelope, Transparency `0:0 .42:0 .62:.88 1:1`, life 1–1.9, Rate 50, Speed 0–15/19, Spread 360, Drag 5, RotSpeed ±50, LE 0.5, Br 5, Grid4x4 OneShot, EmissionDirection Back, not locked |
| embers | Size 0→1, life 0.5–0.6, Rate 100, LE 1, **Br 10**, Grid8x8 OneShot |
| specs | life 0.4–0.5, Rate 100, Speed 10, **Drag 10, LE 0, Br 30**, Z −1, 8x8 StartRandom |
| flare | Size 0→14±4, life 2, Rate 3, Transparency `0:0 .1:.45 .3:.71 .5:.85 1:1`, Squash ±0.5 envelope |
| Trail1 (glow) | Life 1.25, **Static, TextureLength 20**, WidthScale `0:1 .7:.625 1:.19`, Transparency `0:0 .44:0 1:1`, LE 1, **Br 25** |
| Trail2 (dark twin) | WidthScale `0:.55 .18:1 1:0`, Transparency `0:.54 1:1`, **LE 0, Br 2** |

- **Egg spotlight cone:** Beam Width0 40 → Width1 0, rainbow colour, Transparency `0:1 .5:.84 1:1`, Segments 25, TextureLength 0.1, **TextureSpeed −0.03**, LE 1, Br 5, Z 2.1. Ambient sparkle under it: Rate 25, Speed 5–32, Spread 75, EmissionDirection Bottom, Br 25, TimeScale 0.7, 4x4 Loop 32 fps.

### 3.8 Weather template (the 7 weather events)
All 7 weather events share one rig. It is a 700×0.15×700 `ceiling`, a `ground` of the same size and a 700×12.8×700 `smoke` slab, recoloured. `ClockTime 3`, global music, 60 s. Almost every layer is a **glow (LE 1) and matte (LE 0) pair** with the same values.

| Layer | Values |
|---|---|
| Ceiling beams (2 pairs) | Width 130, **CurveSize ±459.9 (opposite per pair)**, Segments 100, TextureLength 1.875, **TextureSpeed ±0.512 (opposite)**, Transparency `0:1 .024:.49 .98:.49 1:1`, LE 1, Br 2.56 (glow) / 10 (filled fog), FaceCamera false |
| Sideways streaks | Rate 256 (ceiling) / 320 (ground), life 0.75–0.95, Speed 67.5–135, Spread 20, VPar, Rotation 90, Size `0:5±3.4 .44:17.7±2.3 .86:12.2±4.6 1:0`, Transparency `0:1 .3:.84 .69:.83 1:1`, **Squash `0:−2.24 .35:−.04 .59:1.12 1:0`**, Accel Y 5, Br 10, EmissionDirection Bottom |
| Haze sheets (×7) | Size 40, life 5, Rate 33, Speed 33, Spread 40, Drag 0.5, Accel Y −10, Transparency `0:1 .05:.99 .89:.975 1:1` (only 1–2.5% visible), Grid2x2 OneShot, Br 10 |
| Flakes / specks | Rate 139.3, life 2.04–2.59, Speed 36–73, Spread 40, Size `0:1.66±1.63 .88:1.54±1.54 1:0`, Transparency `0:1 .04:.725 1:.49`, RotSpeed ±90, Grid4x4 OneShot |
| Ground splash | Rate **605**, Size 20±18.5, life 0.5–1, VP, Transparency `0:1 .23:.72 .8:.76 1:1`, Br 7 |
| Ground drift | Rate 320/256, life 2.5/1, Speed 20–40, Drag 0/4.75, Size 0.46→0.43→0 |

| Weather | Main tint(s) |
|---|---|
| Frost | `#9cdcff` |
| Aura | `#802bff` (+ white) |
| Candy | `#ff5ad3`, `#ff7ea7` |
| Disco | `#4639ff`, `#4e51ff`, `#ff3434` |
| Hacker | `#36ff33` (no ground layer) |
| Lava | `#ff3f19`, `#ff3815`, plus black copies |
| Toxic | `#73ff40`, plus an extra 700×43.6×700 `warning` slab |

### 3.9 Sky and atmosphere per event (all that set one)
| Event | ClockTime | Atmosphere Density / Offset / Color / Decay / Glare / Haze | Sky notes |
|---|---|---|---|
| Bloodmoon | 11 | 0.35 / 0.25 / `#820e29` / `#6a707d` / 0 / 1 | **0 particles.** Sky + fog only = the cheapest event |
| Radioactive | — | 0.35 / 0 / `#00ff00` / `#00aa00` / 0.68 / 3 | 6 PE + 4 beams |
| Thunder | 11 | 0.38 / 1 / `#8d8d8d` / `#354e5c` / 0.99 / 3.26 | Stars 0 |
| Candy | 0 | 0.3 / 0.25 / `#7bb6ff` / `#7bb6ff` / 0 / 10 | — |
| Void | 0 | **0** / 0 / `#472268` / `#5c3c0e` / 0 / 1.43 | Density 0, so only the colour cast |
| Rap | 12 | 0.4 / 1 / `#000000` / `#000000` / 0 / 0 | Stars 0 |
| Egypt | — | 0.25 / 0.25 / `#af883e` / `#ff0000` / 0 / 10 | — |
| Eclipse | 0 | 0.279 / 0 / `#7f7f7f` / `#000000` / 0 / 4.42 | Stars 0 |
| Strawberry | 11 | 0.25 / 0.25 / `#c77b7b` / `#ff5858` / 1 / 2.1 | SunAngularSize 11 |
| Snow | 11 | 0.2 / 0.25 / `#c7c7c7` / `#6a707d` / 0 / 10 | Stars 0 |
| Astral, Molten, Galaxy, Hacker, Cosmic | 0 / 0 / 11 / 11 / 0 | 0.2 / 0.25 / `#c7c7c7` / `#6a707d` / 0 / 0 (default) | — |

Other skies: Zen has SunAngularSize 15, Raining Tacos has StarCount 1334, and Glitch has ClockTime 4. The helpers never touch Brightness, Ambient or fog. Mood comes from the Sky, the ClockTime and the Atmosphere only.

## 4. Admin panel UI recipe
`StarterGui.AdminPanel`, ZIndexBehavior Sibling. **Font: GothamSSm** (Heavy for buttons and section titles, ExtraBold for headers, Bold for inputs). Every label uses TextScaled. Corners are **square**. The only `UICorner` (default 0,8) sits on transparent TextButtons, so it does nothing visible.

| Element | Values |
|---|---|
| Main window | Size {0.55, 0.72} scale, centred, `#000021` at Transparency 0.35, UIStroke 4 `#000000` Round |
| Section panels | `#000000` at T 0.5, UIStroke 2 black; titles Heavy white, UIStroke 2 black |
| Text inputs | `#000000` at T 0.5, Bold white, **UIStroke 2.5 black, Border mode** |
| Header bar | outer `#00256a` frame + inner white frame with UIGradient `#00eeff→#0077ff` @ 90°, UIStroke 4 `#aaffff` T 0.5 Border, outer UIStroke 3.5 black Miter; title ExtraBold, UIStroke 3.5 black; tiled "STUDS" image at T 0.75 |
| Close button | square (AspectRatio 1), gradient `#ff0000→#ff5e00` @ −90°, border frame `#de0000` |

**Button build (used everywhere):** an outer frame is the border colour (base colour darkened 20% by `makeBorderColor`). Inside it sits a 1×0.88 white `BtnFrame` with a UIGradient at Rotation 90. On top is a UIStroke 3 `#ffffff` at T 0.5 (Border, Miter) for an inner bevel. A tiled **Studs** image at T 0.5 adds texture. A `CanvasGroup "Effects"` holds three tall white slanted frames as static shine stripes (gradient Transparency `0:1 .247:1 1:.394` @ −90°). The outer stroke is 2.5 black Miter. The label is GothamSSm Heavy white with UIStroke 0.075 black T 0.25.

| Button | Gradient (top→bottom) | Border frame |
|---|---|---|
| Send / Open / More | `#ffff00→#15ff00` | `#55aa00` |
| Global | `#00eeff→#0077ff` | `#0066aa` |
| Stop | `#ff08cc→#ff0004` | white |
| Kick | `#ff3232→#8c0000` | `#de0000` |
| Ban | `#c80000→#500000` | `#a00000` |
| Warn | `#ffbe00→#8c5000` | `#c88c00` |
| Mute | `#828282→#323232` | `#505050` |
| Use Template | `#ea00ff→#6a00ff` | `#280078` |
| Event rows | per event, for example Disco `#00bbff→#9900ff`, Lava `#ff08cc→#ff0010`, Tsunami `#00e5ff→#0055ff`, Tornado `#a0ff86→#49aeff` | base darkened 20% |

- **Motion** (`123 AdminPanelController`): hover tweens a UIScale to 1.03 (0.12 s Quad Out). Press goes to 0.96 (0.06 s), release to 1.03 (0.08 s Back Out). Open sets the scale to 0.96, then tweens to 1 over 0.16 s Back Out while the window slides in (0.16 s Quad Out). Close goes back to 0.96 in 0.12 s Quad In. A dropdown arrow rotates 0→90 in 0.16 s. Pages fade over 0.18 s.
- **Announcement toast** (NotificationsGui): a full-width strip, white at T 0.5 under a black UIGradient whose Transparency is `0:1 .5:0 1:1` (dark in the middle, fading at both ends). Thin top and bottom border lines use `0:1 .4:0 .6:0 1:1`. The sender name is `#00ffff` ExtraBold, the text is white ExtraBold with UIStroke 2 black T 0.5, and there is a round headshot.
- **Poll bars:** a `#191919` track with UIStroke 2.5 black. Bars are red `#f03c3c→#aa1414`, blue `#3282fa→#0f3caa` and green, each with a gradient at 90°.
- **Bottom event bar:** a horizontal list 12% of the screen tall at Y 0.94. Each slot is a square (AspectRatio 1) icon with a `0:00` Heavy timer below it, TextStroke 0.

## 5. What this pack adds (new lessons)
1. **Scan for indirect `require`.** Flag any `require(` whose argument is an attribute, a `.Value`, a variable or a call. Also dump every `NumberPose` and every attribute with a 10+ digit number. Our packdump regex `require%s*%(%s*%d` missed all four chains here.
2. **Stripping `BaseScript`s from clones is a good safety habit.** This pack does it, and it is what keeps the backdoor asleep. It also kills the authored bob and colour scripts, so motion has to live in the controller.
3. **Huge, nearly still sprites plus one spin direction make a vortex.** The black hole uses 15+ layers at 190–850 studs, Speed ≤ 0.64 and RotSpeed −15 to −180 all the same sign. One counter-spinning core adds depth. ZOffsets from −13 to +7 set the order.
4. **Twin crossed beams make a sky dome.** Use Width 750–1500, CurveSize ±488 with opposite signs, Segments 50 and TextureSpeed 0.003. The same texture runs at Br 0.05 to 15 for depth.
5. **Slow a spinning sprite with TimeScale, not RotSpeed.** The clock hands run RotSpeed −360 at TimeScale 0.078 and 0.146. The Rap layers use TimeScale 0.22–0.7 on pulses and flicks.
6. **FlipbookFramerate 0 + StartRandom = a random still frame.** One 4x4 sheet becomes 16 different cloud or debris shapes.
7. **Squash that changes sign over life reads as a twinkle or snap.** Examples: Astral +1.8→−1.84, Cosmic twinkle 3→0, weather streaks −2.24→+1.12→0.
8. **Strobe curves fake a broken screen.** Use a 15-key Transparency strobe, life 0.01–0.05 s and Rate 500 on wide flat bars.
9. **Event identity can be lighting only.** Bloodmoon has 0 emitters: a Sky, ClockTime 11 and a red Atmosphere. A black Atmosphere (Density 0.4, Offset 1) hides the map for stage events.
10. **Restore what you replace.** This pack destroys the map's Atmosphere and never brings it back. Our event system must park the original (like `SkyManager` does with skies) and re-parent it on stop.

## How to use this in our games
These are options with tradeoffs for Vanta. No choice is made here.

- **Event framework options**
  - *A. Config table + one generic service* (this pack's shape: `EventDefinitions` entry + folder + hooks). It is fast to add events, and one entry drives the UI, timer and registry. But one server service runs everything, and the VFX replicate from the server.
  - *B. The server sends only `{eventKey, startTime, duration}` and each client clones and plays the VFX locally.* This keeps replication low and lets a client skip heavy layers on low-end devices. It needs a late-join catch-up path and a client cleanup path.
  - *C. A hybrid:* the server sets the Sky, Atmosphere and ClockTime, which every player must agree on, and the client handles particles. This is the most work but the cleanest split.
- **Black hole / vortex** (recipe 3.1): it fits a boss arena, a portal or a "void" event. Tradeoff: 28 layers at 200–850 studs means heavy overdraw up close. A cut version would keep about 8 layers (halo, black disc, ink rim, two swirls, hot ring, core flare, beam). Check it against [[VFX Performance Budgets and Cleanup]].
- **Galaxy dome** (3.2): it is cheap on particles (it is mostly beams) and gives a full-sky change. Tradeoff: it needs 7 seamless space textures of our own, and 1500-stud beams can clip strangely near the camera.
- **Weather template** (3.8): it gives seven moods by recolouring one 700-stud rig. Tradeoff: the play area must fit inside 700 studs, or the rig must follow the camera.
- **Clock and glitch tricks** (3.4, 3.6) are small and reusable for UI-world effects such as timers, "time stop" and corrupted zones.
- **Admin panel look** (section 4): the gradient + white bevel + studs tile button style matches the a pro dev simulator style. Read a pro dev UI Breakdown - How the Simulator UI Is Built first and compare. A real admin tool must also add `TextService` filtering, exact-name targeting (no partial match), a server rate limit, and a group-rank check for group games.
- **Never:** insert the pack, copy its Disco models, keep UserId 2330710602, or use its texture, mesh or sound ids. Rebuild the textures following [[VFX Texture Creation for Roblox Effects]] and [[Particle Flipbooks and Sheet Animation]].

**Back:** [[VFX Index]]
