---
tags: [roblox, audio, ui, tower-defense, toy-room, accessibility]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/GuiButton
  - https://create.roblox.com/docs/reference/engine/classes/GuiObject
  - https://create.roblox.com/docs/reference/engine/classes/GuiService
  - https://create.roblox.com/docs/audio/objects
  - https://create.roblox.com/docs/reference/engine/classes/AudioPlayer
  - https://create.roblox.com/docs/reference/engine/classes/AudioFader
  - https://create.roblox.com/docs/audio/assets
  - https://create.roblox.com/docs/scripting/events/remote
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/performance-optimization/microprofiler/tag-table
---
# Toy Room TD UI and Wave Feedback Audio

This is an untested proposal for menu, input, placement, upgrade, wave, and result sounds in [[Toy Room Tower Defense Target]]. It complements [[Toy Room TD Enemy Audio and Spatial Mix]] and [[Toy Room TD Tower Attack Audio Signatures and Layering]]. All target sounds, mix values, timings, and event IDs below are proposed; none were authored or tested.

## Input and confirmation rules

`GuiButton.Activated` is a client-side cross-platform event: it fires for desktop left-click release, touch release, and A/cross on a selected gamepad button. It is an input signal, not proof that a server action succeeded. `GuiObject.SelectionGained` and `SelectionLost` report gamepad focus changes; `GuiService.SelectedObject` can become `nil` when selection is offscreen. Use these events to provide consistent optional focus feedback, but keep UI selection, hover, and server results distinct. [GuiButton](https://create.roblox.com/docs/reference/engine/classes/GuiButton) · [GuiObject](https://create.roblox.com/docs/reference/engine/classes/GuiObject) · [GuiService](https://create.roblox.com/docs/reference/engine/classes/GuiService)

Use immediate visual pressed/pending feedback for state-changing controls. Do not make the local activation sound say “accepted.” Play the result cue only after the server confirms placement, upgrade, wave, reward, or result state. A locally focused tower card is only a selection/preview; it does not place a tower. Server validation remains authoritative for shared outcomes. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary) · [Remote events](https://create.roblox.com/docs/scripting/events/remote)

## Screen and event cue map

All UI cues use the modular **2D** route so they stay at a stable volume when the board camera pans or zooms. `AudioPlayer` streams connect by `Wire` to the player's output device; use a separate `UIFeedback` category for soft navigation and action results, and `UIAlerts` for wave/objective/result events. Keep volume settings independent from music and world combat sound where the options screen allows it. [Audio objects](https://create.roblox.com/docs/audio/objects) · [AudioFader](https://create.roblox.com/docs/reference/engine/classes/AudioFader)

| UI or game event | Authority | Proposed audio | Visual state that remains required |
|---|---|---|---|
| Panel/tab open or close | Local `Activated` plus local panel state | One soft, short UI transition cue; play once per real open/close, not for every card redraw | Active tab, panel title, and a visible back/close control |
| Gamepad focus change | Local `SelectionGained`; optional for keyboard focus if the selected input design supports it | Very quiet single tick; no hover audio by default. Rate-limit fast focus movement and never play a tick on both focus gain and activation for the same action | Clear selection outline/scale and readable focus path; focus must not depend on sound |
| Tower catalog select | Local card `Activated` | Optional light selection tick once when selected; no purchase/placement tone | Card highlight, price, tower preview, and cancel/close action |
| Placement preview | Local provisional pad/raycast state | Silent, including repeated invalid-pad preview changes | Valid/invalid ghost, pad highlight, and readable reason/action prompt |
| Placement accepted | Server-confirmed `PlacementAccepted` for the originating request | One soft plastic block-set click for the player who requested it | Tower appears once; pad state and currency match the server |
| Placement rejected | Server-confirmed `PlacementRejected` for that request | One quiet low wooden tap; suppress repeated/stale response cues | Show rejection reason such as occupied pad, insufficient currency, or invalid state; no charge or tower |
| Tower selected/deselected | Local inspector state | Optional soft selection tick; do not use an alert cue | Range, level, target mode, upgrade data, and selection focus |
| Upgrade accepted | Server-confirmed `UpgradeAccepted` | Short toy coin/clack blend once per accepted upgrade ID | Level, cost, currency, and next benefit update from accepted state |
| Upgrade rejected | Server-confirmed rejection for the request ID | Same restrained low feedback family as placement rejection; brief per-control debounce | Reason text, current level, and currency stay visible; no success flash |
| Intermission countdown | Server-authoritative wave/intermission generation | Silent for the 12-second timer by default; optional ticks only at 3, 2, 1 seconds, each once for the wave generation | Numeric timer and next-wave button remain visible |
| Wave start / boss arrival | Server `WaveStarted`/boss state | One short start cue. Combine boss-warning identity into this cue when both arrive together; do not stack two stingers | Wave number and “Boss” label/icon; spawn direction and objective stay visible |
| Wave clear and reward | Server `WaveCleared` plus the final aggregate reward | One short reward reveal/currency cue, not one coin sound per defeated enemy or per currency property update | Wave result, aggregate reward, and new currency balance |
| Wave fail / round win | Server terminal round result | One distinct result stinger that replaces separate clear/reward stingers on the terminal transition | Clear win/loss label, objective result, reward, and next/exit action |

For an enemy leak, use the accepted leak EventId and RoundId from [[Toy Room TD Leak and Objective Damage Feedback]]. Route one short cue for an isolated leak; coalesce only clustered repeat audio, keep the server health/count visible, and let terminal round failure outrank the leak cue.

For objective-zero failure, the single server ResultId replaces leak, wave-clear, and reward stingers for that transition. Keep the final health, leak count, wave, and currency in the result UI and show no clear-reward cue when the failed wave's clear grant is suppressed by [[Toy Room TD Objective Failure and Result Ordering]].

For lobby/session Start and the post-result action, local button activation may receive only neutral input feedback; any accepted transition cue waits for the server response and its RequestId/RoundId. Use [[Toy Room TD Lobby, Ready, and Session Lifecycle]] for the state and deduplication rules.

The target proposes a 12-second intermission, manual next-wave control, 20 coins plus 2 per defeated enemy at wave clear, and a 15-wave finale; those values in [[Toy Room Tower Defense Target]] remain untested. If the player starts early or the round changes, cancel the remaining countdown ticks. A server request ID plus round/wave generation should key accepted/rejected actions and alerts so duplicates, old results, or remounting the UI cannot replay a cue. [Remote events](https://create.roblox.com/docs/scripting/events/remote)

Do not produce a local success sound when a `GuiButton` is pressed for placement, upgrade, or start-wave. The sound belongs to the corresponding server confirmation; visual pending feedback may be immediate. On repeated activation, disable or visually mark the control as pending and retain server-side validation/rate limits. `GuiButton.Activated` supplies a `clickCount` for rapid consecutive activation, which can help suppress duplicate *local* click sounds, but it does not replace request IDs or server checks. [GuiButton](https://create.roblox.com/docs/reference/engine/classes/GuiButton) · [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

## Mix starting points and accessibility

All of these are untested AudioFader multipliers and event timings. Compare against the actual imported audio, then tune by device:

- Start with `UIFeedback` fader at **0.35** and `UIAlerts` at **0.8** relative to normalized source level. The exact settings must be tuned by ear and recorded; these numbers are not universal loudness values.
- Keep navigation/focus cues about **0.05–0.10 s**, placement/upgrade result ticks about **0.10–0.20 s**, and wave/result cues about **0.30–0.90 s**. Avoid long busy UI loops.
- Let `RoundWon/RoundFailed` outrank leak, boss/wave, accepted/rejected placement/upgrade, local button action, and optional focus/countdown ticks. Coalesce one wave-start plus boss-warning into one event. Interrupt or drop low-priority stale UI sounds; never play a belated tick after the player left the panel.
- Optional alert ducking: briefly lower the music fader to **0.65 for 0.35 s** on a boss, leak, or terminal result, then restore it smoothly. Do not duck for focus or routine button actions. This is a first comparison only; check that it does not make the mix pump during clustered leaks.
- UI alerts may be muted or reduced. Keep every critical event clear in text/icon/status and do not rely on sound or color alone. Roblox accessibility guidance warns that deaf or muted players can miss sound-only information. [Accessibility guidelines](https://create.roblox.com/docs/production/publishing/accessibility)
- Use Creator Store assets with free-to-use terms or sound with documented rights. Record asset ID, owner, source, target experience permission, and fallback in the manifest. [Audio assets](https://create.roblox.com/docs/audio/assets)
- During dense waves, UI one-shots should remain limited; Roblox's MicroProfiler recommends reducing the amount of sounds in active playback. Record active cue count and audio profile while all towers/enemies are active. [MicroProfiler](https://create.roblox.com/docs/performance-optimization/microprofiler/tag-table)

Use [[Toy Room TD HUD and Tower Panel Layout]] for screen composition and authoritative state labels. Pair it with [[Workflow - Build and Verify Toy Room TD UI and Wave Feedback Audio]], [[Target Input Mapping for FPS TD and Collection UI]], [[FPS and Tower Defense Target Feedback Events]], [[Toy Room TD Enemy Audio and Spatial Mix]], [[Toy Room TD Tower Attack Audio Signatures and Layering]], and the planned/unrun `TD-UI-AUDIO` cases in [[Toy Room TD Test Matrix]].

**Back:** [[Sound and Music Index]]
