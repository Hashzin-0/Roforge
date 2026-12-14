---
tags: [roblox, camera, game-feel, accessibility, reduced-motion]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/workspace/camera
  - https://create.roblox.com/docs/reference/engine/classes/Camera
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/reference/engine/classes/GuiService
  - https://create.roblox.com/docs/production/publishing/vr-guidelines
---
# Screen Shake and Camera Motion with Accessibility Controls

Camera response should reinforce a nearby event without making aiming, navigation, or reading difficult. Roblox gives each client its own `Workspace.CurrentCamera`. The default camera scripts write `Camera.CFrame`; setting `CameraType` to `Scriptable` overrides that behavior and requires the game to control the camera. Avoid taking over the whole camera only to add a small effect. [Camera](https://create.roblox.com/docs/workspace/camera) · [Camera API](https://create.roblox.com/docs/reference/engine/classes/Camera)

## Use a small, local response

- Add a brief offset at impact, explosion, landing, or large environmental event.
- Scale strength by event importance and distance; keep ordinary hits subtle.
- Compose shake into the active camera update, then return to the base camera pose. Do not accumulate offsets frame after frame.
- Keep reticle, target identity, and intended movement readable during the effect.
- Use alternate feedback—small UI movement, VFX, sound, or haptic—if camera movement is reduced.

## Respect reduced motion

Roblox's `GuiService.ReducedMotionEnabled` maps to the player's Reduce Motion setting. The official accessibility guidance demonstrates reducing or removing UI tween motion when this is enabled. Apply the same preference to optional camera shake as an experience-level design choice, and provide a separate intensity or off setting if the game has strong camera effects. [Accessibility guidelines](https://create.roblox.com/docs/production/publishing/accessibility) · [GuiService](https://create.roblox.com/docs/reference/engine/classes/GuiService)

Test camera effects in first- and third-person, on touch and gamepad, and in any VR mode supported by the experience. Roblox's VR comfort guidelines describe camera movement as a potential source of discomfort; avoid forced smooth rotation and strong shake in VR. [VR guidelines](https://create.roblox.com/docs/production/publishing/vr-guidelines)

See [[Feedback Checklist for Input Actions Rewards and Errors]] and [[UI Motion and Tween Recipes]]. Values for frequency, duration, and strength require playtesting in the target camera; no universal safe shake value is prescribed here.

**Back:** [[Game Feel and Polish Index]]
