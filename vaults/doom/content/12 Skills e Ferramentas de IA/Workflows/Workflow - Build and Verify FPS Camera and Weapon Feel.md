---
tags: [workflow, roblox, fps, camera, weapon, testing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/workspace/camera
  - https://create.roblox.com/docs/players/tools
  - https://create.roblox.com/docs/reference/engine/classes/RunService/BindToRenderStep
  - https://create.roblox.com/docs/reference/engine/classes/ContextActionService
  - https://create.roblox.com/docs/production/publishing/accessibility
---
# Workflow - Build and Verify FPS Camera and Weapon Feel

## Goal

Build a responsive, readable first-person camera and weapon presentation while keeping hit validation and damage server-authoritative.

## Tools

- Roblox default camera settings and one equipped `Tool`
- Client input and cosmetic controller; server-owned weapon configuration and shot validation
- [[Roblox Camera Modes and Field of View]], [[FPS Viewmodel and First-Person Visibility]], [[ADS Input and FOV Transitions for Roblox FPS]]
- [[FPS Recoil Spread and Shot Contracts]], [[FPS Reticle and Shot Feedback]], [[FPS Camera and Weapon Feel Test Matrix]]

## Steps

1. **Choose the camera owner.** Start with Roblox `LockFirstPerson` and its default camera. Use `Scriptable` only if the design needs fully custom movement. **Done when:** one client camera path owns look, focus, and field of view.
2. **Align the Tool.** Set `Handle`, `Tool.Grip`, sight, and muzzle attachments. Compare the reticle, sight, and ray/muzzle line at normal and close wall distance. **Done when:** idle and firing views are readable and do not imply an impossible shot through cover.
3. **Add an optional viewmodel only if needed.** Keep it client-only, bounded to the local camera, and cosmetic. Align it after the camera update using a short render binding; clean the binding on unequip and respawn. **Done when:** it follows without jitter or lingering callbacks and server weapon state remains separate.
4. **Bind ADS across inputs.** Use one semantic aim action for mouse, controller, and touch; handle Begin, End, and Cancel and refresh prompts on input-device changes. **Done when:** every input mode can aim and release without getting stuck.
5. **Tune ADS camera behavior.** Choose a tested FOV and transition duration; preserve the actual hip-fire baseline. Check portrait/landscape, sensitivity, and reduce/disable tween motion when `GuiService.ReducedMotionEnabled` is true. **Done when:** ADS frames the sight and remains comfortable across devices and settings.
6. **Add cosmetic recoil and server-owned spread.** Predict local camera/weapon kick, but let the server select weapon data, validate cadence and origin, resolve the shot, and confirm the hit. For an optional Server Authority candidate, use [[Server Authority Camera State and FPS Aim]] and keep camera input separate from hit authority. **Done when:** a rejected shot cannot produce damage, score, or a confirmed marker.
7. **Wire animation markers.** Use named markers such as `Muzzle`, `MagOut`, and `MagIn` for local cosmetic timing; keep ammo, reload completion, and hit authority in the server weapon state. **Done when:** interrupting an animation cannot grant ammo, damage, or a second fire event.
8. **Wire reticle states.** Connect ammo, reload, ADS, provisional firing, and confirmed hit states to separate readable UI states; correlate server results with the original shot/life/weapon. **Done when:** the reticle never treats a local guess as server-confirmed damage and a stale response cannot overwrite the current life or weapon HUD. See [[Workflow - Reconcile FPS Shot Feedback]].
9. **Run the matrix and log measurements.** Cover input changes, latency, obstruction, respawn, FOV/aspect, reduced motion, reticle contrast, and server rejection paths. **Done when:** each case in [[FPS Camera and Weapon Feel Test Matrix]] has a result, evidence, build revision, or explicit unrun status.

## Quality checks

- Roblox default camera ownership is preserved unless a custom camera is required.
- Viewmodel, local visibility, ADS, recoil, and tweens clean up after death and unequip.
- User input preferences and reduced-motion choice are respected.
- Server validation, not reticle/VFX prediction, decides ammo, hits, damage, and score.
- Values described as hypotheses are replaced only by recorded measurements.

## Pitfalls

- Replacing `CameraType` with `Scriptable` for a small FOV or recoil effect.
- Accumulating camera offsets each frame or forgetting to unbind a render callback.
- Sending every camera frame to the server instead of one bounded shot request.
- Hiding authoritative Tool state behind a client-only visual clone.
- Showing hit-confirmation UI on a local-only ray or leaving ADS FOV active after respawn.

## Lessons from tests


**Back:** [[Workflow Index]]
