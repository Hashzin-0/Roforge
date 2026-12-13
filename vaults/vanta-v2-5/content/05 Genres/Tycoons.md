---
tags: [roblox, genre, tycoon, economy, plots, progression]
updated: 2026-11-01
sources:
  - https://www.roblox.com/games/69184822/Theme-Park-Tycoon-2
  - https://create.roblox.com/docs/production/game-design/core-loops
  - https://create.roblox.com/docs/production/analytics/retention
  - https://create.roblox.com/docs/production/game-design/balance-virtual-economies
  - https://create.roblox.com/docs/production/game-design/monetization-foundations
  - https://create.roblox.com/docs/production/game-design/contextual-purchases
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/input
  - https://create.roblox.com/docs/reference/engine/classes/GuiButton
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/production/analytics/custom-events
  - https://create.roblox.com/docs/production/analytics/economy-events
---
# Tycoons

A tycoon turns ownership and production into a visible build loop: **claim a plot → activate a producer → collect or sell output → buy an expansion → make the next goal visible → visit, reset, or expand again**. Roblox's retention guidance uses managing a business, balancing resources, and competing with other users as a tycoon example. Its core-loop model separates minute-to-minute actions, repeated actions, and progression; design all three before multiplying buttons or currencies. [Retention](https://create.roblox.com/docs/production/analytics/retention) · [Core loops](https://create.roblox.com/docs/production/game-design/core-loops)

## Plot and player lifecycle

This is a proposed state map:

| State | Server-owned data | Player-facing result |
|---|---|---|
| Lobby / unclaimed | Available PlotId list, player profile status | Show claim action, theme, and whether plots are available |
| Claiming / loading | Player UserId, PlotId, PlotGeneration, loaded profile revision | Pending state; no second claim or build action |
| Owned / building | Owner, build IDs, unlock prerequisites, currency, producer state | Show next build, cost, progress, and owner controls |
| Visiting | Visitor/owner identities, permission flags, active interactions | Clear visitor path; visitors cannot use owner-only buttons |
| Saving / release | Final profile revision, server session owner, plot generation | Explain save/leave behavior and return destination |
| Rejoin / recovery | Valid saved profile and course/plot schema revision | Rebuild owned state once or show recoverable load failure |
| Rebirth / reset | Reset request ID, eligible state, preserved fields, reset generation | Preview lost and kept progress; explicit confirm |
| Cleanup | Released plot and retired generation-scoped models/tasks | Claim returns to available state without stale ownership |

**Claim proposal:** the server grants one plot to one eligible player using a single active claim transaction. Store both PlotId and an incrementing PlotGeneration; every build, button, producer, and visitor permission checks the generation and owner. A stale event from a previous owner cannot grant an item or alter a newly claimed plot. On departure, save durable state, clear plot instances and tasks, then release ownership. If loading fails, do not assign a partially restored plot; show retry or safe lobby state.

**Rejoin proposal:** restore permanent build unlocks and saved layout from the profile. Decide explicitly whether producer output continues while offline. The simplest first build pauses production while the owner is away. If offline earnings are added, calculate them on the server with a documented cap, display the earned interval, and test clock changes, repeated joins, server changes, and duplicate collection. Treat the exact idle rate and cap as balance values, not a platform feature.

**Shared plot proposal:** default to owner-only building and spending. Add co-owner roles only after defining allowed actions, spend limits, removal, owner departure, and rollback. Visitors may see the tycoon and use explicitly public interactions, but never change owner inventory, buy a build, or trigger a reset through an unvalidated client request.

## Production and economy contract

Start with one soft currency, one producer, one collector/sell point, three visible build purchases, and one useful upgrade. Give each purchase a clear prerequisite, cost, change in output or capability, and visible result. Example chain:

