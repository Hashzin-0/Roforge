---
tags: [roblox, audio, tower-defense, toy-room, spatial-audio]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/audio/objects
  - https://create.roblox.com/docs/reference/engine/classes/AudioEmitter
  - https://create.roblox.com/docs/reference/engine/classes/AudioListener
  - https://create.roblox.com/docs/reference/engine/classes/AudioFader
  - https://create.roblox.com/docs/audio/assets
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/performance-optimization/microprofiler/tag-table
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
---
# Toy Room TD Enemy Audio and Spatial Mix

This is an untested audio plan for [[Toy Room Tower Defense Target]]. It maps sound to the server-owned states in [[Toy Room TD Enemy Animation and Movement Sync]]. Audio is local presentation: it cannot start a wave, confirm damage, defeat or leak an enemy, change objective health, or award currency. Those remain server decisions. All enemy models, cues, audio assets, IDs, mixes, and values below are proposals; no audio was authored, imported, integrated, or tested.

## Audio route and listener choice

For new work, use Roblox's modular audio graph: an `AudioPlayer` is the source, `AudioEmitter` places a stream in 3D, `AudioListener` receives it, `Wire` carries it between nodes, and the output device plays it. Use a world emitter only for a cue whose location helps the player; use a direct-to-output route for HUD, wave, leak, and boss-warning cues that must remain audible regardless of board distance. Roblox documents separate 2D and 3D graphs and currently discourages legacy `Sound`, `SoundGroup`, and `SoundEffect` for new work. Check the existing legacy guidance in [[SoundService SoundGroups and Mixing Hierarchy]] only when maintaining a Sound-based experience. [Audio objects](https://create.roblox.com/docs/audio/objects)

