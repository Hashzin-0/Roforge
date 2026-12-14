---
tags: [roblox, game-systems, moderation, policy, appeals]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/players
  - https://create.roblox.com/docs/production/bans
  - https://create.roblox.com/docs/reference/engine/classes/Players
---
# Ban Policy, User Messages, and Appeals

Publish clear experience rules somewhere every player can reach. Rules must follow Roblox's Community Standards and Terms of Use, and enforcement should be fair and consistent. Roblox names discriminatory rules as a violation; it can moderate an experience when the rules or their enforcement violate Community Standards. [Users and players](https://create.roblox.com/docs/players)

## Explain the action to the player

`DisplayReason` appears in Roblox's filtered ban modal. Keep it short, neutral, and tied to a rule identifier or behavior category. Roblox permits general references to a platform, such as directing a player to a community page, but bans direct links and personal information such as a specific username or handle in this field. [Users and players](https://create.roblox.com/docs/players)

The API's `PrivateReason` is an unfiltered internal history field, not player-facing text. Use it for a concise factual summary and decision context. Do not paste raw messages or unnecessary personal information. The dashboard exposes public and private reasons to authorized experience managers, so write both as records that may be reviewed. [Players reference](https://create.roblox.com/docs/reference/engine/classes/Players) · [Bans dashboard](https://create.roblox.com/docs/production/bans)

## Make appeals possible

Roblox expects creators to provide a way for players to appeal. Players appeal to the creator; Roblox does not mediate ordinary creator-ban appeals, but may act if the rule or its enforcement violates Community Standards. State an accessible appeal route in the rules and, where appropriate, concise appeal guidance in the filtered ban message. Do not put direct URLs, handles, or personal details in the modal. [Users and players](https://create.roblox.com/docs/players)

Review appeals against the published rule, the specific evidence, scope, duration, and prior history. Record the reviewer, decision, and any correction. If the ban was wrong, use an authorized unban path; the ban history remains, which preserves the correction trail. See [[Workflow - Review a Ban Appeal and Reverse a Restriction]].

Use [[Roblox Moderation Case Record Template]] to record a decision without collecting unnecessary data, and [[Roblox Ban API and Moderation Lifecycle]] for API semantics.

**Back:** [[Game Systems Index]]
