---
tags: [roblox, audio, fps, port-map, weapons, footsteps]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/audio/objects
  - https://create.roblox.com/docs/reference/engine/classes/AudioPlayer
  - https://create.roblox.com/docs/reference/engine/classes/AudioEmitter
  - https://create.roblox.com/docs/reference/engine/classes/AudioListener
  - https://create.roblox.com/docs/reference/engine/classes/SoundService
  - https://create.roblox.com/docs/release-notes/release-notes-727
  - https://create.roblox.com/docs/audio/effects
  - https://create.roblox.com/docs/audio/assets
  - https://create.roblox.com/docs/reference/engine/classes/Humanoid
  - https://create.roblox.com/docs/reference/engine/datatypes/RaycastResult
  - https://create.roblox.com/docs/workspace/raycasting
  - https://create.roblox.com/docs/reference/engine/enums/Material
  - https://create.roblox.com/docs/scripting/events/remote
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/animation/events
  - https://create.roblox.com/docs/performance-optimization/microprofiler/tag-table
  - https://create.roblox.com/docs/production/publishing/accessibility
---
# FPS Port Weapon, Footstep, and Impact Audio

This is an untested audio plan for [[FPS Port Match Vertical Slice]]. It fills the target note's stated need for a separate footstep/shot/impact mix and occlusion review. The FPS is a research target: its weapon, one-shot meaning, map materials, match player count, audio assets, and acoustic settings are not finalized. All cue, level, and voice-cap values below are proposals. No sounds were authored, imported, or tested.

## Event-to-sound authority

| Event | Sound source and timing | Confirmation rule |
|---|---|---|
| Local weapon fire | A short first-person/near-field weapon cue may play once on local shot input for responsiveness; a matching world-position cue for other players follows the server-accepted shot event at the authoritative muzzle | Local shot audio is cosmetic and cannot apply damage. The shooter must not hear a second muzzle cue when the acknowledgment arrives; rejected shots produce no remote report or hit confirmation. Tie pending feedback to `ShotId`, `LifeId`, `RoundId`, and `WeaponId`. |
| Empty or blocked fire | A dry click is allowed only when the local server-synchronized ammo/action state clearly says the weapon is empty; otherwise keep rejected requests visually reconciled | Never use a dry click, predicted shot, or missing response as proof of a server result. Server ammo/cadence and weapon state stay authoritative. |
| Reload | Short magazine/bolt/hand cues may follow named markers in the locally played reload animation after reload begins | A marker changes sound timing only; server state decides ammo, reload completion, and cancellation. Stop or retire the remaining sequence on cancel, weapon switch, death, or round change. |
| Confirmed hit / elimination | A subtle non-positional hit confirmation plays from the server response once per accepted `ShotId`; a separate elimination cue is optional and follows the server elimination result | Accepted shot and confirmed hit are different outcomes. A wall hit can make a surface impact but no player hit tone. Do not play a hit or kill cue from the local ray alone. |
| Surface impact | The server's validated ray result supplies the static impact position and `RaycastResult.Material`; a client can render/play the matching cosmetic from that accepted result | One impact per resolved shot. Do not choose material from a client-claimed hit. If a ray hits a character, use a separate character-impact family rather than the character mesh's surface material. |
| Footsteps | A named footfall marker in the current locomotion animation is the cadence source; match it to grounded movement and surface at the marker time | No step while airborne, dead, seated, or idle. For the local character, `Humanoid.FloorMaterial` is available but marked not replicated; do not assume it is a reliable remote-character surface value. Compare client floor material with a short local downward ray for remote footsteps, or pass a bounded server surface key if the target needs a canonical result. These are cosmetic choices to test. |
| Death, respawn, round start/end | A concise server-state result cue may use the existing 2D alert route | Play once per life/round generation, stop old-character emitters, and keep outcome, reward, and return actions visible. See [[FPS One-Shot Match Rules and Death Flow]]. |

Use the server-computed hitscan result already described in [[FPS Port Match Vertical Slice]] and [[FPS Shot Acknowledgments and Feedback Reconciliation]]. Roblox's `RaycastResult` exposes `Material`, `Position`, and `Instance`, so the target can select an impact family from the actual result. `Humanoid.FloorMaterial` describes the material under a standing Humanoid, but is a read-only, not-replicated property; client-only remote footstep logic must measure or replicate the surface intentionally. [RaycastResult](https://create.roblox.com/docs/reference/engine/datatypes/RaycastResult) · [Humanoid](https://create.roblox.com/docs/reference/engine/classes/Humanoid) · [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

## Port-map surface palette

