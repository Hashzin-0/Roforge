---
tags: [roblox, game-systems, badges, achievements, progression]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/publishing/badges
  - https://create.roblox.com/docs/reference/engine/classes/BadgeService
  - https://create.roblox.com/docs/production/game-design/core-loops
---
# Badges and Achievements

Roblox badges are platform-profile awards. An in-game achievement is the game's own progress state, unlock condition, reward, and UI. Use both only when they serve a clear goal: save achievement completion in the player's profile and treat `BadgeService` as the optional platform-facing award layer. Do not make a badge API query the only record that a player earned a currency reward. Roblox users can remove a badge from their profile and could then receive it again. [Badges](https://create.roblox.com/docs/production/publishing/badges) · [BadgeService](https://create.roblox.com/docs/reference/engine/classes/BadgeService)

## Define the achievement

For each achievement, record a stable internal key, player-facing name and requirement, authoritative server event, threshold, repeat rule, optional in-game reward, optional badge ID, and completion feedback. Keep secret goals understandable after they unlock; never make an optional badge a required purchase gate.

The server owns the evidence. Examples include a completed round result, a verified collection threshold, or a server-confirmed first-time tutorial completion. A client request may ask to display progress, but it cannot assert that the achievement is complete. See [[Secure Client-Server Actions]] and [[Roblox Data Model and Core Services]].

## Create platform badges

Create the badge under the experience's Creator Dashboard and record its ID in the asset/content manifest. Roblox's current guide recommends a 512×512 icon template; upload crops it to a circle, so keep the subject and any text inside the circular safe area. As of 2026-11-01, the guide lists up to five free badges per experience in a 24-hour GMT period and 100 Robux for each additional badge in that period. Verify current creation terms before budgeting. [Badges](https://create.roblox.com/docs/production/publishing/badges)

## Award from the server

`BadgeService:AwardBadgeAsync(userId, badgeId)` returns a boolean and yields. A successful award requires the player to be connected, the badge to be enabled, the award to run from a server Script, and the badge to belong to the current experience. Check `IsEnabled` through `GetBadgeInfoAsync()` and protect both API calls with `pcall()`. The older `AwardBadge()` method is deprecated. [BadgeService](https://create.roblox.com/docs/reference/engine/classes/BadgeService)

```lua
local BadgeService = game:GetService("BadgeService")

local function awardPlatformBadge(player, badgeId)
	local infoOk, badgeInfo = pcall(function()
		return BadgeService:GetBadgeInfoAsync(badgeId)
	end)
	if not infoOk or not badgeInfo.IsEnabled then
		return false
	end

	local callOk, awarded = pcall(function()
		return BadgeService:AwardBadgeAsync(player.UserId, badgeId)
	end)
	return callOk and awarded == true
end
```

Gate gameplay rewards with the durable profile's own stable achievement key and an idempotent grant. Then send the platform badge award separately. If that call fails, keep the achievement state and retry safely while the player is connected; do not grant the in-game reward again. For read-only badge displays, use `UserHasBadgeAsync()` or batch checks within current API limits. See [[Workflow - Create and Award a Roblox Badge]].

**Back:** [[Game Systems Index]]
