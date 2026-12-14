---
tags: [roblox, workflow, vfx, tower-defense, projectile, testing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/effects/particle-emitters
  - https://create.roblox.com/docs/effects/trails
  - https://create.roblox.com/docs/reference/engine/classes/TweenService
  - https://create.roblox.com/docs/performance-optimization/improve
  - https://create.roblox.com/docs/accessibility
---
# Workflow - Build and Verify a Roblox Projectile Visual

## Goal

Build a readable toy-room projectile and confirmed splash effect that follows the server's result, remains clear on lower-end devices, and does not imply damage before the server resolves it.

## Tools

- [[Toy Room Block Lobber Projectile and Splash Readability]]
- [[Server-Owned Projectile Simulation and Client Presentation]]
- [[Tower Defense Attack Effects and Status Rules]] and [[Toy Room TD Test Matrix]]
- Studio low/high editor quality, target device profiles, Server & Clients, and Developer Console
- [[Workflow - Build a Layered Roblox VFX Asset]] and [[VFX Performance Budgets and Cleanup]]

## Steps

1. **Read the event contract.** Identify server launch, blocker/miss, confirmed enemy impact, splash, expiry, and cancellation messages. **Done when:** each visual state is tied to a server event/state and no client contact drives damage.
2. **Block out the projectile body.** Make one chunky painted-block silhouette with the current guide's starting scale and no gameplay collision. **Done when:** the block reads as the Block Lobber shot and does not obscure an enemy at normal camera zoom.
3. **Add the travel trail.** Set two attachments, Trail lifetime, width, transparency, and enable/clear behavior from the guide. **Done when:** the trail follows travel, vanishes at terminal state, and pooled shots leave no old segment.
4. **Add the contact flash and flecks.** Use one-shot `ParticleEmitter:Emit()` effects with bounded lifetime/count. **Done when:** the impact reads in one glance without hiding enemy silhouettes or creating a false hit before server impact.
5. **Add the splash ring.** Align it to the chosen impact surface and tween diameter to twice the server-selected radius. **Done when:** its outer edge matches the configured radius and it appears only for a confirmed splash result.
6. **Reconcile states.** Handle late launch, accepted impact, blocker/miss, duplicate message, timeout, and round transition using attack/round IDs. **Done when:** stale cosmetics disappear and no visual state changes authoritative health/status.
7. **Create the lower-cost variant.** Remove flecks and motion while preserving contact and radius information. **Done when:** the reduced variant keeps enemy/path/impact readability and matches reduced-motion settings.
8. **Check device and quality levels.** Inspect low and high editor quality, phone dimensions, dense waves, and overlap with enemy health bars. **Done when:** screenshots and particle/overdraw/profile evidence are recorded for the named device/build.
9. **Verify radius and impact policies.** Use TD-VFX cases for radius match, wrong/late impact, overlapping attacks, and visual cleanup. **Done when:** each result matches the server attack log and the relevant planned cases are either evidenced or marked unrun.
10. **Tune and record.** Adjust one art variable at a time and preserve the final property values and removed alternatives. **Done when:** the asset manifest, target decision register, and test log identify the version, evidence, and remaining uncertainty.

## Quality checks

- Client visuals never determine whether an enemy was hit or splashed.
- Projectile, trail, flash, and ring have separate lifetimes and cleanup.
- Splash ring is driven by the server-selected impact center and radius.
- The full and reduced-motion variants keep enemies, path turns, HUD, and result states readable.
- Particle, trail, transparency, and screen coverage are inspected at intended quality/device profiles.
- Starting values remain labeled as untested until a run log provides evidence.

## Pitfalls

- Drawing the splash ring on every projectile contact, including misses or blockers.
- Letting a long bright line cover several enemies during the shot arc.
- Measuring a particle/mesh effect by its artwork size but using a different server radius.
- Leaving Trail enabled or stale pooled segments between attacks.
- Adding smoke and particles until the target count is hidden.
- Treating graphic-quality or desktop captures as proof the phone version is readable.

## Lessons from tests

**Back:** [[Workflow Index]]