Use physical collision materials or an explicit keyed `AudioSurface` attribute for cue selection. Do not guess from a decal, SurfaceAppearance texture, or visual rust. `RaycastResult.Material` returns a BasePart's `Material` for normal parts and the encountered Terrain material for Terrain; `Enum.Material` contains concrete, pavement, metal, diamond plate, wood planks, carpet, and fabric values. The port's final floor material map remains unbuilt. [RaycastResult](https://create.roblox.com/docs/reference/engine/datatypes/RaycastResult) · [Material enum](https://create.roblox.com/docs/reference/engine/enums/Material)

| Proposed surface family | Map location candidate | Material keys to map | Sound direction |
|---|---|---|---|
| `DockPaving` | Quay, cargo apron, outside warehouse loading bay | `Concrete`, `Pavement`, optionally `Asphalt` | Dense, short hard shoe tap with little ring; vary softly for running versus walking. |
| `ContainerSteel` | Walkable metal catwalk, container roof, steel stair or grate if included | `Metal`, `DiamondPlate`, optionally `CorrodedMetal` | Slight hollow ring and short decay; keep high frequencies restrained. |
| `PalletWood` | Walkable pallet or temporary boarded ramp, if present | `Wood`, `WoodPlanks` | Lighter plank knock, with restrained low resonance. |
| `InteriorSoft` | Carpeted or fabric-covered warehouse room only if authored | `Carpet`, `Fabric` | Muted short step; do not map rope/net decoration unless it is actual walkable collision. |
| Fallback/unsupported | Unclassified or ambiguous surface | Explicit default key; `Air` emits no footstep | Use a quiet standard step or silence; never leave a material lookup nil or play a false water/metal sound. |

For surface impacts, start with those same three material families for shots on map geometry. Prefer a distinct concrete tick, steel ping, and wood chip rather than a unique sample for every `Enum.Material`. Character impacts use a separately authorized soft/body-style family only if the selected game tone supports it. Asset cutlist row `FPS_IMPACT_SPARK` already calls for metal and non-metal checks; bind its paired sound to the same server impact type/material key. These palette choices are a proposed starting map, not final art direction.

## Spatial graph and occlusion

Use the modular audio graph for new work. Route the local weapon close-up, hit confirmation, HUD/result, and music as non-positional 2D streams. Route other players' muzzle reports, footsteps, and accepted world impacts through a 3D `AudioEmitter` at the weapon muzzle, foot, or impact point; `AudioListener` follows the first-person camera. AudioEmitter attenuation determines distance loudness. The current `SoundService` API reference names the property `DefaultListenerLocation`; the Audio objects guide uses `ListenerLocation`, so confirm the property exposed by the Studio version and test camera-relative direction before authoring a final graph. [Audio objects](https://create.roblox.com/docs/audio/objects) · [AudioEmitter](https://create.roblox.com/docs/reference/engine/classes/AudioEmitter) · [AudioListener](https://create.roblox.com/docs/reference/engine/classes/AudioListener) · [SoundService](https://create.roblox.com/docs/reference/engine/classes/SoundService)

Roblox documents acoustic simulation for occlusion, diffraction, and reverberation. For advanced audio, enable it globally in `SoundService` and on both `AudioListener` and `AudioEmitter`; the listener reference confirms the emitter must also enable simulation. Creator Hub release notes for engine version 727 say classes/services with `AcousticSimulationEnabled` expose separate Occlusion and Reverb subcategories, so record both subcategory values in addition to each global/listener/emitter switch. The API reference currently calls the listener property `DefaultListenerLocation`, while the Audio objects setup guide labels the Studio property `ListenerLocation`; confirm the current Studio Properties label/version before choosing a final graph. Compare attenuation-only against acoustic simulation using open quay, container wall, warehouse wall, doorway, and corner paths. The weapon report can become muffled or redirected behind geometry; hit-confirm and other critical HUD cues remain 2D and unobstructed. Do not assume the simulation is physically accurate for the port until the target geometry has been listened to and profiled. [AudioListener](https://create.roblox.com/docs/reference/engine/classes/AudioListener) · [AudioEmitter](https://create.roblox.com/docs/reference/engine/classes/AudioEmitter) · [SoundService](https://create.roblox.com/docs/reference/engine/classes/SoundService) · [version 727 release notes](https://create.roblox.com/docs/release-notes/release-notes-727)

## Mix and performance starting points

These are proposed test caps, not engine limits or final settings:

- Start with separate `Weapons`, `Movement`, `Impacts`, `HitFeedback`, and `Music` routes. Use AudioFader/audio-object mixer routing for player controls. Keep own-shot and hit-confirm cues clear at low volume; allow movement and distant effects to reduce first.
- Start with a per-client limit of **4 simultaneous remote weapon reports**, **2 world impact cues**, and **3 remote footstep voices**. Local weapon fire follows the validated local fire cadence and does not replay on acknowledgment. Drop low-priority distant steps before a shot or impact; never delay old footsteps into a later engagement.
- Play only authored footfall markers for actual grounded strides, not every `Humanoid.Running` update. If marker rate or replicated animation is unreliable, compare a speed-based local fallback, with a grounded/state gate and per-character cooldown.
- Start distance attenuation with the farthest useful combat range measured on the built map. Keep local firearm and `HitFeedback` routes stable; do not use a world rolloff that makes the user's own weapon or confirmed hit disappear when the camera changes.
- Compare acoustic simulation enabled/disabled under peak player activity. MicroProfiler notes active-audio volume updates in `Sound/stepInstances` and recommends reducing active playback. Record active emitters, concurrent streams, acoustic-simulation setting, device, and profile. [MicroProfiler](https://create.roblox.com/docs/performance-optimization/microprofiler/tag-table)
- Critical hit/elimination/round information also needs a reticle/UI/text/score result. Roblox accessibility guidance warns that players who are deaf or mute may miss information conveyed only through sound. Test low volume/mute, phone speakers, and headphones; record licensed/Creator Store provenance and experience permissions for every ID. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility) · [Audio assets](https://create.roblox.com/docs/audio/assets)

Priority proposal: server-confirmed hit/elimination and round alerts; accepted world weapon reports; confirmed impact; reload and selected interaction; nearby enemy footsteps; local movement texture and ambience. Adjust for gameplay fairness only after target owner approval and playtest. Weapon identity, fire cadence, hit-confirm style, material map, attenuation curves, and acoustic simulation remain open decisions in [[Roblox Target Decision Register Template]].

Use [[Workflow - Build and Verify FPS Port Audio]], [[FPS Port Test Matrix]], [[FPS Port Asset Cutlist]], [[FPS Port Match Vertical Slice]], [[3D Sound Rolloff and Spatial Mix]], [[Finding and Using Audio with Correct Permissions]], and [[Animation Events for VFX and Sound]]. All FPS audio cases remain planned and unrun.

**Back:** [[Sound and Music Index]]
