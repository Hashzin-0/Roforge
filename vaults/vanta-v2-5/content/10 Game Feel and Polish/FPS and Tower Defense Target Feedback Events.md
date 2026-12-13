---
tags: [roblox, fps, tower-defense, feedback, animation, vfx, audio]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/animation/events
  - https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter
  - https://create.roblox.com/docs/production/publishing/accessibility
---
# FPS and Tower Defense Target Feedback Events

Map each player action to a single accepted state change, then let UI, animation, VFX, and audio show that result. Client-side prediction may make an action feel immediate, but it must not claim a server-confirmed hit, placement, purchase, reward, or wave result. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

## FPS event sequence

| Event | Authority and order | Animation/VFX/audio | UI and accessibility check |
|---|---|---|---|
| Loadout selected | Client requests a stable catalog ID; server checks current availability and ownership; server returns selected ID | Optional character/weapon preview is cosmetic | Selected card follows accepted server state; rejected choice explains why |
| Deploy accepted | Server moves player into the active round and assigns spawn | Optional gate/camera transition follows the match event | HUD appears after deploy; no input is accepted twice |
| Shot requested | Client may play local recoil/muzzle cosmetic and send one request; server validates weapon, cadence, ammo, origin, ray, obstruction, and target | Cosmetic muzzle/shell effects can start immediately; never use these to award damage | Reticle stays visible; pending prediction is not described as a confirmed hit |
| Shot accepted / hit confirmed | Server returns the authoritative result | On accepted hit, show impact and confirmed hitmarker; bind shell/magazine/muzzle cues to named animation markers where timing must align | Client rejection removes or avoids hit confirmation; reduced-motion mode can suppress optional camera motion while keeping the result readable |
| Reload complete | Server owns reload interval and ammo update | Animation markers can trigger magazine/hand sound and cosmetic attachment changes; markers do not grant ammo | Ammo count updates from accepted server state; repeated reload requests cannot duplicate ammo |
| Death / respawn / results | Server applies the selected mode rule and match transition | Stop or transition life-specific animation/effects; play a result cue once | Clear old reticle/tool/camera state; show the server's death/result branch |

Roblox animation markers can be detected with AnimationTrack:GetMarkerReachedSignal(); use them to synchronize cosmetic sounds or effects with authored animation timing. Keep durable or competitive state in server logic. [Animation events](https://create.roblox.com/docs/animation/events)

## Tower-defense event sequence

| Event | Authority and order | Animation/VFX/audio | UI and accessibility check |
|---|---|---|---|
| Placement preview | Client ray/grid preview is provisional | Ghost tower can change local color/outline | Show pad validity and cancel action; never deduct currency locally |
| Placement accepted/rejected | Server checks pad, bounds, currency, ownership, and round state, then responds | Accepted tower appears once; rejected placement remains a preview with a reason | Currency and placed state follow the server response; focus returns predictably |
| Tower attack | Server target selection and damage happen at configured attack interval | Attack audio/VFX follows the committed attack; impact, slow, or aura cues follow the matching server result, never a client marker alone | Damage/health changes reflect the same accepted attack; effects do not hide the path |
| Slow or support effect | Server sets a bounded status or aura result | Bubble/aura visual follows the effect state and expires with it | Status cue shows the affected target/tower and remaining duration when useful |
| Enemy leak | Server observes the enemy reaching the objective and decrements objective health once | One accepted result drives the pillow-fort impact and prioritized short leak alert | Health bar, number, and leak count use the same server revision; use icon/text as well as color |
| Wave start/clear/fail | Server wave director changes phase after the defined conditions | Distinct stinger or boss arrival cue follows the transition | Wave number, timer, rewards, and result all match server state |
| Upgrade accepted/rejected | Server validates tower ID, level, funds, and active state | Small upgrade animation/effect occurs only after acceptance | Show previous and next effect/cost; rejected purchase explains the reason |

Use ParticleEmitter attachments for repeatable spatial bursts, set up pooling/cleanup from [[VFX Index]], and remove optional UI movement under reduced-motion preferences. ParticleEmitter Emit and Clear behavior is documented in the [class reference](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter); Roblox accessibility settings include reduced motion and preferred text/transparency handling. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

For the four Toy Room TD tower signatures and server-committed cue contract, see [[Toy Room TD Tower Attack Audio Signatures and Layering]]; all cue assets and rate caps remain untested.

For the target's unique leak IDs, objective health revision, clustered feedback, reduced-motion response, and reset cleanup, use [[Toy Room TD Leak and Objective Damage Feedback]] and [[Workflow - Build and Verify Toy Room TD Leak Feedback]]. All TD-LEAKFX cases remain planned and unrun.

For input and outcome sound timing on placement, upgrades, wave transitions, and results, see [[Toy Room TD UI and Wave Feedback Audio]]. Local `Activated` events may play only neutral input feedback; result cues wait for authoritative responses.

For FPS weapon, reload, hit, impact, footfall, and lifecycle cues, use [[FPS Port Weapon, Footstep, and Impact Audio]]. Local shot audio remains provisional; hit and elimination cues follow the server result.

For FPS muzzle, optional hitscan tracer, surface impact, hit-marker, and elimination visuals, see [[FPS Port Shot and Impact VFX]]. Local muzzle/casing effects are cosmetic; remote shots use accepted results, material impacts use the server ray, and hit/elimination UI requires its corresponding server result. The effect recipe and all FPS-VFX cases remain untested/planned.

## Integration review

- Each accepted server event produces one matching result cue, not several listeners duplicating the effect.
- Predicted cosmetics are visually distinct from confirmed state.
- Animation markers drive timing only; damage, currency, placement, ammo, and rewards remain owned by the appropriate gameplay system.
- Effect cleanup handles death, round end, wave clear, player leave, and object reuse.
- Essential feedback survives reduced-motion mode and is not communicated by color or sound alone.

See [[FPS Port Match Vertical Slice]], [[Toy Room Tower Defense Target]], [[Workflow - Polish a Gameplay Feedback Event]], and [[Workflow - Self-Check a Roblox Build]].

**Back:** [[Game Feel and Polish Index]]