The advanced audio graph routes an `AudioPlayer` to an `AudioEmitter` and routes an `AudioListener` to `AudioDeviceOutput`; `Wire.SourceInstance` and `Wire.TargetInstance` identify each connection. The emitter's parent or position instance determines where it emits, and the emitter distance curve controls attenuation. A listener can follow the camera or character. For this overhead board, an explicit camera listener is the first candidate because it follows board inspection; verify the actual property name and behavior in the Studio version used, since Creator Hub's audio-object guide and tutorial currently present `ListenerLocation` and `DefaultListenerLocation` naming. Camera zoom and pan can change apparent source distance, so test both ends of the allowed view before choosing attenuation. [Audio objects](https://create.roblox.com/docs/audio/objects) · [AudioEmitter](https://create.roblox.com/docs/reference/engine/classes/AudioEmitter) · [3D audio tutorial](https://create.roblox.com/docs/tutorials/use-case-tutorials/audio/add-3D-audio)

Proposed mix routes are `EnemyWorld`, `UIAlerts`, `UIFeedback`, and `Music`. Use `AudioFader` nodes or the selected modular mixer route for category-level controls; expose separate enemy/effects and music volume settings, plus mute. Keep HUD-only cues non-positional. The target's busy waves make always-on enemy footsteps, wheel loops, and per-unit swarm loops poor defaults: Roblox's profiler guidance says active sound work grows with active sounds and recommends reducing their number. [AudioFader](https://create.roblox.com/docs/reference/engine/classes/AudioFader) · [MicroProfiler tag table](https://create.roblox.com/docs/performance-optimization/microprofiler/tag-table)

## Role and state cue plan

The sounds are style directions, not selected assets. A state event may trigger at most one presentation path per local client. Reuse short shared cues where that reduces repetition; preserve role distinction with a small pitch/timbre variation only if it remains clear at low volume.

| Enemy role | Spawn / arrival | Locomotion / turn | Hit | Defeated | Leaked | Mix choice |
|---|---|---|---|---|---|---|
| Wind-up beetle | No per-unit sound; wave-start HUD covers entry | No continuous crawl loop or turn tick | Sparse soft plastic tap, subject to the global enemy cap | Shared short pop | One global leak alert with a visible objective-health change | Local cue only at close camera distance; role is taught visually. |
| Toy race car | No per-unit sound | No wheel loop or corner squeal by default | Sparse short hollow tick | Shared pop; optional brief lower roll-stop only if it does not mask alerts | One global leak alert | Avoid many overlapping rolling sounds in mixed waves. |
| Tin soldier | No individual march cue | No boot loop or turn cue | Sparse light wooden clink, shared hit priority | Shared pop or short wood-block thud | One global leak alert | A repeating march may become a metronomic bed under dense waves; omit initially. |
| Jack swarm unit | One optional cluster cue at wave-group entry, never per unit | No per-unit loop; one brief cluster rattle may stand for the group | Suppress individual hits | Suppress individual defeats; use an occasional cluster pop only if permitted by the cap | One global leak alert, with count/health shown in HUD | Aggregate by group and wave generation; never create one sound voice per tiny unit. |
| Plush boss | Distinct one-shot boss arrival plus a readable HUD banner | No loop by default; optional low-level positional presence only after testing | One restrained shared boss-hit variant, heavily throttled | Distinct one-shot result cue after server defeat state | Boss leak uses the global leak alert plus objective change | The one-shot warning/result is reserved above routine enemy voices and always has a visual companion. |

Semantic mapping: `Spawning` may present the approved entry cue; `Moving` and `Turning` are silent by default; `Hit` can present a short cosmetic impact after the client receives the accepted state/event; `Defeated` can present a pop once; `Leaked` drives the global alert and HUD update once; the `BossWarning` is a wave/boss director event, not an animation marker. Match the event ID and state generation to the animation state table. A local marker may add a cosmetic variation only after its authoritative state is known; it must not be the only source of a gameplay fact. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

## Concurrency and lifecycle starting contract

All numbers below are first-pass test values, not Roblox limits or approved mix decisions.

- Start with at most **3 simultaneous routine enemy one-shots per client**. Keep the boss warning and leak alert on the separate `UIAlerts` route so routine hits cannot consume their voice slots.
- Once tower sounds are added, start with a combined **5 concurrent routine world voices** across enemy and tower audio: no more than three routine enemy voices and two routine tower voices. This combined cap is only a proposal; see [[Toy Room TD Tower Attack Audio Signatures and Layering]].
- Start with no always-playing enemy locomotion voices. Permit at most **1 swarm-group rattle per 1.25 seconds** for a wave generation; turn it off if it hides target/route reads or profiles poorly.
- Allow one routine hit/defeat cue per enemy event ID. Deduplicate repeated event IDs and reject events from an old wave generation or an already-terminal enemy. As a safety limiter, start at **0.18 seconds per enemy** between routine variants and **6 routine enemy one-shots per second globally**; if the queue is full, drop the lowest-priority routine cue rather than delaying it.
- Priority order: boss warning/result and leak alert; wave/HUD confirmation; boss hit; ordinary defeat; ordinary hit; optional swarm texture. No routine sound may delay or replace an alert.
- On enemy terminal state, wave reset, or despawn, stop any owned loop, disconnect state/marker listeners, retire its emitter/player association, and clear pooled cue state before reuse. Stale events must not restart audio on a reused model.
- Apply category volume/mute locally. A muted cue still produces the same visual result. Keep sound effects short and leave gaps; do not stack a loop under every attack.

Use `AudioEmitter:SetDistanceAttenuation()` or the Studio curve editor to shape position-dependent volume. As an initial *comparison* only, test a three-point curve such as full level near the board camera, a lower level at the far board edge, and zero beyond the playmat; choose actual distances after measuring camera height/zoom and board bounds. Do not copy a generic stud range into the target as a final value. Keep the boss positional variant optional because Camera listener motion can make its loudness change while the player pans. [AudioEmitter](https://create.roblox.com/docs/reference/engine/classes/AudioEmitter)

## Mix and device verification

Use [[Workflow - Build and Verify Toy Room TD Enemy Audio]] and the `TD-AUDIO` cases in [[Toy Room TD Test Matrix]]. Compare the proposed listener on camera versus character, the farthest camera pan/zoom, landscape and portrait, headphones and phone speakers, normal/low/muted category levels, wave 11/13/15 density, and low/high graphics. Record cue asset/ID, event and wave IDs, volume, emitter/listener position, attenuation curve, active voice count, device, and whether route/health/tower targeting remain readable.

Audio should reinforce information, never carry it alone. Show spawn/wave, boss warning, leak, defeat/result, and objective-health changes in the HUD or with a visible icon/animation; use labels or symbols as well as color. Creator Hub's accessibility guide specifically warns that deaf or muted players can miss events conveyed only through sound. [Accessibility guidelines](https://create.roblox.com/docs/production/publishing/accessibility)

Use only Creator Store audio that is free to use or audio with documented legal rights. Imported private audio may need usage permission granted to the specific experience; record provenance and permission beside the asset ID in the manifest. No asset IDs or permissions are claimed by this plan. [Audio assets](https://create.roblox.com/docs/audio/assets)

See [[3D Sound Rolloff and Spatial Mix]], [[Essential Sound List for a Complete Game Loop]], [[Finding and Using Audio with Correct Permissions]], [[Toy Room TD Enemy Animation and Movement Sync]], and [[Toy Room TD Test Matrix]].

**Back:** [[Sound and Music Index]]
