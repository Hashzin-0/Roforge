---
tags: [roblox, fps, vfx, hit-feedback, port-map]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/effects/particle-emitters
  - https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter
  - https://create.roblox.com/docs/reference/engine/classes/Beam
  - https://create.roblox.com/docs/reference/engine/classes/Trail
  - https://create.roblox.com/docs/workspace/raycasting
  - https://create.roblox.com/docs/reference/engine/datatypes/RaycastResult
  - https://create.roblox.com/docs/animation/events
  - https://create.roblox.com/docs/reference/engine/classes/TweenService
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/performance-optimization
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
---
# FPS Port Shot and Impact VFX

This is an untested effect plan for [[FPS Port Match Vertical Slice]]. The FPS weapon, tracer style, map material assignment, reticle, and shot cadence are not final. No effect assets have been authored or tested. Numeric values below are visual starting points for a later test build, not engine limits or verified target settings.

## Shot event and authority map

| Effect | Trigger and data | Rule |
|---|---|---|
| First-person muzzle flash | Local shot input and the current viewmodel muzzle attachment; correlate pending output with ShotId, LifeId, RoundId, and WeaponId | A brief predicted flash may make input feel immediate. It is cosmetic and must never communicate hit, damage, ammo, or server acceptance. Do not replay it when the acknowledgment arrives. |
| Other-player muzzle flash | One accepted server shot event at its validated muzzle position | Render once per accepted shot generation. The shooter should not receive a duplicate world flash over the local viewmodel effect. A rejected request produces no remote effect. |
| Optional hitscan tracer | Accepted shot result, muzzle position, and server-approved ray endpoint when the chosen result schema supplies one | A short Beam is a visual trace, not a moving projectile or damage authority. The target weapon and miss-path presentation must be selected before enabling it. No delayed tracer queue: stale rounds/lives are discarded. |
| Shell ejection | Named local firing-animation event such as ShellEject, only if the selected weapon model has a casing | A marker aligns the casing with the animation; it does not spend ammo or confirm that a shot was accepted. Disable or clear the casing trail when the visual is retired. |
| Surface impact | Accepted server RaycastResult with Position, Normal, Material, Instance, and the matching ShotId | Orient the effect from the server hit normal and select the surface family from the physical result. A client ray alone cannot produce a confirmed impact. An empty result has no surface burst. |
| Character hit reaction | Server-confirmed character hit result and target kind | Use a separate, restrained character reaction. Never select metal/concrete/wood impact art from the character body's material. Do not let the effect hide the target. |
| Hit marker | Server-confirmed hit response, deduplicated by shot/life/round ID | Display a central HUD mark only for a confirmed hit. An accepted miss, rejected request, wall-only impact, timeout, or duplicate acknowledgment cannot produce it. |
| Elimination | Server elimination result for the same round/life/shot context | Add one short, distinct UI state only after the elimination result. Keep score/result text authoritative and legible if effects are disabled. |

