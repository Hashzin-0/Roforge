---
tags: [roblox, analytics, fps, tower-defense, target-build]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/analytics/custom-events
  - https://create.roblox.com/docs/production/analytics/funnel-events
  - https://create.roblox.com/docs/production/analytics/event-types
  - https://create.roblox.com/docs/production/analytics/custom-fields
  - https://create.roblox.com/docs/production/analytics/analytics-dashboard
---
# FPS and Tower Defense Analytics Event Plan

Start from a decision the team needs to make, then log the smallest server-confirmed event set that can answer it. Roblox custom events support in-game behavior metrics, allow up to 100 event names and three custom fields, and only send from server code in published experiences. Studio analytics events cannot validate a local test build; use [[Roblox Playtest and Tuning Run Log Template]] for those runs. [Custom events](https://create.roblox.com/docs/production/analytics/custom-events) · [Event types](https://create.roblox.com/docs/production/analytics/event-types)

## FPS event set

| Event/funnel | Log after | Value or fields | Question answered |
|---|---|---|---|
| FPS onboarding funnel | Server confirms menu entry, valid loadout, deploy, first accepted combat action, and first result | Ordered steps; bounded ModeId/MapId only where supported | Where do new players stop before completing one match? |
| fps_loadout_choice | Server accepts selected loadout | Custom field WeaponRole; optional OperatorRole | Are players finding and using each starter option? |
| fps_match_result | Server commits a result | Custom fields Mode, Map, Outcome | Which tested mode/map combination has quits or losses that need review? |
| fps_combat_summary | At match end, batch one player-match summary | Numeric value can be accepted-hit ratio or another single chosen metric; fields WeaponRole, Mode, Outcome | Does weapon use correlate with confirmed combat outcomes? |
| fps_death_summary | At result/round cleanup, batch deaths by cause bucket | Value = count; fields Mode, Map, CauseBucket | Which match segment creates repeated deaths or frustrating exits? |

Choose one value definition per event. Do not send one analytics event for every frame or shot; batch summaries at a meaningful boundary and compare them with playtest evidence. A proposed field should have a bounded set of values, such as weapon role rather than user-entered text.

## Tower-defense event set

| Event/funnel | Log after | Value or fields | Question answered |
|---|---|---|---|
| TD onboarding funnel | Server confirms board read/first tower/first wave/first upgrade or deliberate skip | Ordered steps; bounded tutorial version | Which required action blocks first-wave completion? |
| td_tower_action | Server accepts a placement or upgrade | Fields TowerRole, Action, WaveBand | Which role or upgrade is used at each stage? |
| td_wave_completion | Server confirms a wave clear | Value = clear duration; fields WaveBand, Result, TowerStrategyBand | Where does the pacing curve or strategy change? |
| td_leak_summary | At wave end, batch leak count | Value = leak count; fields WaveBand, ObjectiveState | Which wave creates unexplained objective loss? |
| td_round_result | Server commits win/loss/exit | Value = highest wave reached; fields Result, Map, TutorialComplete | How often do new players reach the intended mid/late game? |

Use broad wave bands as additional fields only when it helps compare groups; avoid a different event name for every wave or tower. Roblox recommends custom fields for dimensions because event names have a tighter cardinality limit. [Custom fields](https://create.roblox.com/docs/production/analytics/custom-fields)

## Privacy, limits, and review

- Log only game-state fields needed to answer the design question. Do not send usernames, free text, secrets, or unrelated player data.
- Emit after the authoritative server operation succeeds; attempted purchases, unaccepted shots, or client-only placement previews are not successful outcomes.
- Keep event names stable, fields categorical and bounded, and volume within current platform rate limits. Review the current analytics event documentation before implementing because limits can change.
- Events may take time to aggregate into dashboards. Use the View Events tooling for published-game validation and do not treat missing Studio events as a bug.
- Pair analytics with direct qualitative playtests and device/network evidence; a metric shows where behavior changes, not why.

See [[Analytics Events and Decision Loops]], [[Current Roblox Discovery and Chart Signals]], [[FPS Port Test Matrix]], [[Toy Room TD Test Matrix]], and [[Roblox Playtest and Tuning Run Log Template]].

**Back:** [[Business Index]]
