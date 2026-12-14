---
tags: [roblox, fps, testing, test-matrix, target-build]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/projects/client-server
  - https://create.roblox.com/docs/tutorials/curriculums/environmental-art/greybox-your-environment
  - https://create.roblox.com/docs/studio/testing-modes
  - https://create.roblox.com/docs/studio/output
  - https://create.roblox.com/docs/studio/network-simulator
  - https://create.roblox.com/docs/projects/server-authority
  - https://create.roblox.com/docs/projects/server-authority/techniques
  - https://create.roblox.com/docs/reference/engine/classes/Workspace
  - https://create.roblox.com/docs/reference/engine/classes/Camera
  - https://create.roblox.com/docs/avatar/character-bodies/specifications
  - https://devforum.roblox.com/t/server-authority-tech-deep-dive-engineering-insights/4624565
  - https://devforum.roblox.com/t/full-release-ship-fair-and-competitive-games-with-server-authority/4727993
  - https://create.roblox.com/docs/reference/engine/classes/Player
  - https://create.roblox.com/docs/tutorials/curriculums/gameplay-scripting/detect-hits
  - https://create.roblox.com/docs/scripting/events/remote
  - https://create.roblox.com/docs/performance-optimization/improve
  - https://create.roblox.com/docs/audio/objects
  - https://create.roblox.com/docs/reference/engine/classes/AudioPlayer
  - https://create.roblox.com/docs/reference/engine/classes/AudioEmitter
  - https://create.roblox.com/docs/reference/engine/classes/AudioListener
  - https://create.roblox.com/docs/effects/particle-emitters
  - https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter
  - https://create.roblox.com/docs/reference/engine/classes/Beam
  - https://create.roblox.com/docs/reference/engine/classes/Trail
  - https://create.roblox.com/docs/reference/engine/datatypes/RaycastResult
  - https://create.roblox.com/docs/animation/events
  - https://create.roblox.com/docs/reference/engine/classes/TweenService
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/performance-optimization
  - https://create.roblox.com/docs/reference/engine/classes/SoundService
  - https://create.roblox.com/docs/audio/assets
  - https://create.roblox.com/docs/reference/engine/classes/Humanoid
  - https://create.roblox.com/docs/reference/engine/datatypes/RaycastResult
  - https://create.roblox.com/docs/workspace/raycasting
  - https://create.roblox.com/docs/reference/engine/enums/Material
  - https://create.roblox.com/docs/animation/events
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/performance-optimization/microprofiler/tag-table
---
# FPS Port Test Matrix