The existing shot contract is in [[FPS Shot Acknowledgments and Feedback Reconciliation]] and [[FPS Port Match Vertical Slice]]. A raycast result exposes its hit Instance, Material, Position, and Normal; use the same server result for the impact family and point. Animation markers can align local shell/effect timing but never establish combat state. [Raycasting](https://create.roblox.com/docs/workspace/raycasting) · [RaycastResult](https://create.roblox.com/docs/reference/engine/datatypes/RaycastResult) · [Animation events](https://create.roblox.com/docs/animation/events) · [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

## Port-map visual families

| Family | Target surface/part | Proposed look | Proposed one-shot setup |
|---|---|---|---|
| Viewmodel muzzle | Weapon muzzle attachment | Small warm-white core with a restrained amber edge; a short silhouette that does not fill the reticle | ParticleEmitter Rate 0; Emit 1–2; Lifetime 0.04–0.08 s; particle size about 0.15–0.35 studs; no per-shot point light |
| Remote shot line | Optional Beam from accepted muzzle to approved endpoint | Thin neutral-white line with a slight warm tint and fast fade; compare with no tracer because every line reveals shooter direction | About 0.015–0.035 stud width at the muzzle, tapering to zero; show about 0.04–0.08 s, then disable/release the pooled attachments |
| Container steel | Metal or DiamondPlate | One tiny white flash and a few short, cool sparks along the surface plane | 2–4 particles; Lifetime 0.08–0.18 s; Speed 3–8 studs/s; rotate the attachment from the ray normal |
| Dock paving/concrete | Concrete, Pavement, or selected asphalt key | Short pale dust fleck with one restrained hard spark; avoid a broad smoke cloud | 1–3 particles; Lifetime 0.08–0.18 s; low speed; keep the burst close to the contact point |
| Pallet wood | Wood or WoodPlanks | Small tan chip/fleck and a brief neutral contact flash | 1–2 particles; Lifetime 0.08–0.16 s; low screen coverage; do not imply a large damage area |
| Character | Server result target kind, independent of surface material | Brief compact hit tick or authored armor/body reaction; no gory splatter in this target plan | One small burst or a simple target animation; omit if it competes with the confirmed HUD marker |
| Confirmed hit UI | Central reticle HUD | Four short ticks close inward or a simple authored hit glyph; use shape and timing, not color alone | Fade in/hold/fade across roughly 0.10–0.16 s; optional scale pulse only when reduced motion is off |
| Elimination UI | Server elimination response | One subtle outer reticle ring or a separate score/result state | Keep it distinct from a normal hit but below the result text; one playback per accepted elimination ID |

All sizes, particle counts, colors, widths, and durations are untested proposals. Prefer a small one-shot emitter with Rate 0 and Emit(count) for a discrete flash. Disabling future emission does not remove particles already alive; use Clear only when immediate removal is intentional. Keep effects on attachments so the muzzle and impact orientation are explicit. [Particle emitters](https://create.roblox.com/docs/effects/particle-emitters) · [ParticleEmitter API](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter) · [Beam API](https://create.roblox.com/docs/reference/engine/classes/Beam)

## Cadence, lifecycle, and device rules

- Keep the accepted server shot and impact IDs attached to all networked cosmetic events. Deduplicate once per RoundId/LifeId/ShotId. If a response arrives after its context ended, discard the transient effect rather than replaying an old tracer or hit marker.
- A first-person local muzzle effect may play predictively; other-player muzzle/tracer and all surface impacts follow the accepted server result. The hit marker and elimination treatment follow their distinct server-confirmed result states.
- The weapon's rate of fire is unresolved. Do not author a visual cap from an assumed cadence. In the later build, measure the maximum configured rate, active particle count, active Beams, active effect instances, and rendering cost; if a cap is needed, retire old low-priority remote dust/tracers before suppressing clear near-player hit/readability cues.
- Pool short-lived emitters only after attachments, Enabled/Rate, colors, texture, and event IDs are reset. Let ordinary particles expire; call Clear when immediate removal is wanted. Stop trails, disconnect marker handlers, and release pooled effect instances on weapon change, character removal, death, respawn, round return, and player leave.
- Test the reticle and surface effects at low and high graphics quality and on a phone-sized viewport. Particle appearance can vary by graphics setting. Keep the target, shot direction, state text, and hit result understandable without color alone or a screen-filling flash. Use [[Screen Shake and Camera Motion with Accessibility Controls]] for reduced-motion behavior.
- Record performance from the busiest expected fight, with multi-client shots, impacts, casing trails, hit markers, and UI visible. Roblox recommends measuring performance and tuning against the actual workload; a small screen-space effect and low overlap are safer starting points than adding layers. [Particle emitters](https://create.roblox.com/docs/effects/particle-emitters) · [Performance optimization](https://create.roblox.com/docs/performance-optimization) · [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

Use [[Workflow - Build and Verify FPS Port Shot and Impact VFX]], [[FPS Port Asset Cutlist]], and the planned, unrun FPS-VFX cases in [[FPS Port Test Matrix]]. None of the visual values or cases is validated in a Studio build.

**Back:** [[VFX Index]]
