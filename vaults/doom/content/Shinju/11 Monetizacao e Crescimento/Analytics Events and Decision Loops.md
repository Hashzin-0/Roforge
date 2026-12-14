---
tags: [roblox, business, analytics, events, measurement]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/analytics
  - https://create.roblox.com/docs/production/analytics/event-types
  - https://create.roblox.com/docs/production/analytics/retention
  - https://create.roblox.com/docs/reference/engine/classes/AnalyticsService
  - https://create.roblox.com/docs/cloud-services/data-stores/right-to-be-forgotten
---
> [!tip] Updated guide: [[Growth and Discovery Guide (2026)]]
# Analytics Events and Decision Loops

Analytics is useful when it answers a design or operations question. Roblox's event dashboards cover economy, funnel, and custom events through AnalyticsService; retention cohorts and other dashboard measures provide additional context. [Analytics](https://create.roblox.com/docs/production/analytics) · [Event types](https://create.roblox.com/docs/production/analytics/event-types)

## Decide what to measure

| Question | Useful event or measure |
|---|---|
| Where do players stop during onboarding? | Ordered funnel steps with stable names |
| Which sources and sinks move soft currency? | Economy events recorded after a successful grant or spend |
| Do players use an upgrade after buying it? | Custom events for purchase, equip, and use |
| Did new players return after a change? | D1/D7/D30 retention cohorts and a release annotation |
| Does a menu change help more players start a round? | Funnel entry, completion, and first-round start |

Create an event dictionary before adding instrumentation. For each event, record its question, trigger, event name, fields, server/client source, and expected count. Reuse stable names and dimensions; do not create a new event name for every item or class if one event plus a field can answer the same question.

## Build a reliable measurement loop

1. **Question:** Write one decision the data should help make.
2. **Hypothesis:** State the expected player behavior and why a change should improve it.
3. **Instrumentation:** Choose an economy, funnel, or custom event; define exact trigger conditions and fields.
4. **Baseline:** Capture the current measure and the release or cohort window.
5. **Implementation:** Emit events only when the corresponding action succeeds. For currency, record after the authoritative server grant or spend; rejected requests should not appear as completed transactions.
6. **Review:** Inspect event counts and funnels, then compare retention or play behavior for appropriate cohorts.
7. **Decision:** Keep, revise, or revert the change. Record the result and the next question.

Roblox documents daily event request limits and dashboard retention windows; the values can change. Check the current [event type limits](https://create.roblox.com/docs/production/analytics/event-types) during implementation. Dashboards can take time to populate, so first use Studio's local correctness checks and the Creator Dashboard's event view as documented.

## Data quality and privacy

- Use consistent event and currency names; define whether a value is a delta or a balance.
- Do not count an attempted purchase as a completed purchase.
- Keep server authority for economy and reward events.
- Avoid collecting personal or sensitive information in custom fields.
- Verify that every field has bounded, useful values; unbounded IDs or timestamps can fragment reports.
- Compare like cohorts and account for update dates, platform mix, and acquisition source.
- When evaluating Home Recommendations, separate the organically RFY-acquired cohort from other acquisition sources; total DAU or all-source retention is not the same measure. See [[Current Roblox Discovery and Chart Signals]] for current cohort definitions and dashboard paths. [Discovery FAQ](https://create.roblox.com/docs/discovery-faq)

Keep custom analytics fields minimal and bounded. Include analytics datasets, event identifiers, caches, and external exports in the data inventory when they can be tied to a player. For Roblox DataStore keys, follow [[Player Data Inventory and Removal]], map supported static patterns to [[Roblox Data Store Right to Be Forgotten Templates]], and use the approved request process; deleting a primary profile does not remove other systems automatically.

See [[Currency and Virtual Economy]], [[Quests, Dailies, and Season Passes]], [[Retention and Ethical Progression Design]], and [[Workflow - Prototype a Tower Defense Round]].

**Back:** [[Business Index]]

