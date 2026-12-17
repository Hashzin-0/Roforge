---
tags: [roblox, game-systems, moderation, bans, security]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/Players
  - https://create.roblox.com/docs/reference/engine/classes/BanHistoryPages
  - https://create.roblox.com/docs/players
  - https://create.roblox.com/docs/production/bans
---
# Roblox Ban API and Moderation Lifecycle

Roblox offers three ways to manage experience bans: the Creator Hub Bans dashboard, the server-side `Players` API, and Open Cloud user-restriction endpoints. Pick one interface for each action and preserve a clear record of the scope, reason, and outcome. [Users and players](https://create.roblox.com/docs/players) · [Bans dashboard](https://create.roblox.com/docs/production/bans)

## Enable and call the engine API

`Players.BanningEnabled` enables `BanAsync()`, `UnbanAsync()`, and `GetBanHistoryAsync()`. It is a Studio place property and cannot be set from developer Luau. `BanAsync()` and `UnbanAsync()` must run on the experience server. A client call fails. Wrap yielding backend calls in `pcall()` and handle service failures; bans use a backend API that can be throttled. [Players reference](https://create.roblox.com/docs/reference/engine/classes/Players)

`BanAsync(config)` accepts required `UserIds`, `Duration`, `DisplayReason`, and `PrivateReason` fields. `UserIds` can contain up to 50 IDs, but a one-user action is easier to review. `Duration` is integer seconds; `-1` means permanent, while zero and other negative values are invalid. `DisplayReason` is at most 400 characters and Roblox filters it. `PrivateReason` is at most 1,000 characters, is not filtered, and is returned through ban history. Keep it factual and minimal; do not treat an unfiltered field as a place for raw chat or sensitive personal information. [Players reference](https://create.roblox.com/docs/reference/engine/classes/Players)

By default, a ban applies to the whole universe and to suspected alternate accounts. Set `ApplyToUniverse = false` for a place-level restriction, with a documented exception: a ban called in the universe's start place effectively excludes the user from the experience. Set `ExcludeAltAccounts = true` to opt out of suspected-alt propagation. `ApplyDeviceBlock = true` adds a 24-hour block for a currently connected user's device; current support is Windows and macOS desktops, not mobile or console. It does not ban every account that has used that device. [Players reference](https://create.roblox.com/docs/reference/engine/classes/Players) · [Users and players](https://create.roblox.com/docs/players)

The ban takes effect across the selected place or universe and evicts affected users from live servers. The reason displayed in the join error modal comes from `DisplayReason`. See [[Ban Policy, User Messages, and Appeals]] for rule and appeal requirements.

## History and reversals

`GetBanHistoryAsync(userId)` returns a `BanHistoryPages` object with ban and unban history for that user in the universe. Use the `Pages` methods to inspect pages and protect the call against failure. Roblox explicitly says this method succeeds only on production servers, not clients or Studio; therefore, Studio tests cannot prove history retrieval. History can inform a documented escalation policy, but do not automatically turn one signal into a permanent ban. [Players reference](https://create.roblox.com/docs/reference/engine/classes/Players) · [BanHistoryPages](https://create.roblox.com/docs/reference/engine/classes/BanHistoryPages)

`UnbanAsync()` accepts user IDs and a scope. Unbanning does not erase the user's ban history. If `ApplyDeviceBlock` was used, call `Players:UnbanAsync()` to remove the active device block too; unbanning through another path does not lift that device block. Check the scope carefully so an appeal decision does not remove a broader restriction accidentally. [Players reference](https://create.roblox.com/docs/reference/engine/classes/Players) · [Bans dashboard](https://create.roblox.com/docs/production/bans)

Roblox says the API can be exercised in Studio/team testing, but such test bans do not apply to production. Because history retrieval is production-only, label the history path unverified until an authorized isolated production test exists. This research note ran no API calls and changed no place settings.

See [[Open Cloud User Restrictions for Roblox Moderation]], [[Proportionate Moderation Consequences]], [[Workflow - Implement a Server-Authorized Ban Flow]], and [[Workflow - Review a Ban Appeal and Reverse a Restriction]].

**Back:** [[Game Systems Index]]
