---
tags: [roblox, business, retention, progression, onboarding]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/analytics/retention
  - https://create.roblox.com/docs/production/game-design/onboarding
  - https://create.roblox.com/docs/production/game-design/monetization-foundations
  - https://create.roblox.com/docs/discovery
---
# Retention and Ethical Progression Design

Retention is the share of a new-player cohort that returns after a defined interval. Roblox's dashboard reports D1, D7, and D30 retention against the cohort's first-play date; later values appear only after those days have passed. Compare equivalent cohorts and annotate major changes so a launch spike does not hide whether the experience improved. [Retention](https://create.roblox.com/docs/production/analytics/retention)

## Diagnose before adding content

1. Observe the first session. Record where new players hesitate, leave, or misunderstand the next action.
2. Check onboarding completion and early-session exits alongside D1 retention.
3. Form one testable hypothesis, such as "players leave before the first meaningful reward because the objective is unclear."
4. Change one major factor at a time: first objective, time to first payoff, session length, social connection, or performance.
5. Compare a new cohort with a similar earlier cohort, allowing the full measurement window to pass.
6. Keep the change only if it improves the intended behavior without harming clarity, fairness, or other key measures.

Roblox recommends identifying the repeated core actions and getting new players to the fun quickly. Teach the immediate goal in context, then add complexity when a player is ready. [Onboarding](https://create.roblox.com/docs/production/game-design/onboarding)

## Progression that earns repeat visits

- Give each session a near-term objective and a visible payoff.
- Let a short session still feel complete; do not require a long uninterrupted visit to avoid losing progress.
- Provide medium and long goals that expand choices rather than only increasing grind.
- Make returning players' next action legible from the lobby or first screen.
- Use events to add a reason to return, then preserve the value of the normal loop afterward.
- Treat crashes, load times, confusing controls, and poor mobile performance as retention problems.

These are design practices, not guaranteed retention targets. Set baselines from your own audience and game.

## Ethical monetization checks

Before release, ask a player who has not seen the offer to explain its price, duration, and benefit. Keep the main loop playable without paying, avoid hidden costs and deceptive scarcity, and do not pressure players with misleading loss framing. Roblox's current monetization guidance prohibits claims that an item is almost out of stock or only briefly available when that is untrue. [Monetization](https://create.roblox.com/docs/production/monetization) · [Monetization foundations](https://create.roblox.com/docs/production/game-design/monetization-foundations)

Roblox's RFY measures use an organically acquired cohort and include multiple engagement, retention, and monetization behaviors. Their relative influence can change; no single retention target guarantees recommendation reach. Use [[Current Roblox Discovery and Chart Signals]] for current signal groups, cohort definitions, impression changes, and official dashboard paths. [Discovery](https://create.roblox.com/docs/discovery) · [Discovery FAQ](https://create.roblox.com/docs/discovery-faq)

See [[Tutorials and Onboarding]], [[Analytics Events and Decision Loops]], [[Update Cadence LiveOps and Event Planning]], and [[Business Index]].

**Back:** [[Business Index]]

