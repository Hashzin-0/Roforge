---
tags: [roblox, ui, input, cross-platform, fps, tower-defense]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/input/gamepad
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/reference/engine/classes/UserInputService
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/production/publishing/console-guidelines
---
# Target Input Mapping for FPS TD and Collection UI

Map each action to a semantic command first, then bind keyboard/mouse, touch, and controller to that command. Roblox recommends the Input Action System for cross-platform actions and common gamepad schemas; its documentation also calls out detecting PreferredInput and testing with Controller Emulator. The mappings below are proposed for the target builds and need in-game verification. [Gamepad input](https://create.roblox.com/docs/input/gamepad)

## FPS action map

| Action | Keyboard/mouse proposal | Touch proposal | Gamepad proposal |
|---|---|---|---|
| Move | WASD | Left virtual movement control | Left thumbstick |
| Look | Mouse movement | Drag in camera region | Right thumbstick |
| Fire | Left mouse button | Large fire button clear of camera/look region | Right trigger as primary action |
| Aim / ADS, if the selected weapon supports it | Right mouse button; choose hold or toggle in settings | Separate aim control | Left trigger; choose hold or toggle in settings |
| Reload | R | Dedicated reload button | Secondary face/shoulder binding chosen in the project's control schema |
| Interact | E or contextual UI button | Contextual action button | Accept action |
| Scoreboard/menu | Tab or named menu control | Visible HUD/menu button | Menu/view action with a visible close/back path |
| Operator/loadout/deploy | UI selection and primary action; operator is cosmetic-only or ability-bearing by explicit mode decision | Large selection/action targets | Focus navigation, accept, and back |

Keep aim/look and fire regions separate on touch. Do not show an aim action for weapons that do not use it; bind prompts to the player's active input device rather than hard-coding one glyph.
For first-person camera mode, sight alignment, ADS FOV, and reduced-motion behavior, see [[ADS Input and FOV Transitions for Roblox FPS]] and [[Workflow - Build and Verify FPS Camera and Weapon Feel]].

## Tower-defense action map

| Action | Keyboard/mouse proposal | Touch proposal | Gamepad proposal |
|---|---|---|---|
| Pan/inspect board | Middle-mouse drag; wheel zoom; `Home` recenter | Two-finger pan/pinch; visible recenter control | Right thumbstick pan; shoulder-button zoom; `Y` recenter |
| Choose tower | Click catalog card | Tap catalog card | Focus card and accept |
| Place/cancel preview | Click valid pad / right-click cancel | Tap pad / visible cancel button | Accept on valid pad / back to cancel |
| Rotate preview, if needed | R | Rotate button | Secondary binding with visible hint |
| Select placed tower | Click tower | Tap tower | Focus/select through a clear selectable path |
| Upgrade/change target | Inspector controls | Inspector buttons | Focus controls, accept, and back |
| Start/skip wave, if allowed | Explicit HUD button | Explicit HUD button | Focused primary action |

Never require a precise mouse hover to read range or enemy information. Ensure cancellation remains available while the placement ghost is active.

For the proposed 100-stud board camera, gesture conflict rules, safe-area ray coordinates, bounds, and recenter behavior, see [[Toy Room TD Camera and Placement Input]] and [[Workflow - Implement and Verify the Toy Room TD Camera]]. These bindings are proposals; all device cases remain planned and unrun.

## Shop, pet index, and settings

- Tabs move horizontally on controller; content cards move vertically; every tab, card, toggle, slider, modal, and close action is reachable and focused.
- Touch uses a visible back/close control and a target layout that does not put critical actions under the system safe area or keyboard.
- Sliders support discrete focus increments; toggles expose on/off state in text or icon as well as color.
- Shop purchase, pet equip, and settings changes show pending and accepted/rejected state; focus returns to a useful control after closing a modal.
- Refresh keyboard/controller labels when input changes. UserInputService exposes PreferredInput and methods for controller button images/labels; verify current behavior in Studio and use the active input schema. [UserInputService](https://create.roblox.com/docs/reference/engine/classes/UserInputService)

## Cross-device verification

1. Start with keyboard/mouse and complete each target's core actions.
2. Repeat on touch with the device profile and safe areas enabled.
3. Repeat on Controller Emulator with every focus direction, accept, cancel, and secondary action.
4. Switch input device during a session and check that prompts update without resetting game state.
5. Turn on reduced motion and larger text preferences; confirm essential actions remain visible.

Use [[Gamepad and Console UI Navigation]], [[Workflow - Verify Gamepad UI Navigation]], [[Workflow - Self-Check a Roblox Build]], and the target test matrices. [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design) · [Console guidelines](https://create.roblox.com/docs/production/publishing/console-guidelines)

**Back:** [[UI Index]]
