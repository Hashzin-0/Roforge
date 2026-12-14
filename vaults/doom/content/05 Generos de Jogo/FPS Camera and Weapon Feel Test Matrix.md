---
tags: [roblox, genre, fps, camera, weapons, testing, matrix]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/workspace/camera
  - https://create.roblox.com/docs/reference/engine/classes/RunService/BindToRenderStep
  - https://create.roblox.com/docs/reference/engine/classes/ContextActionService
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/studio/testing-modes
---
# FPS Camera and Weapon Feel Test Matrix

These cases are **planned, not run**. Attach evidence to a named build using [[Roblox Playtest and Tuning Run Log Template]]. Test controlled weapons and targets. Do not report camera appearance as proof of server hit validity.

| Case | Setup/action | Expected result | Evidence |
|---|---|---|---|
| Camera mode | Start new player with `LockFirstPerson`, then respawn | Camera stays first-person; local body visibility is expected; equipped Tool remains visible | Mode, local view, Output |
| Tool alignment | Inspect idle/fire/reload at center and near cover | Sight/muzzle do not block reticle; weapon does not clip badly into view | Screenshots at hip and ADS |
| Camera ownership | Toggle menu, deploy, die, respawn, and return | One camera writer owns the state; no stuck CFrame, focus, or FOV | Client Output and transition capture |
| ADS bindings | Hold/release/cancel mouse, controller, and touch aim | Begin, End, and Cancel produce the configured hold/toggle behavior | Input mode, binding, state transitions |
| Device switch | Change PreferredInput during a match | Action prompts update without resetting weapon/round state | Before/after prompt captures |
| FOV and aspect | Compare hip/ADS on phone portrait, phone landscape, PC, and console | FOV and sight framing remain comfortable and legible | Viewport dimensions and FOV mode |
| Reduced motion | Enable Roblox Reduce Motion, then ADS/fire/get a hit | Optional FOV tween and camera kick reduce or disappear; essential state remains | Preference, capture, client state |
| Render-step cleanup | Equip/unequip rapidly and respawn during ADS | Callbacks/tweens are cleaned; no duplicate camera motion or render cost remains | Bind count, Output, profile snapshot |
| Shot rejection | Fire while obstructed, dead, reloading, empty, or with a forged target | Server rejects invalid state; no damage, score, or confirmed hit marker | Client/server logs and result state |
| Latency and spread | Fire under recorded network delay while stationary/moving/ADS | Accepted result matches server rules; provisional feedback corrects cleanly | RTT profile, shot IDs, hit/miss evidence |
| Reticle contrast | Test light sky, dark interior, VFX flash, and color-deficiency-friendly cues | Reticle and state icons remain identifiable without color alone | Captures and checklist |

For the broader match tests, see [[FPS Port Test Matrix]]. Use [[Workflow - Build and Verify FPS Camera and Weapon Feel]] to record measurements.

**Back:** [[Genres Index]]
