---
tags: [game-feel, input, haptics, ias, guide, deepwork]
verified: 2026-12-09
confidence: high
---

# Input Action System and HapticEffect Guide (2026)

> [!info] DeepWork Verification
> Checked against official Roblox Creator Documentation (`create.roblox.com`) on 2026-12-09. Confidence: **High** (primary engine documentation).

## 1. Input Action System (IAS)
IAS supersedes legacy `ContextActionService` with a data-driven, cross-platform instance hierarchy:

```text
InputContext (state/mode container: Gameplay, Menu, Vehicle)
 └── InputAction (abstract mechanic: Sprint, Dash, PrimaryAttack)
      ├── InputBinding (Keyboard / Mouse)
      ├── InputBinding (Gamepad)
      └── InputBinding (Touch UI)
```

### Core Instances
- **`InputContext`**: Groups actions for a gameplay state. Enable, disable, or prioritize contexts cleanly when switching between combat, menus, or spectator mode.
- **`InputAction`**: Defines the action's semantic value type via `Enum.InputActionType`:
  - `Bool` (jump, attack, dash)
  - `Direction1D` (throttle, zoom)
  - `Direction2D` (movement, camera)
  - `Direction3D` (flight/vehicle)
  - `ViewportPosition` (pointer/cursor)
  - Exposes `PreferredBinding` so HUD prompts automatically match the player's active device.
- **`InputBinding`**: Binds hardware keys/buttons/touch elements to the parent `InputAction`. Supports `ClampMagnitudeToOne` to prevent faster diagonal movement.

### Activation Requirement
In Explorer, select `Workspace` and set **`PlayerScriptsUseInputActionSystem`** to `Enabled`.

## 2. `HapticEffect` API
Supersedes `HapticService` with waveform-based tactile feedback for supported gamepads (Xbox, PlayStation, Quest Touch) and mobile devices (iOS/Android).

- **Properties:**
  - `Type` (`Enum.HapticEffectType`): `UIClick`, `UIHover`, `UINotification`, `GameplayExplosion`, `GameplayCollision`, `Custom`
  - `Looped`: boolean for sustained rumble
  - `Position` & `Radius`: spatial attenuation relative to input device
- **Methods:** `Play()`, `Stop()`, `GetWaveformKeys()`, `SetWaveformKeys()`

```luau
local effect = Instance.new("HapticEffect")
effect.Type = Enum.HapticEffectType.GameplayCollision
effect.Looped = false
effect.Parent = workspace

effect:Play()
```

## Game Feel Pairing Rules
- Pair heavy combat impacts with: **hit-stop** + **directional camera kick** + **`HapticEffect` (`GameplayCollision` / `GameplayExplosion`)** + **low-end SFX punch**.
- Always expose a player setting toggle to disable/scale haptics and screen shake for accessibility.

## Related Notes
- [[Game Feel and Polish Index]]
- [[Feedback Checklist for Input Actions Rewards and Errors]]
- [[Screen Shake and Camera Motion with Accessibility Controls]]
