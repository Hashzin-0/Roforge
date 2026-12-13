---
tags: [roblox, game-feel, feedback, checklist]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/game-design/ui-ux-design
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/audio
  - https://create.roblox.com/docs/input/gamepad
  - https://create.roblox.com/docs/reference/engine/classes/HapticEffect
  - https://create.roblox.com/docs/reference/engine/classes/HapticService
---
# Feedback Checklist for Input, Actions, Rewards, and Errors

For every player-facing event, define what happened, what the player should notice, and how the experience confirms it. Use a strong primary cue, then add audio, motion, or haptics when they help. Roblox's UI/UX guidance describes size, contrast, proximity, and movement as ways to draw attention. Accessibility guidance recommends sufficient text contrast and not relying on color or sound alone. [UI and UX design](https://create.roblox.com/docs/production/game-design/ui-ux-design) · [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

| Event | Confirm visually | Optional secondary cue | Failure case |
|---|---|---|---|
| Input pressed / button selected | Pressed, selected, or disabled state changes clearly | Short UI sound or controller haptic | No visible change, especially when action is unavailable |
| Core action starts | Animation, projectile, placement preview, or state marker | Sound/haptic at action start | Cue plays although the server rejected the action |
| Hit or interaction succeeds | Target reaction, hit marker, progress/state update | Impact audio, small camera response, supported haptic | Effect suggests damage or reward before confirmation |
| Reward earned | Icon/name and amount; persistent wallet or inventory updates | Short sound, animation, optional reveal | Ambiguous amount, duplicate count, or color-only rarity cue |
| Error or blocked action | Explain cause and the next available action | Quiet error cue | Generic red flash with no explanation or repeated noisy alert |
| Milestone / round state | New state, progress, and next goal are visible | Stinger, celebration, brief effect | Player misses why the state changed or what to do next |

## Event contract

For each event, record the trigger, authoritative state change, visual message, audio cue, haptic/camera effect, duration, priority, and fallback for another input mode. Separate an attempted action from a confirmed result. A client may play a local button-press cue immediately, but currency, purchases, damage, and progression feedback must follow validated game state. [Audio](https://create.roblox.com/docs/audio)

For new vibration feedback, Roblox documents `HapticEffect`; `HapticService` is deprecated and has been superseded. Check device support and keep haptic output optional because not all devices have the same motors. [HapticEffect](https://create.roblox.com/docs/reference/engine/classes/HapticEffect) · [HapticService](https://create.roblox.com/docs/reference/engine/classes/HapticService)

## Readability pass

- Test keyboard/mouse, touch, and gamepad input when supported.
- Do not make color or audio the only indication of state.
- Ensure one cue does not drown out another during combat or reward bursts.
- Respect reduced-motion preferences and allow players to lower audio or haptic intensity where the experience provides controls.
- Confirm the event remains understandable when sound is muted and effects are reduced.

See [[Screen Shake and Camera Motion with Accessibility Controls]], [[Hit-Stop Impact Timing and Combat Readability]], [[Number Pop-Ups and Reward Reveals]], and [[Workflow - Polish a Gameplay Feedback Event]].

**Back:** [[Game Feel and Polish Index]]
