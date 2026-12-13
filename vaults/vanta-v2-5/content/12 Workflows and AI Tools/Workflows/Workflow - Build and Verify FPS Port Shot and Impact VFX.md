---
tags: [roblox, workflow, fps, vfx, combat, port-map]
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
# Workflow - Build and Verify FPS Port Shot and Impact VFX

## Goal

Author, integrate, and verify the FPS port's muzzle, optional tracer, surface impact, confirmed hit, and elimination visuals without letting a local effect claim an unconfirmed server result. This future Studio workflow was not run.

## Tools

- Versioned FPS port place, weapon viewmodel, shot acknowledgment contract, and target matrix
- Rights-cleared visual textures and authored effect assets
- [[FPS Port Shot and Impact VFX]], [[FPS Port Match Vertical Slice]], and [[FPS Shot Acknowledgments and Feedback Reconciliation]]
- [[Roblox ParticleEmitters Beams and Trails]], [[VFX Performance Budgets and Cleanup]], and [[Workflow - Build a Layered Roblox VFX Asset]]
- [[FPS Port Asset Cutlist]], [[FPS Port Test Matrix]], and [[Roblox Asset Manifest Template]]
- Multi-client/network simulation, low/high graphics settings, phone-sized viewport, and MicroProfiler

## Steps

1. Confirm the selected weapon, maximum server cadence, shot result schema, muzzle attachment, surface map, hit/elimination definitions, and supported visual style.
   - **Done when:** unresolved decisions and the exact source fields for every visual event are listed before art or code is chosen.
2. Assign a stable visual key and effect owner for local muzzle, remote shot, optional tracer, surface impacts, character hit, confirmed marker, and elimination.
   - **Done when:** every key maps to one authorized event and asset/source entry; predicted and confirmed effects are labeled separately.
3. Author the short local muzzle burst and optional shell effect using the viewmodel attachment and named firing marker where needed.
   - **Done when:** muzzle position follows the active weapon, marker listeners stop on weapon/life change, and the flash cannot be mistaken for a confirmed hit.
4. Decide whether the target needs a tracer; if yes, build a short Beam between the accepted muzzle and the approved endpoint.
   - **Done when:** the tracer is explicitly cosmetic, correctly endpointed for hit/miss cases, once per accepted shot, and absent for rejected or stale events.
5. Create concrete/paving, steel, wood, character, and unsupported-material impact paths from the accepted ray result.
   - **Done when:** Position and Normal orient the effect, the material key selects the intended family, empty rays stay silent, and character hits never use surface debris.
6. Add the hit marker and elimination treatment as separate HUD states driven by the matching server result.
   - **Done when:** accepted misses, wall impacts, rejected shots, duplicate responses, and stale shot/life/round IDs cannot show a hit or elimination effect.
7. Add effect retirement and pooling, resetting attachments, event IDs, emitter rate/state, and all visible properties before reuse.
   - **Done when:** no old trail, particle burst, marker connection, or effect remains after weapon switch, death, respawn, round return, or player leave.
8. Measure the maximum configured fire cadence and busiest expected multi-client effect load; compare the proposal against a no-tracer/low-particle fallback.
   - **Done when:** low/high graphics and phone capture show the target, reticle, and nearby impacts clearly and the effect budget is recorded with profiler evidence.
9. Run the FPS-VFX cases for server acceptance/rejection, latency, duplicate IDs, hit/miss, every surface family, lifecycle, and reduced motion.
   - **Done when:** each executed case logs build, device, shot/life/round IDs, source ray material/point/normal, effect count, expected/actual state, and capture; unrun cases remain planned.
10. Update the cutlist, asset manifest, target note, feedback guide, test matrix, and VFX/Workflow indexes with observed values and remaining decisions.
   - **Done when:** every effect is tied to a client/server event and authorized asset, no proposed value is recorded as a measured result, and the target's weapon and visual style choices are explicit.

## Quality checks

- Local predicted muzzle/casing visuals never establish damage, hit, ammo, or elimination.
- Remote shot/impact visuals follow accepted server results and deduplicate by round/life/shot context.
- Surface effects use the authoritative ray hit position, normal, and physical material; character effects are separate.
- Hit and elimination UI states use distinct authoritative results and remain readable without color alone.
- Effect connections, attachments, trails, and pooled state clear on every character/weapon/round lifecycle transition.
- Low/high graphics and phone-sized captures preserve target visibility and show no stale queued effects.
- Cases remain planned/unrun until a later authorized build pass.

## Pitfalls

- Treating a muzzle flash or client ray as proof that a shot hit.
- Playing a second remote muzzle effect for the local shooter when the acknowledgment arrives.
- Showing surface sparks on empty rays or character hits.
- Showing the hit marker for a wall impact, accepted miss, rejected request, duplicate response, or stale round.
- Drawing a long-lived tracer after its shot context ended.
- Reusing an emitter without resetting attachments, textures, sequence values, and event IDs.
- Adding particle layers or a point light to every shot before measuring high-cadence mobile load.
- Using color alone, a bright screen-wide flash, or motion that cannot be suppressed.

## Lessons from tests

**Back:** [[Workflow Index]]
