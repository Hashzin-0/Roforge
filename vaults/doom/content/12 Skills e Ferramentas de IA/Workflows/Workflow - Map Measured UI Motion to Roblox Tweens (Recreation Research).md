---
tags: [workflow, research, ui, animation, tween]
updated: 2026-11-03
sources:
  - https://create.roblox.com/docs/reference/engine/classes/TweenService
  - https://create.roblox.com/docs/reference/engine/datatypes/TweenInfo
  - https://create.roblox.com/docs/reference/engine/enums/EasingStyle
  - https://create.roblox.com/docs/reference/engine/enums/EasingDirection
  - https://create.roblox.com/docs/ui/animation
  - https://create.roblox.com/docs/reference/engine/classes/NumberValue
  - https://github.com/Roblox/otter/blob/main/modules/otter/src/spring.lua
  - [[Reference Breakdown - Christmas Shop With Cookie Tap Reveal]]
---
# Workflow - Map Measured UI Motion to Roblox Tweens

**Goal:** convert measured UI start, peak, settle and hold cues to TweenInfo phases. Source clip measurements are from the linked Christmas-shop breakdown (854x480, 29 fps); all Roblox API facts below are **doc-checked**, not engine-tested. Easing picks are proposals from Roblox's documented curve descriptions.

## Measured cue to Roblox values

All TweenInfo rows use `(time, style, direction, repeatCount=0, reverses=false, delayTime=0)`. Valid enum names and constructor fields are doc-checked; measured cue values remain measurements from the linked note.

| Measured shape | Exact Roblox mapping | Evidence |
|---|---|---|
| Hard cut, frame 33→34 (6.10–6.14s) | Set property to target directly; no tween | doc-checked; source measured |
| Pop-in, 9 frames / 0.31s; bbox 147x128→175x187px | `TweenInfo.new(0.31, Enum.EasingStyle.Cubic, Enum.EasingDirection.Out, 0, false, 0)`; target peak bbox above | doc-checked; source measured |
| Settle, 0.21s; peak→161x172px | `TweenInfo.new(0.21, Enum.EasingStyle.Sine, Enum.EasingDirection.Out, 0, false, 0)` | doc-checked; source measured |
| Hold, 0.44s | No tween; retain settled value | doc-checked; source measured |
| One-frame squash, 1/29s = 0.03448s | Explicit scale target; `TweenInfo.new(1/29, Enum.EasingStyle.Linear, Enum.EasingDirection.Out, 0, false, 0)` | doc-checked; timing measured; squash amount unmeasured |
| Rebound, 4–6 frames | Explicit target; proposed `TweenInfo.new(4/29, Enum.EasingStyle.Sine, Enum.EasingDirection.Out, 0, false, 0)` | doc-checked; timing measured; choose exact duration from frames |
| Counter kick, 4 frames total | Two phases `TweenInfo.new(2/29, Enum.EasingStyle.Quad, Enum.EasingDirection.Out, 0, false, 0)` then `TweenInfo.new(2/29, Enum.EasingStyle.Sine, Enum.EasingDirection.Out, 0, false, 0)`; offsets unmeasured | doc-checked; timing measured |
| Count intervals accelerate | Discrete gaps `0.69, 0.55, 0.45, 0.38, 0.38, 0.38s`; do not tween the count | doc-checked; source measured |
| Crumb buildup per tap | Increment discrete crumb state once per accepted count change | doc-checked; source measured |
| Ray fade, 3.41s (6.35–9.76s) | `TweenInfo.new(3.41, Enum.EasingStyle.Sine, Enum.EasingDirection.Out, 0, false, 0)` on measured opacity/intensity; pixel values unmeasured | doc-checked; duration measured |
| White flash, 2 frames / 0.06897s | `TweenInfo.new(2/29, Enum.EasingStyle.Linear, Enum.EasingDirection.Out, 0, false, 0)` to clear after the measured hold | doc-checked; timing measured |
| Slight overshoot, Back example | `TweenInfo.new(0.31, Enum.EasingStyle.Back, Enum.EasingDirection.Out, 0, false, 0)`; Roblox describes slight overshoot; peak size is not configurable | doc-checked; illustrative mapping |
| Repeated elastic overshoot | `TweenInfo.new(0.31, Enum.EasingStyle.Elastic, Enum.EasingDirection.Out, 0, false, 0)`; documented repeated overshoots, not a measured source match | doc-checked; illustrative mapping |
| End bounces | `TweenInfo.new(0.31, Enum.EasingStyle.Bounce, Enum.EasingDirection.Out, 0, false, 0)`; documented multiple bounces near the end | doc-checked; illustrative mapping |
| Critically damped follow | `TweenService:SmoothDamp(current, target, velocity, 0.21, nil, dt)`; carry returned velocity into next call | doc-checked; API example, not source-match tested |
| Spring-module overshoot | Otter options `dampingRatio=0.7, frequency=2`; source defines ratio `<1` underdamped and frequency in Hz | doc-checked source; values illustrative |

`TweenInfo.new()` defaults are `1s, Quad, Out, 0, false, 0`; specify all fields when reproducing measured timing. `GetValue(alpha, style, direction)` returns the engine curve sample, but the docs do not publish numeric samples. `Back` overshoot size is not an exposed parameter. `SmoothDamp` is critically damped; Otter spring options use damping ratio and frequency (defaults ratio `1`, frequency `1` in source). `NumberValue.Value` is tweenable and `Changed(value)` supplies the new number for a rounded display counter.

## Steps
1. Record source frame rate and mark start, peak, settle and hold frames; seconds = frame delta / fps.
2. Measure each property bound; label unmeasured targets explicitly.
3. Choose a doc-described easing curve, or split into explicit phases where an exact overshoot is measured.
4. For a future engine comparison, sample `GetValue` at `0, 0.25, 0.5, 0.75, 1` for each candidate style/direction; not run here.

**Quality checks:** one tween owns a property at a time; compare duration and peak separately; keep count changes discrete when the source ticks.

**Pitfalls:** enum descriptions are qualitative; exact source easing cannot be inferred from curve names. `SmoothDamp` is not an authored oscillating spring.

**Lessons from tests:** none run; doc-checked only.

**Back:** [[Workflow Index]]
