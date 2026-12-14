---
tags: [workflow, roblox, game-feel, feedback, accessibility]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/game-design/ui-ux-design
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/input/gamepad
  - https://create.roblox.com/docs/audio
---
# Workflow - Polish a Gameplay Feedback Event

## Goal

Give one important player event clear, timed visual and optional audio/haptic feedback that remains readable across input modes and accessibility preferences.

## Tools

- Roblox Studio test scene and target gameplay event
- Existing UI, animation, VFX, camera, and audio systems
- Keyboard/mouse, touch, and gamepad inputs as applicable
- Reduced Motion player preference and device/emulator checks

## Steps

1. Name the event, its trigger, and the authoritative state change. **Done when:** attempted and confirmed outcomes are distinct and testable.
2. Choose one primary visual cue and one optional secondary cue. **Done when:** the player can tell what happened from a single normal playthrough.
3. Align animation markers, VFX, sound, camera, or haptic timing with the event. **Done when:** secondary cues reinforce the same event without implying a false result.
4. Add fallback behavior for muted audio, unsupported haptics, and `GuiService.ReducedMotionEnabled`. **Done when:** the event remains understandable with optional effects reduced or absent.
5. Test at gameplay distance, on each supported input mode and a small screen. **Done when:** the event is readable without blocking aim, movement, or primary UI.
6. Capture the result and revise any competing or redundant cue. **Done when:** event, device, preference, and final visual/audio observation are recorded.

## Quality checks

- The feedback matches server-confirmed state where the outcome affects progress or combat.
- Text, symbols, shape, and color provide a combined signal when needed.
- Motion and sound are adjustable or can be reduced without losing the meaning.
- Audio and haptics do not overwhelm important effects or other players' actions.

## Pitfalls

- Playing a reward/hit cue before the server accepts the result.
- Using repeated camera shake or screen flashes for routine events.
- Making audio, haptics, or color the only way to understand a change.
- Leaving tween/camera state stuck when a transition is interrupted.

See [[Feedback Checklist for Input Actions Rewards and Errors]], [[Game Feel and Polish Index]], and [[Gamepad and Console UI Navigation]].

## Lessons from tests


**Back:** [[Workflow Index]]
