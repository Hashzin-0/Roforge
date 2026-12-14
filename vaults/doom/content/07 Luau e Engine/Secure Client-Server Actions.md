---
tags: [roblox, security, remotes, anti-cheat]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/physics/network-ownership
  - https://create.roblox.com/docs/reference/engine/classes/Players
---
# Secure Client-Server Actions

Assume exploiters can control their client, alter local code and state, and send arbitrary remote arguments. Security comes from server-side validation and sensible consequences, not from hiding a RemoteEvent or obfuscating client code. [Secure the client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

## Validate every request

For each client request, check:

1. **Type and shape:** Are arguments the expected types? Are tables bounded and limited to allowed fields?
2. **Permission:** Does this player own the item, have the ability equipped, or meet the unlock requirement?
3. **State:** Is the player alive, in the correct round, and not already performing a conflicting action?
4. **Range and line of sight:** Is the target plausibly close enough? Do a server-side check where relevant.
5. **Rate:** Is the action within a server-controlled cooldown or request budget?
6. **Outcome:** Compute currency, damage, rewards, and inventory changes on the server.

These checks follow Roblox's boundary guidance: validate type, value, context, and rate for client-triggered actions. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

## Example: purchase request

The client should send a stable product identifier. The server looks up the price in its own catalog, confirms the player can afford it, then atomically updates server-owned currency and inventory. Do not let the client choose a price or send its new balance. Keep the UI optimistic only for reversible presentation; wait for the server's accepted result before showing a completed purchase. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

```lua
PurchaseRequest.OnServerEvent:Connect(function(player, itemId)
	if typeof(itemId) ~= "string" or #itemId > 40 then return end
	local item = Catalog[itemId]
	if not item then return end
	if not canPurchase(player, item) then return end
	grantPurchase(player, item) -- server owns price, deduction, and grant
end)
```

This is a pattern sketch, not a complete economy implementation. Network-owned physics and `Touched` signals also need server plausibility checks because client-owned parts can report manipulated motion or contacts. [Network ownership](https://create.roblox.com/docs/physics/network-ownership)

Moderation requests need an additional server-side role check. A client request must not grant itself moderator status, choose an arbitrary punishment, or bypass a review rule. The server can authorize the operator and call `Players:BanAsync()`; the API cannot be called from a client. Use [[Workflow - Implement a Server-Authorized Ban Flow]] for the full case and failure path. [Players API reference](https://create.roblox.com/docs/reference/engine/classes/Players) · [Server-side detection](https://create.roblox.com/docs/scripting/security/server-side-detection)

Use [[Server-Side Cheat Detection Signals]] for server-side heuristics and response sequencing; evaluate Roblox's optional physics model in [[Server Authority Model and Prediction]]. Both supplement the type, permission, state, range, and rate checks in this note. For FPS shot cadence, request budgets, and shot IDs, see [[Combat Remote Rate Limits, Burst Control, and Shot Idempotency]]. See [[Remote Communication Patterns]] and [[Player Data Persistence Basics]].

**Back:** [[Roblox Engine and Luau Index]]