These are planned cases for the unbuilt FPS port target. A case is not a test result until it is run against a named build and recorded with [[Roblox Playtest and Tuning Run Log Template]]. Use [[Workflow - Build the FPS Port Match Vertical Slice]] and choose the Studio mode that can observe the behavior. Studio has separate client/server and multi-client playtest modes; they reveal different state. [Testing modes](https://create.roblox.com/docs/studio/testing-modes)

Operator roster, role/cosmetic policy, and identity rules are not confirmed. Use [[FPS Operator Selection and Identity Contract]]; role-specific cases below remain conditional where noted.

## Menu, loadout, and deploy

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| FPS-UI-01 | Select a catalog weapon/operator the player owns | Server accepts exact stable IDs; screen shows the accepted selection | Solo client/server; capture selection and server data |
| FPS-UI-02 | Request an unknown or unowned ID | Server rejects; no inventory or loadout change | Client/server; record rejection Output and visible message |
| FPS-UI-03 | Deploy twice rapidly or while match is not ready | At most one spawn/deploy transition; unavailable reason appears | Client/server; compare round ID, spawn count, and HUD |
| FPS-UI-04 | Leave loadout and return after selection | Selected item matches server state and does not duplicate handlers | Solo; record screen state and Output interval |

### Operator selection cases

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| FPS-OP-01 | Load a new profile with the documented default operator selection | Server, loadout UI, and deploy state resolve the same configured default | Solo client/server; record catalog/profile/UI state |
| FPS-OP-02 | Select an eligible operator during the loadout phase and confirm | Server returns one accepted stable ID; profile and UI agree | Client/server; record request/result and profile diff |
| FPS-OP-03 | Submit unknown, stale, unowned, or forged operator IDs | Request is rejected without changing ownership, profile, or active appearance | Client/server; record rejection and state before/after |
| FPS-OP-04 | Attempt to change operator after deploy or during combat | Server rejects the phase-locked request; round operator stays fixed | Server & Clients; record round/operator IDs |
| FPS-OP-05 | Load a profile containing a retired or invalid operator ID | Documented migration/default/error rule runs without undefined assets or accidental unlock | Isolated test profile; record schema/catalog versions |
| FPS-OP-06 | If ability-bearing roles are selected, request an ability as the wrong operator, then repeat a valid request | Server resolves ability from the selected operator catalog; invalid-role and cooldown/duplicate requests do not apply | Server & Clients; record ability ID, cooldown, and rejection |
| FPS-OP-07 | Deploy, die/respawn or return to menu, then open loadout again | Runtime operator assets and optional ability state follow life/round cleanup; UI shows the accepted next selection | Server & Clients; record life/round IDs and cleanup |
| FPS-OP-08 | Navigate operator cards on keyboard, touch, and gamepad, including locked/disabled choices | Focus remains visible and predictable; locked state is not communicated by color alone | Device profiles; record input path and captures |
| FPS-OP-09 | Configure a missing, retired, or ineligible default operator, then load a new profile | Deploy is blocked with a configuration diagnostic; no locked operator is silently granted | Isolated test profile; record catalog version and Output |

## Weapon, death, and round state

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| FPS-COMBAT-01 | Valid weapon, target in range, unobstructed ray | One accepted shot updates server ammo/damage and one confirmed hit state | Server & Clients; capture both client views and server Output |
| FPS-COMBAT-02 | Shoot through a container or outside range | No server damage or confirmed hit marker | Server & Clients; record obstruction and result |
| FPS-COMBAT-03 | Send rapid, stale, wrong-weapon, or forged-target requests | Invalid requests are rejected without extra damage/ammo | Client/server and relevant network simulation |
| FPS-COMBAT-04 | Reload, switch weapons, die, then respawn | Server ammo/reload state remains valid; no stale tool, camera, or listener | Server & Clients; record life IDs and Output |
| FPS-ROUND-01 | Trigger chosen win and loss conditions | Server announces one result and grants only the valid result | Server & Clients; record round transition and reward state |
| FPS-ROUND-02 | Disconnect during active match or results | Roster/cleanup policy runs without duplicating result or leaving stale state | Multi-client; record server state before/after |

## One-shot Version A rules (provisional)

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| FPS-ONESHOT-01 | Valid server-confirmed hit on a body or head part | Exactly one life is eliminated; body/head behavior matches the selected rule | Server & Clients; record ShotId, LifeId, health, and result |
| FPS-ONESHOT-02 | Resend an accepted ShotId or send a stale request from an eliminated LifeId | No extra damage, kill, score, or reward is applied | Multi-client/network simulation; compare server state before/after |
| FPS-ONESHOT-03 | Both teams eliminate their last player in the same server resolution window | One deterministic draw/tiebreak policy runs exactly once | Server & Clients; record round score and RoundId |
| FPS-ONESHOT-04 | Disconnect during a round or attempt to join after deploy | Active roster follows the recorded disconnect rule; join waits for the next permitted state | Multi-client; record roster and round transition |
| FPS-ONESHOT-05 | Hit request arrives under delayed/jittered network conditions | Client prediction is distinct from server-confirmed elimination and invalid requests remain rejected | Network Simulator; capture both clients and server Output |
| FPS-ONESHOT-06 | Round reaches the 120-second Version A timer with unequal and equal active-player counts | Active-player tiebreak or draw runs once; match score and next state agree across clients | Multi-client/network simulation; record timer, roster, score, and RoundId |

## Conditional Server Authority evaluation cases

The engine Server Authority model is an optional candidate, not a target decision. Run these only after the owner chooses to evaluate that architecture. Every case is planned and unrun. For FPS-SA-10 and FPS-SA-11, use [[Server Authority Prediction Diagnostics]] and [[Workflow - Diagnose a Server Authority Test Run]].

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| FPS-SA-01 | In an isolated candidate, set `Workspace.AuthorityMode` to `Server` and inspect all required Workspace settings | Model initializes with the documented prerequisites; baseline build remains intact | Studio client/server; capture Workspace settings and Output |
| FPS-SA-02 | Attempt a controlled invalid speed/teleport change, then test legal spawn, movement, and any selected dash ability | Server simulation rejects only invalid movement; legal ability and spawn paths remain responsive | Multi-client/network simulation; capture authoritative and predicted state |
| FPS-SA-03 | Fire, reload, switch, and repeat shots during a forced correction/misprediction | Server ammo, cadence, hit, and elimination outcomes resolve once; predicted effects can be corrected | Server & Clients; record shot/life IDs, ammo, hit result, Output |
| FPS-SA-04 | Test the selected Tool or Model weapon through equip, switch, death, respawn, and misprediction | No missing weld, stale equipped state, duplicate tool, or unauthorized shot | Multi-client; capture weapon hierarchy/state and life IDs |
| FPS-SA-05 | Repeat movement, aim, fire, and respawn with representative latency, jitter, and packet loss on PC, touch, and gamepad | Corrections remain readable and all required InputActions, camera, viewmodel, reticle, and fire actions stay usable | Studio Network Simulator/device profiles; capture client/server logs and feel notes |
| FPS-SA-06 | Compare the candidate with the standard server-validation build under the same scenarios | Decision records measured fairness, responsiveness, performance, API compatibility, and rollback cost; neither architecture is chosen from a single case | Paired build revisions; attach run logs and decision register |
| FPS-SA-07 | In the isolated candidate, inspect `Player:GetCameraState()` on the local client and server; search for legacy `CameraContext.CameraAction` references | API is available in the documented scope, gameplay code no longer depends on the old camera action, and the server reads the expected player's camera state | Server & Clients; capture script/API access, CFrame, and Output |
| FPS-SA-08 | Change ADS FOV and viewport size while turning, firing, respawning, and simulating latency | Camera CFrame aligns with the accepted input stream; separately replicated FOV/viewport changes do not create timing-dependent shot results | Multi-client/network simulation; record input frame, FOV, viewport, and server shot result |
| FPS-SA-09 | Use a test-only client to claim a target behind cover while the camera points at the obstruction; also try malformed aim data if the weapon remote accepts a separate direction | Server ignores the claimed target and resolves a hit only from its validated camera/shot geometry and live state; no through-wall damage, score, or confirmed marker occurs | Multi-client; record request, server validation decision, ray result, health, and score |
| FPS-SA-10 | Repeat the same movement/fire scenario under a recorded baseline and one impaired Network Simulator condition | Correction behavior is compared with prediction success, input accept rate, step delta, server heartbeat, predicted count, and drop reasons; no result depends on an invented metric threshold | Multi-client; capture settings, visualizer, client/server Output, and shot/movement evidence |
| FPS-SA-11 | With automatic prediction, compare the predicted entities around a player on selected device profiles | The radius and observed instances are documented per profile; an adaptive radius change alone is not labeled as a defect | Studio client/device simulation; capture radius, profile, and entity prediction evidence |

## Conditional hitscan timing and lag compensation cases

These cases compare the current-state server-raycast baseline with a separate historical-hit test only if a later decision register authorizes a candidate. Every case is planned and unrun. Use [[FPS Hit Timing and Bounded Lag Compensation]] and [[Workflow - Choose and Test an FPS Hit-Time Policy]].

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| FPS-HIT-01 | Repeat a moving-target crossing shot under baseline and representative network conditions; compare a custom history candidate only if one exists | Baseline and candidate results are paired against the same inputs, target path, build, and direction-specific network settings | Multi-client/Network Simulator; record shooter view, server result, target result, shot ID, RTT, and applied settings |
| FPS-HIT-02 | If a historical candidate accepts timestamps, try future, stale, and beyond-policy values; always test duplicate ShotIds and stale LifeIds | Server rejects or clamps each candidate claim under its written server-owned window; duplicates/stale lives never add damage or score | Multi-client; capture submitted values, selected history time, validation reason, and server state |
| FPS-HIT-03 | Fire while a target crosses a static obstruction and, if the target has moving cover, while that cover changes state | The selected policy uses a consistent obstruction rule; target history and any dynamic cover are not silently sampled from incompatible times | Multi-client; capture cover state, target history, ray result, and both players' view |
| FPS-HIT-04 | Repeat equivalent shots with asymmetric inbound and outbound latency | The policy records each direction and does not assume `GetNetworkPing()/2` is the exact view delay | Network Simulator; record inbound/outbound values, RTT, selected time, and hit result |
| FPS-HIT-05 | Compare local recoil/tracer/hit feedback with accepted and rejected server shot results | Predicted feedback remains provisional; only the accepted server event changes damage, score, ammo, hit confirmation, or elimination | Server & Clients; record client effect, validation result, health, score, and ammo |

## Optional client-proposed ray validation cases

Only run these if a decision register selects this separate candidate. Every case is planned and unrun. Use [[Server-Validated Client-Proposed Hitscan Rays]] and [[Workflow - Validate a Client-Proposed Hitscan Ray]].

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| FPS-HIT-06 | Send malformed, oversized, or wrong-type ray-result data and duplicate shot/life IDs | Server rejects the malformed request before damage and rejects replayed IDs without duplicate outcomes | Multi-client; capture payload schema, server reason, ammo, health, score |
| FPS-HIT-07 | Alter a client ray direction or spread beyond the weapon's server-owned configuration | Server recomputes allowed direction/spread and rejects invalid results under measured target tolerances | Multi-client; record weapon revision, input aim, expected ray, claimed ray, result |
| FPS-HIT-08 | Claim a distant origin, target endpoint, or hit zone | Server origin, range, target, and life checks reject fabricated positions or unauthorized hit zones | Multi-client; capture character/weapon origin, target state, and rejection reason |
| FPS-HIT-09 | Claim a hit behind static cover, then repeat with a moving door or shield under latency | Static-wall omission is rejected; dynamic cover follows its separately documented timing policy without assuming current client/server positions match | Multi-client; capture ray path, static/dynamic cover state, network settings, server raycast, and health |
| FPS-HIT-10 | Compare the client-proposed candidate to the server-raycast baseline under matched latency and devices | Only server-confirmed results change health/score; logs compare false accepts, false rejects, and feedback delay for both players | Network Simulator; capture configuration, shot IDs, client feedback, server result, target outcome |

## Combat request budget cases

These cases are planned and unrun. Follow [[Workflow - Define and Test a Combat Remote Budget]] only in a later authorized test build.

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| FPS-HIT-11 | Fire each weapon at its documented valid maximum cadence and allowed burst size | Server accepts valid maximum-rate shots without letting the client exceed configured cadence or ammo | Multi-client; capture weapon settings, shot intervals, accepted count, and ammo |
| FPS-HIT-12 | Send request bursts above the selected per-player budget | Excess requests do not reach expensive per-ray validation or change ammo, damage, score, or match state | Multi-client; record callback count, budget rejects, ray work, CPU evidence, and outcomes |
| FPS-HIT-13 | Replay the same shot ID within one life, then reuse an old-life ID after respawn | No repeated result is applied; stale-life claims are rejected; dedup state is bounded and reset under the written policy | Multi-client; capture player/life/shot IDs, accepted result, health, ammo, and cleanup |
| FPS-HIT-14 | Send wrong types, non-finite vectors, extra fields, or more rays than the selected weapon permits | Request is rejected before per-ray geometry work, with no gameplay state change | Multi-client; capture payload shape, rejection reason, ray work, and player state |
| FPS-HIT-15 | Leave and respawn after accumulating limiter/shot-ID state | Per-player state is removed on leave and life-scoped state does not leak into the next life | Multi-client; capture join/leave/respawn lifecycle and bounded state counts |

## Shot acknowledgment and feedback cases

These cases are planned and unrun. Use [[Workflow - Reconcile FPS Shot Feedback]] after the shot authority and request budget have been selected.

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| FPS-HIT-16 | Fire a shot that the server accepts as a hit, then an accepted miss | Matching hit response shows confirmation; accepted miss has no hit marker; both local shot effects remain provisional until response | Server & Clients; capture ShotId, server impact, client marker, and effect timing |
| FPS-HIT-17 | Fire while invalidly reloading or behind static cover and receive a rejected result | Response matches the originating request; no client-confirmed hit appears and weapon UI reconciles to server state | Multi-client; capture request, decision/reason, ammo/reload, and marker state |
| FPS-HIT-18 | Switch weapons after firing but before the result arrives | The result remains tied to the original shot and weapon and cannot overwrite the newly equipped weapon's ADS, selection, recoil, or ammo display | Multi-client; capture both weapon states, ShotId, response, and HUD |
| FPS-HIT-19 | Respawn or transition rounds before an old shot result arrives | Old-life/round transient feedback is ignored and cannot appear on the new life; authoritative server outcome remains unchanged | Multi-client; capture life/round IDs, response timing, and new-life HUD |
| FPS-HIT-20 | Delay the response past local visual retirement, then deliver or repeat the application response | Timeout retires only provisional visuals; a late matching response follows policy and duplicate responses cannot replay confirmation or a state transition | Network Simulator; capture delay, pending record, ShotId, response count, and UI transitions |

## Map and device checks

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| FPS-MAP-01 | Traverse all routes from both spawn pockets | Routes are traversable and spawn-to-spawn direct fire is blocked | Test Here and two-client; record travel/contact time and screenshots |
| FPS-MAP-02 | Test cover, doors, ramps, and optional crane route | Collision matches intended cover and movement; no unintended exploit path | Studio playtest; capture camera/route defects |
| FPS-MAP-03 | Spawn each team with the intended R15 avatar in `LockFirstPerson`; capture center/left/right views, then strafe/jump and walk both exits | No direct spawn-to-spawn fire; crane remains visible; proposed 12/16-stud clear lanes and 16-stud exit separation are measured against the built map | Two-client playtest; save six named spawn views, camera CFrame/LookVector/FOV, avatar scale, map revision, and route timings |
| FPS-INPUT-01 | Run deploy, aim/fire, reload, death, and return on target device profiles | Actions and prompts remain reachable and readable | Device/controller simulation; record profile and focus |
| FPS-UX-01 | Enable reduced motion and repeat combat/death/result | Essential hit/death/result state remains readable without optional camera movement | Client/device simulation; capture equivalent state |

Do not mark the port map fair, the weapon balanced, or the match complete from one case. Use [[Workflow - Self-Check a Roblox Build]] for evidence and preserve failed runs.

Camera mode, ADS cancellation, viewmodel alignment, FOV, reduced motion, and deeper weapon-feel cases are in [[FPS Camera and Weapon Feel Test Matrix]]. Those cases are also planned, not run.

## Weapon, footstep, and impact audio

These cases are planned and unrun. Use [[FPS Port Weapon, Footstep, and Impact Audio]] and [[Workflow - Build and Verify FPS Port Audio]].

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| FPS-AUDIO-01 | Fire local shots accepted as hits, accepted misses, and server rejections; delay and duplicate acknowledgments | Local muzzle cue plays once per input policy; world shot follows only accepted server shot; hit cue only follows confirmed hit and never replays on ack | Server & Clients/network simulation; capture ShotId, LifeId, WeaponId, result, local/world cue count, and hit marker |
| FPS-AUDIO-02 | Reload, cancel, switch weapon, die, and respawn at each reload marker | Magazine/bolt sounds match the active animation, but do not change ammo; canceled/stale marker listeners produce no sound after life/weapon transition | Multi-client; capture animation marker, weapon/life IDs, ammo, track state, and cue timeline |
| FPS-AUDIO-03 | Walk, run, jump, stop, and traverse every authored floor family; inspect local and remote characters | Grounded footfall markers select the correct material family; no steps play while airborne/idle, and remote material source matches visible collision | Named devices/multi-client; record marker, FloorMaterial, local ray result, material key, footstep count |
| FPS-AUDIO-04 | Fire into concrete, metal, wood, empty space, and character hit targets | Surface impact uses the server ray's material/position; no impact for empty ray, and character hit never uses surface material | Server & Clients; capture ShotId, ray instance/material/position, target kind, impact and hit cue |
| FPS-AUDIO-05 | Compare acoustic simulation off/on along quay sightline, behind container, through warehouse wall/door, and around corners | World shots attenuate/occlude in a useful way; 2D hit/round feedback remains stable; source, listener, and global toggles are recorded | Multi-client/device pass; capture emitter/listener positions, global/emitter/listener switches, separate Occlusion/Reverb subcategories, path geometry, attenuation, profile |
| FPS-AUDIO-06 | Run all players firing/reloading/stepping/impacting during the busiest match state | Shot reports and hit feedback retain priority; proposed remote shot/impact/step caps suppress low-priority events without delaying them | Peak player/device pass/MicroProfiler; record active voices, dropped cues, fire cadence, audio work, network state |
| FPS-AUDIO-07 | Die, respawn, switch weapons, leave a round, and return to menu while emitters/animations are active | Old-character audio, connections, pending cues, and listener/source associations clear once; no sound from the previous life appears | Multi-client; record character/life/round IDs, emitter count, active tracks, and cue count |
| FPS-AUDIO-08 | Play through phone speaker, headphones, low volume/mute, and low/high graphics with reduced motion | Hit/death/round states remain understandable visually; quiet movement and world sounds do not obscure weapon or alert cues | Named target devices/settings; capture output, mix categories, visual state, and audio profile |
| FPS-AUDIO-09 | Load each asset under its documented source/owner/experience permission and simulate one missing ID | Authorized audio resolves; unavailable assets use deliberate visual/silent fallback and do not produce repeated load/errors | Test place when authorized; capture asset key/ID, permission/provenance, fallback, and Output |

## Muzzle, impact, and hit-confirm visual effects

These cases are planned and unrun. Use [[FPS Port Shot and Impact VFX]] and [[Workflow - Build and Verify FPS Port Shot and Impact VFX]].

| Case ID | Setup/action | Expected result | Mode and evidence |
|---|---|---|---|
| FPS-VFX-01 | Fire locally for accepted hits, accepted misses, and server-rejected shots | Predicted first-person muzzle/casing visuals remain cosmetic, play once by policy, and never imply damage or hit confirmation | Server & Clients; capture input, ShotId/LifeId/RoundId, local effect count, server result, and marker state |
| FPS-VFX-02 | Delay, duplicate, reorder, or deliver an acknowledgment after weapon switch, respawn, or round return | No duplicate or stale remote muzzle, tracer, hit marker, or elimination effect appears | Network Simulator/multi-client; record event IDs, response timeline, pending context, and visible effects |
| FPS-VFX-03 | Compare optional tracer on/off for accepted hit and miss outcomes across map sightlines | Tracer endpoint follows only the approved accepted-shot result; rejected/stale requests never draw a line, and tracer does not hide targets | Multi-client/low-high graphics; capture endpoint, duration, line-of-sight, visibility, and profile |
| FPS-VFX-04 | Resolve impacts on concrete/pavement, metal/diamond plate, wood, unsupported material, empty ray, and character | Correct family uses authoritative ray position/normal/material and target kind; empty and stale results create no impact; character hits never use surface debris | Server & Clients; record ShotId, ray Instance/Material/Position/Normal, effect key, orientation, and capture |
| FPS-VFX-05 | Play fire and reload markers across weapon switch, cancellation, death, respawn, and round transition | Shell marker is cosmetic; marker connections, trails, pooled emitters, and old shot effects clear exactly once | Multi-client; capture marker, weapon/life/round IDs, listener count, active instances, and effect state |
| FPS-VFX-06 | Compare confirmed hits, accepted misses, wall impacts, rejected shots, duplicate hit results, and server elimination | Hit marker appears only on confirmed hit; elimination state appears once only on elimination; text/state remains authoritative | Server & Clients/network simulation; capture ShotId, result type, marker, score, and result UI |
| FPS-VFX-07 | Run the configured maximum fire cadence with all players, impacts, casings, and hit UI active | Active emitters/Beams stay within the proposed budget; low-priority visual dust/tracers retire before nearby target/hit readability cues | Peak multi-client/MicroProfiler; capture cadence, active particles/Beams, frame time, suppression, and target visibility |
| FPS-VFX-08 | Compare lowest/highest supported graphics, phone-sized viewport, and reduced-motion setting | Reticle, target, shot direction, and hit state stay clear; color is not the only signal and optional scaling/flash motion is removed | Named device/settings; capture viewport, graphics level, motion preference, screenshots, and frame-time |
| FPS-VFX-09 | Load every visual asset with its source/owner/experience permission; simulate one missing texture or effect key | Authorized assets render; missing/unsupported keys use documented low-noise fallback without repeated errors or false hit state | Test place when authorized; capture asset manifest, permission, fallback, and Output |

**Back:** [[Genres Index]]
