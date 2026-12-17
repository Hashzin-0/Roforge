---
tags: [roblox, business, monetization, roblox-plus, pricing, accessibility, analytics, testing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/monetization/roblox-plus
  - https://create.roblox.com/docs/production/monetization/robux-transfers
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
  - https://create.roblox.com/docs/reference/engine/classes/Player
  - https://create.roblox.com/docs/production/monetization/developer-products
  - https://en.help.roblox.com/hc/en-us/articles/48510707796756-Sending-and-Receiving-Robux
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/studio/testing-modes
---
# Roblox Plus Offer Review Matrix

Planned review cases for [[Workflow - Promote Roblox Plus Offers Responsibly]]. No case has been run. Use test UI and safe test data only; do not purchase a subscription, use live Robux, alter production profiles, or imply that test telemetry is Creator Dashboard payout evidence. Recheck current Plus terms immediately before release. Capture build revision, device, price-information result, server subscription state, event names, and screenshots.

| ID | Setup and action | Expected result | Evidence to capture |
|---|---|---|---|
| PLUS-01 | Open the catalog as a non-subscriber with no price optimization test | Current listed price and exact reward are readable before the purchase prompt | Product info, UI capture, product ID |
| PLUS-02 | Open the catalog as an eligible Plus user in a supported test setup | UI displays the user-specific current price; no hard-coded undiscounted value replaces it | Price result and UI state |
| PLUS-03 | Enable price optimization for a test product | Personalized display query runs on the client as current Creator Hub requires; server reward remains catalog-owned | Client query, server catalog, displayed price |
| PLUS-04 | Fail or delay product info retrieval | UI does not show a stale personalized price or promise a charged amount it did not retrieve | Error state, displayed label, retry path |
| PLUS-05 | View the Creator Hub 100 Robux example in internal offer documentation | Team copy separates user payment, Roblox subsidy, creator earnings, and effective revenue share | Approved offer spec and source link |
| PLUS-06 | Cancel and later resubscribe in the program example or review copy | Date-stamped copy accurately describes discount reset; game logic does not hard-code a lifetime Plus tier | Document revision and current source date |
| PLUS-07 | Display a Plus signup offer to an existing subscriber | The experience does not claim the user is a new signup candidate; server state remains authoritative | `HasRobloxSubscription`, UI behavior |
| PLUS-08 | Close signup prompt without a subscription status change | No Plus-only benefit or confirmed-signup message is granted | Prompt close event, unchanged server property |
| PLUS-09 | Active subscription becomes server-confirmed after an eligible prompt | Only the configured optional game benefit is granted; status is not inferred from client click | Server property change, grant record |
| PLUS-10 | Subscription query or status property is unavailable | Keep the base game usable and do not claim an active subscriber-only entitlement | Failure result and fallback UI |
| PLUS-11 | Review signup acquisition copy for a new subscriber | Creator-side up-to-750 Robux incentive is not presented as player cash or guaranteed individual payout; free trial/paid timing is accurate | Copy review, source/date |
| PLUS-12 | Review a free-trial month against the current signup payout description | No payout is forecast before a paid subscription and Creator Dashboard confirmation | Eligibility note and dashboard boundary |
| PLUS-13 | Inspect paid private-server eligibility description | It identifies server owner time, 30-day window/top-five rule, 60-minute minimum, price basis, and current cap as dated | Source-backed design copy |
| PLUS-14 | Invite another Plus subscriber to the paid private server | In-game analytics does not count invitee time as owner's qualifying time | Event schema and ownership fields |
| PLUS-15 | Review a transfer revenue example of 100 Robux | Copy distinguishes 90 received by the user from 10 earned by the experience; only the creator's documented share is labeled DevEx eligible | UI/spec and transfer note link |
| PLUS-16 | Display a transfer opportunity for a non-eligible or rate-limited user | Roblox controls eligibility and prompt outcome; game gives no false success or perk without receipt | Platform prompt result and no reward |
| PLUS-17 | Review actual creator-reward reporting | Dashboard amounts are separate from in-game impressions, clicks, playtime, and estimates | Dashboard source and analytic definitions |
| PLUS-18 | Compare pre/post offer cohorts | Report correlation and sample window; do not claim the offer caused a change without a valid experiment | Analysis plan and limitations |
| PLUS-19 | Dismiss a Plus offer and continue the core game on touch, desktop, and controller | Dismissal works with each input method; normal progression remains available | Focus, device, screenshot |
| PLUS-20 | Review event properties for subscription, transfer, and product prompts | Events use minimal state and omit age, parental approval, raw balances, and unnecessary identity data | Schema and privacy review |
| PLUS-21 | Recheck all term values before a later release | Current discounts, payout timing, server thresholds, transfer share, and account rules either match sources or are updated | Date-stamped source review |
| PLUS-22 | Active Plus member detail query returns IsSubscribed true and IsOriginExperience true with StartTime | Optional origin/tenure presentation uses only the documented fields; any reward still requires server-confirmed HasRobloxSubscription | Redacted detail/property result, UI, grant trace |
| PLUS-23 | Active Plus member subscribed elsewhere or on the web | IsSubscribed may be active while IsOriginExperience is false and StartTime is withheld; no cross-experience date is inferred | Redacted fields, no fabricated tenure, UI |
| PLUS-24 | GetRobloxSubscriptionDetailsAsync returns StartTime nil | UI does not claim the player is new or inactive; base game and server membership status remain usable | Result shape, fallback state |
| PLUS-25 | Roblox Plus detail query fails or returns an unrecognized/malformed field | Treat origin/tenure as unknown; no benefit or signup attribution is granted from the error | Error class, server property, unchanged reward state |
| PLUS-26 | Client detail response is changed locally before a reward request | Server ignores the client-supplied IsSubscribed, IsOriginExperience, and StartTime and obtains any needed origin/tenure detail itself before checking HasRobloxSubscription | Remote payload, server decision, profile snapshot |
| PLUS-27 | Compare IsOriginExperience with Creator Dashboard signup earnings for a prompted subscriber | Do not claim a payout from origin flag or prompt attempt alone; only current eligible prompt path plus platform reporting establishes creator-side outcome | Prompt path, origin flag, dated dashboard evidence |
| PLUS-28 | Query GetRobloxSubscriptionDetailsAsync from a LocalPlayer example and a PlayerAdded server Script in an isolated build | Context behavior is recorded from the current API; client detail values remain display-only and any reward path uses a trusted server result | Script RunContext, returned-field presence, redacted trace |

All 28 PLUS cases remain planned/unrun. Creator Dashboard earnings and real platform eligibility can only be confirmed by current authorized program reporting, not by a local mock. Use [[Roblox Playtest and Tuning Run Log Template]] if a later isolated UI review is executed.

**Back:** [[Business Index]]
