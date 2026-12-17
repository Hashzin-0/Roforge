---
tags: [roblox, workflow, tycoon, economy, plot-ownership, testing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/game-design/core-loops
  - https://create.roblox.com/docs/production/analytics/retention
  - https://create.roblox.com/docs/production/game-design/balance-virtual-economies
  - https://create.roblox.com/docs/production/game-design/monetization-foundations
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/production/analytics/custom-events
  - https://create.roblox.com/docs/studio/testing-modes
---
# Workflow - Build and Verify a Roblox Tycoon

## Goal

Build one clear plot-claim, production, collection, purchase, and upgrade loop. Verify economy, ownership, persistence, social permissions, offers, and device access. Use [[Tycoons]] and [[Tycoon Test Matrix]]. Rates and prices stay proposed until playtested.

## Tools

- Roblox Studio server/client, multi-client, device, and data-test-version setup
- [[Tycoons]], [[Tycoon Test Matrix]], and [[Currency and Virtual Economy]]
- [[Player Data Persistence Basics]], [[Session Locking and Shutdown Saves]], and [[Workflow - Migrate a Roblox Player Profile Safely]]
- [[Shops and Purchase Handling]], [[Secure Client-Server Actions]]
- [[Analytics Events and Decision Loops]], Output, economy ledger, screenshots, and target decision register

## Steps

1. **Choose the tycoon format.** Select incremental, business, park/city, idle, co-op, or visitor competition; define one first-session outcome. **Done when:** the loop and open ownership/social policies are recorded.
2. **Define plot identity.** Choose PlotId, owner UserId, PlotGeneration, claim/release rules, profile load, rejoin, and failed-load behavior. **Done when:** simultaneous claims and stale owner events have an explicit server result.
3. **Draw the build chain.** List one producer, collector, currency, three purchases, one upgrade, prerequisites, and how each purchase changes play. **Done when:** no button lacks a purpose, cost, requirement, output, or lock state.
4. **Calculate sources and sinks.** Estimate first-session earnings, collection cap, costs, rate change, upgrade value, and rebirth boundary. **Done when:** a balance sheet distinguishes measured values from test hypotheses.
5. **Write server action contracts.** Specify owner checks, action IDs, price source, prerequisites, purchase commit, production, collection, co-owner permissions, and reward dedupe. **Done when:** no client field can set currency, build ownership, production rate, or receipt grant.
6. **Choose persistence scope.** Define durable profile fields versus active plot/session state, schema revision, save points, session lock, shutdown recovery, and test data. **Done when:** load/save/release order and failure recovery are documented.
7. **Block out plot and screens.** Place claim entry, producer, collector, purchase cues, visitor route, HUD, catalog, upgrade/rebirth, and results. **Done when:** a new player sees the next step and visitors cannot block owner controls.
8. **Build the first complete loop.** Implement claim, produce, collect, buy, upgrade, save, leave, rejoin, and cleanup. **Done when:** every action has a pending/accepted/rejected state and one server-owned result.
9. **Run TYCOON cases and device checks.** Test simultaneous claims, duplicates, insufficient funds, disconnect, guest permissions, mobile/controller, and shorter/longer pacing. **Done when:** each result includes build revision, test mode, evidence, and unresolved issue; no unrun case is marked passed.
10. **Review products and analytics.** Check offers, currency sources/sinks, paid enhancements, rebirth, return funnel, and published analytics. **Done when:** descriptions are accurate, any competitive effect is disclosed, and one recorded metric answers each product question.

## Quality checks

- One owner and plot generation control every build button and producer.
- Purchase and production use server catalog/state; duplicates cannot spend or grant twice.
- Currency sources, sinks, capacity, overflow, and first-session progression are documented.
- Load failure never creates an ambiguous or partially owned plot.
- Rebirth shows exact loss/preserve rules and is idempotent.
- Co-owner, visitor, and owner permissions are distinct.
- Touch, mouse/keyboard, and controller can claim, build, collect, and read state.
- Rates and prices are measured or labeled hypotheses; custom analytics remain unrun until a published test.

## Pitfalls

- Trusting client-proposed owner, price, output, purchase, visitor action, or rebirth.
- Restoring a saved plot before the profile and schema are valid.
- Releasing a plot while an old producer/task can still mutate its next owner.
- Adding offline earnings without caps, timestamps, repeated-join tests, and a readable return summary.
- Inflating prices before checking source/sink rates and expected new-player earnings.
- Offering boosts without showing their exact effect or competitive consequence.
- Allowing a visitor to trigger a button intended for the plot owner.
- Treating Studio custom analytics or live DataStore access as a safe proof environment.

## Lessons from tests

**Back:** [[Workflow Index]]

