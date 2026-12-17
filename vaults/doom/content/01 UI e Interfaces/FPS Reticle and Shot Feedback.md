---
tags: [roblox, ui, fps, hud, reticle, feedback]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/reference/engine/classes/Camera
---
# FPS Reticle and Shot Feedback

Keep the aim point stable, visible, and separate from the server's hit result. Avoid permanently placing opaque HUD panels behind the reticle. Use [[HUD Layout Recipes]] for the overall screen hierarchy and [[FPS Recoil Spread and Shot Contracts]] for shot authority.

## Define one visual state per gameplay fact

| State | Reticle treatment | Authority |
|---|---|---|
| Ready hip-fire | Small high-contrast shape with outer clearance | Local weapon/equip state |
| ADS | Use the weapon's sight alignment or compact aim indicator | Local ADS state |
| Moving / spread expanded | Add a bounded outer spread ring or gap | Local motion and weapon state, indicative only |
| Fire input accepted locally | Brief muzzle/shot response | Predicted cosmetic; may be corrected |
| Hit confirmed | Short hit marker with optional approved damage category | Server-confirmed impact only |
| Obstructed or rejected shot | No hit marker; show a subtle reload/ammo/error state if useful | Server result or known local state |
| Empty / reloading | Make remaining ammo and reload state clear beside the reticle | Server ammo/reload state |

Never display a hit marker or award feedback just because the local camera ray crossed a target. The server validates a shot and sends the accepted result; the client can keep the muzzle flash responsive while waiting. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

For the lower-right magazine/reserve layout and exact low, empty, pending reload, accepted reload, rejection, and stale-response states, see [[FPS Ammo Reload and Weapon State HUD Recipes]]. The target's ammo/reload rules remain a separate choice.

Correlate each response to the original shot and life so a delayed result cannot update a new life or overwrite the currently equipped weapon's HUD. See [[FPS Shot Acknowledgments and Feedback Reconciliation]] and its [[Workflow - Reconcile FPS Shot Feedback]].

## Readability and input checks

- Test reticle scale at phone, desktop, and console safe areas. Keep primary weapon information near the lower-right HUD region and reserve the center for aim. [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design)
- Use shape, stroke, icon, and text in addition to color for hit, team, and status differences. Do not make red/green hue the only signal. [Accessibility guidelines](https://create.roblox.com/docs/production/publishing/accessibility)
- Keep motion short and optional. Respect reduced motion for camera kick, spread pulse, and hit flash; preserve the hit fact with a static shape/state.
- Check contrast against light sky, dark interiors, and muzzle/VFX flashes. Do not rely on a single fixed reticle color for every background.
- Record whether weapon sights, reticle, camera ray, and muzzle line up at hip and ADS distances. A visual alignment pass does not establish server hit validation.

**Back:** [[UI Index]]
