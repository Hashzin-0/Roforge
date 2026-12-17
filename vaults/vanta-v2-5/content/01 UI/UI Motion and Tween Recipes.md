---
tags: [roblox, ui, motion, tween]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/ui/animation
  - https://create.roblox.com/docs/production/publishing/accessibility
---
# UI Motion and Tween Recipes

Use motion to explain state: a panel enters, a button presses, or a reward appears. It should not delay input or obscure important information. `TweenService:Create()` can interpolate GUI properties with a `TweenInfo`; easing style and direction shape the motion. [UI animation/tweens](https://create.roblox.com/docs/ui/animation)

## Starting timings

These are design defaults to tune in playtests:

- Button press scale: 0.06–0.10 s, then return over 0.10–0.14 s.
- Tab underline or selection color: 0.12–0.18 s, `Quad Out`.
- Small tooltip/toast: 0.16–0.22 s fade/slide.
- Modal open: 0.18–0.24 s `Cubic Out`; close in 0.12–0.18 s.
- Reward reveal: 0.18 s entrance, brief pause, then enable the next action. Do not make repeated reveals slow.

## Build pattern

Create one tween per object/property transition, cancel or replace the old tween when a new state arrives, and update the final state even if the animation is interrupted. Avoid many simultaneous tweens fighting over the same property. Chain dependent tweens through `Completed` rather than guessing a delay. [UI animation/tweens](https://create.roblox.com/docs/ui/animation)

Respect `GuiService.ReducedMotionEnabled`. A simple fallback is `TweenInfo.new(0, ...)` so the object snaps to its target; a fade-only transition is another option. Apply `GuiService.PreferredTransparency` to decorative/translucent backgrounds so players who prefer opaque UI get higher readability. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

See [[UI Component Kit]] and [[Game Feel and Polish Index]].

**Back:** [[UI Index]]