| Step | Player action | Server result |
|---|---|---|
| 1. Claim | Request one open plot | Assign owner and generation; load saved progress |
| 2. Produce | Activate a basic machine or business | Start a server-owned production cycle |
| 3. Collect | Collect eligible output | Add only calculated output; enforce capacity and collection identity |
| 4. Reinvest | Buy a named next build | Validate ownership, prerequisites, price, and balance; deduct and create once |
| 5. Expand | Add an upgrade or new producer | Update rates/unlocks and show the changed system |
| 6. Reset / rebirth | Confirm a late-game reset | Apply the written reset/preserve list and award one reset identity |

Track currency sources and sinks before tuning. Sources might be production, customers, quests, or milestones; sinks might be machines, upgrades, decorations, and event items. Roblox's economy guide recommends planning resource flows, estimating content impact, tracking use, and providing sinks. Measure a new player's realistic earnings instead of deriving prices from top players. [Balance virtual economies](https://create.roblox.com/docs/production/game-design/balance-virtual-economies) · [Economy events](https://create.roblox.com/docs/production/analytics/economy-events)

For each product, define formula inputs, production interval, storage limit, overflow behavior, and rounding. Have the server compute accepted income from the game state; clients may animate belts, cash pops, or customers but do not author currency. When an upgrade changes rate, show before/after values. If a producer is passive, make its contribution visible and provide a useful active decision so progress is not only waiting.

**Rebirth proposal:** do not add rebirth before the base build chain works. Define exactly what resets (plot builds, cash, unlocks), what persists (cosmetics, badges, account-bound unlocks), what bonus is granted, and why another cycle feels different. Show this before confirmation. Make the reset idempotent and reject stale or duplicate requests.

## Map layout, screens, and input

Keep each plot's owner identity, build stations, producer chain, visitor route, and boundary easy to read. Put a visible next purchase near its relevant world object. Separate visitor circulation from machines and owner-only interactions. Use a landmark for each growth area and show locked steps as understandable goals without making the whole plot noisy. Use [[Genre-Specific Map Flow Patterns]] and [[Workflow - Greybox and Validate a Roblox Map]] to test scale and flow.

| Screen / surface | Essential information | Check |
|---|---|---|
| Plot claim | Available plot, theme, claim status, loading/error | No duplicate claim; safe fallback if load fails |
| Tycoon HUD | Cash, production rate, pending output/capacity, next purchase, plot owner | Currency uses clear short numbers and updates after server confirmation |
| In-world build button | Name, cost, requirement, owner, pending/locked/owned state | Reachable at the object; visitor cannot spend owner currency |
| Build catalog | Categories, prices, prerequisites, owned and locked items | Search/tab focus and touch targets work |
| Upgrade / rebirth | Current versus next rate, cost, reset/preserve list, confirmation | No hidden reset or unexplained stat |
| Visit / social screen | Owner, public actions, return/teleport option, co-op roles | Visitors can leave without blocking owner controls |
| Results / loading | Saved revision, income summary, award and retry state | No duplicate grant after reconnect or failed load |

Use shared action mappings for claim, interact, build, collect, and menu across touch, desktop, and gamepad. Give on-screen buttons enough room and preserve focus/safe areas. Roblox supports mouse/keyboard, touch, and gamepad and provides the Input Action System; GuiButton.Activated works across multiple UI inputs. [Input](https://create.roblox.com/docs/input) · [GuiButton](https://create.roblox.com/docs/reference/engine/classes/GuiButton)

Keep prices and requirements readable, state labels independent of color, contrast strong, and key feedback visible without sound. Check preferred text size, reduced motion, and preferred transparency. A purchase prompt should occur at a safe interaction point and should not block a required build action. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility) · [Contextual purchases](https://create.roblox.com/docs/production/game-design/contextual-purchases)

## Formats, pacing, and social play

- **Incremental plot builder:** active purchases and a visible chain of unlocks; balance wait time with meaningful movement or collection.
- **Business/restaurant tycoon:** production is connected to customers, staffing, service, or pricing; test guest movement and queue clarity.
- **Park/city builder:** larger-scale layout and expression; use a clear visitor route and explain how new areas affect production.
- **Idle production tycoon:** offline output is a major feature; define its cap, save, return summary, and anti-duplication contract.
- **Co-op shared plot:** build roles and spending permissions are explicit; show the owner and every collaborator's authority.
- **Visitor competition:** compare score or efficiency without letting visitors alter another player's plot.

For a first loop, test claim → first production → collect → first upgrade in a short session; do not set a universal two-minute requirement. Compare new and returning players, and measure time to first useful action, first purchase, capacity blockage, affordability, idle time, plot visit, and return. Roblox onboarding guidance recommends measuring funnel completion, while retention measures return behavior in D1/D7/D30 cohorts. Use both to find friction and test one cost/rate change at a time. [Onboarding](https://create.roblox.com/docs/production/game-design/onboarding) · [Retention](https://create.roblox.com/docs/production/analytics/retention)

## Progression, monetization, analytics, and feel

Offer expression through plot themes, decoration, machine skins, customer styles, signs, trails, or emotes. Convenience or production boosts are enhancement items: describe their exact effect and duration and consider their impact on a shared leaderboard or competition. Keep the base build loop understandable and playable without a purchase. Roblox's monetization guidance emphasizes clear item purpose and truthful descriptions; see [[Shops and Purchase Handling]], [[Passes Developer Products Subscriptions and Creator Rewards]], and [[Retention and Ethical Progression Design]]. [Monetization foundations](https://create.roblox.com/docs/production/game-design/monetization-foundations)

Potential server-confirmed signals: plot claimed/released, build unlocked, purchase accepted/rejected, production collected, capacity overflow, upgrade, rebirth, visitor action, session duration, and return. Group actions into stable names with bounded fields such as build ID, plot theme, currency source/sink, device, and cohort. Do not log every production tick. Custom events are server-only and published-game only, so verify their payloads and dashboards in an eligible published test. [Custom events](https://create.roblox.com/docs/production/analytics/custom-events)

Make construction feel tangible: reveal the new machine or business immediately, show the income change, animate output toward the collector, and give a quick collect response. Keep effects readable with low-graphics and reduced-motion settings; never let an animation imply currency before the server confirms it.

## Persistence and authority

The server validates plot ownership, purchase ID, prerequisites, catalog price, balance, build generation, production calculation, collection, rebirth, and persistent reward. Client prompts are requests, never proof of permission or payment. Roblox's security guidance requires server validation of client-triggered actions. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

Persist durable player-owned values such as currency, unlocked builds, selected theme, and reset count through a versioned server profile. Load before claiming the restored plot; save accepted changes and release only after commit policy is clear. DataStoreService stores data between sessions and is server-only. Studio API access can touch the same data as live players, so future persistence tests need a separate test version. [Data stores](https://create.roblox.com/docs/cloud-services/data-stores)

See [[Player Data Persistence Basics]], [[Profile Schema Versioning and Migration for Roblox]], [[Session Locking and Shutdown Saves]], [[Currency and Virtual Economy]], and [[Workflow - Implement a Server-Authoritative Shop]].

## Build links

- Core economy/progression: [[Currency and Virtual Economy]], [[Upgrades and Rebirth Progression]]
- Data and ownership: [[Player Data Persistence Basics]], [[Session Locking and Shutdown Saves]], [[Secure Client-Server Actions]]
- Shop/monetization: [[Shops and Purchase Handling]], [[Retention and Ethical Progression Design]]
- Product measurement: [[Analytics Events and Decision Loops]], [[Lobbies and Matchmaking]]
- Workflow: [[Workflow - Build and Verify a Roblox Tycoon]]
- Planned cases: [[Tycoon Test Matrix]]

## Public game-page example

The creator-authored [Theme Park Tycoon 2 Roblox page](https://www.roblox.com/games/69184822/Theme-Park-Tycoon-2), checked 2026-11-01, describes giving each player a plot to build with friends, construct rides and custom roller coasters, and decorate from a large scenery catalog. This public description foregrounds player-authored construction and social visits. **Design inference:** it is a useful example of letting players make the product space itself, but the listing does not establish the game's exact production, guest simulation, or economy rules. Do not infer those hidden systems from the description.

**Back:** [[Genres Index]]

