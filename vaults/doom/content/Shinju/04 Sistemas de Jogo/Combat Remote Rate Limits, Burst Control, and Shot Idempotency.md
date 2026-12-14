---
tags: [roblox, game-systems, fps, remote-security, networking]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/scripting/events/remote
  - https://create.roblox.com/docs/reference/engine/classes/RemoteEvent
  - https://create.roblox.com/docs/performance-optimization/improve
---
# Combat Remote Rate Limits, Burst Control, and Shot Idempotency

Combat remotes need separate limits for the allowed weapon behavior, remote abuse, and per-request cost. Roblox's transport throttling does not define a weapon's fire rate or the game's maximum accepted shot rate. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary) · [Remote events](https://create.roblox.com/docs/scripting/events/remote)

## Three independent controls

1. **Weapon rule:** The server owns fire interval, magazine/ammo, reload, burst size, and live-round state. A client cannot raise the rate by sending more events. Roblox's combat guidance says to track the last fire time, ammo, and current player/weapon state on the server. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)
2. **Remote abuse/cost budget:** Apply a server-side per-player request budget before expensive ray validation, damage queries, or broadcasts. Roblox documents token bucket limiting: a capacity allows a short burst, and tokens refill at a fixed rate. Pick capacity and refill from the weapon's legitimate maximum plus measured headroom; the documentation gives an example pattern, not universal FPS values. Clear per-player bucket state on `PlayerRemoving`. [Rate limiting](https://create.roblox.com/docs/scripting/security/client-server-boundary)
3. **Payload and work bounds:** Keep the request schema compact. Derive the allowed ray count from the server's selected weapon and reject unexpected fields, types, non-finite numbers, invalid endpoints, or excess rays before doing per-ray work. Large table serialization, deserialization, cloning, and iteration can be expensive. [Remote argument limits](https://create.roblox.com/docs/scripting/events/remote) · [Performance guidance](https://create.roblox.com/docs/performance-optimization/improve)

Do not confuse Roblox's own client-to-server throttle with these rules. The current `RemoteEvent` reference documents an approximate ceiling of 500 client-to-server requests per second per client, shared across all instances of the same remote type. Roblox may change this transport limit, so recheck the reference when implementing. It is not a recommended game rate, an abuse budget, or a weapon fire rate. The remote guide says reliable `RemoteEvent`s preserve order, and excess messages above the throttle are processed later rather than dropped. The engine does not know whether a delayed message is still a valid trigger pull, whether a weapon is reloading, or whether a duplicate shot should change health. Keep gameplay checks on the server. [Delivery guarantees and throttling](https://create.roblox.com/docs/scripting/events/remote) · [RemoteEvent API](https://create.roblox.com/docs/reference/engine/classes/RemoteEvent)

## Request path

Use a cheap-to-expensive order:

1. Use the `player` supplied to `OnServerEvent`; never accept a client-selected shooter identity. Apply the player's remote abuse/cost budget before raycasts or other expensive work. [RemoteEvent API](https://create.roblox.com/docs/reference/engine/classes/RemoteEvent)
2. Check the small request envelope and fields. Accept only supported types, bounded identifiers, finite numeric values, and the exact expected ray count for this server-selected weapon. Do not iterate or raycast every entry in an arbitrary client array. Roblox's security guidance calls for type, structure, value, context, and rate checks; `math.isfinite()` rejects NaN and infinities. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)
3. Confirm the server's current match, life, character, selected/equipped weapon, reload state, ammo, and fire cadence. The shot request is a proposal; it cannot set any of these values.
4. Scope the client-proposed shot identifier to the server's player and active life. Reject a repeated ID or stale life before expensive geometry work. A shot ID only prevents the same application request from being applied twice; it does not prove that a shot is legitimate, replace cadence checks, or validate geometry.
5. Validate allowed aim/spread, bounded origin and endpoint, eligible target, and static obstruction. See [[Server-Validated Client-Proposed Hitscan Rays]].
6. Apply one result: reserve/consume the shot, ammo, damage, and score in a non-yielding section or behind an explicit lock. Roblox documents that if an event handler yields, a later handler can start before the earlier one resumes, so an unprotected check-then-apply sequence can race. [Remote event ordering](https://create.roblox.com/docs/scripting/events/remote)

For automatic fire, define the server cadence per weapon and support only the intended input/burst semantics. A token bucket can cap excessive bursts or expensive validation, but tune it so legitimate maximum-rate fire is not silently suppressed. These are separate policies: the cadence decides whether a particular shot is allowed; the abuse budget bounds request volume and server work.

An app-level `ShotId` or bounded per-life recent-ID set is a game design choice, not a Roblox delivery feature. Scope and clear it on life changes; remove all player limiter/cache state when the player leaves. Bound memory by retaining only the active life or a fixed recent window. RemoteEvent transport itself is reliable and ordered, with engine retransmission when needed, so do not claim that application-level shot deduplication is required to repair transport duplicates. [Remote delivery guarantees](https://create.roblox.com/docs/scripting/events/remote) · [Rate-limiter cleanup example](https://create.roblox.com/docs/scripting/security/client-server-boundary)

Use reliable `RemoteEvent` messages for shot requests and authoritative outcomes. Roblox describes `UnreliableRemoteEvent` as unordered and potentially dropped; reserve it for noncritical, rapidly changing data such as cosmetics, not damage or ammo. [Remote types](https://create.roblox.com/docs/scripting/events/remote)

Do not use the approximate engine throttle as a game budget or weapon rate, and do not copy the token-bucket example unchanged. The right limits depend on each weapon's valid semi-auto, automatic, or burst behavior, request cost, round state, and measured device/network conditions. Keep rejection reasons in bounded diagnostics, and do not punish a player from one timing anomaly alone. Compare candidate budgets with [[Workflow - Validate a Client-Proposed Hitscan Ray]] and [[FPS Port Test Matrix]]. The approximate engine value was rechecked in the official API reference on 2026-11-01 and may change.

**Back:** [[Game Systems Index]]
