---
tags: [roblox, game-systems, fps, networking, hit-feedback]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/scripting/events/remote
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/reference/engine/classes/RemoteEvent
---
# FPS Shot Acknowledgments and Feedback Reconciliation

Show the immediate shot response locally, then let the server confirm gameplay facts. Roblox's `RemoteEvent` supports asynchronous one-way communication in either direction, so a client can request a shot and the server can later send a result. `RemoteFunction` calls yield until a response arrives; do not make a rapid-fire input loop wait on a round trip for every shot. [Remote events and callbacks](https://create.roblox.com/docs/scripting/events/remote)

## Give each shot a response identity

For each locally initiated shot, keep a short-lived pending record keyed by its `ShotId` and scoped to the current server-issued `LifeId`, match/round ID, and weapon identity. The ID links request to response; it does not authorize a hit. The server still validates weapon state, cadence, ammo, direction, origin, target, and obstruction using [[Server-Validated Client-Proposed Hitscan Rays]] or the server-raycast baseline. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

A target-specific response schema can include:

- `ShotId`: the identifier echoed from that request, after the server bounds and validates it.
- `LifeId` and round/match ID: the server's context when it evaluated the shot.
- `WeaponId`: the server's selected weapon for that shot, not a client-selected damage source.
- `Decision`: a small server-defined result such as accepted or rejected, plus a bounded reason code when useful.
- `Impact`: an optional server-computed impact or no-hit result. Never echo the client's claimed target as a confirmed impact.
- `AmmoState`: include only the server-owned ammo/reload update needed to reconcile that weapon's UI.

This is an application protocol proposal; Roblox does not define a built-in FPS shot-acknowledgment schema. Keep requests and results on reliable RemoteEvents when every outcome matters. RemoteEvent ordering applies to one connection and direction; shot IDs still make correlation explicit. [Delivery guarantees](https://create.roblox.com/docs/scripting/events/remote)

## Keep provisional and confirmed UI separate

| State | Client may show immediately | Server-confirmed update |
|---|---|---|
| Local trigger response | Recoil, muzzle flash, casing, and a provisional tracer | Accepted/rejected shot response and authoritative ammo state |
| Accepted miss | Keep the local shot effect; do not imply a hit | No hit marker or damage confirmation |
| Confirmed hit | Do not infer hit from the local ray | Show hit marker or approved hit category only from server impact |
| Rejected shot | Let provisional effect expire or correct it subtly | Apply the server's reject reason and authoritative weapon state |

An accepted shot and a confirmed hit are different facts. A valid shot can miss. The server also decides whether an attempted or rejected shot consumes ammo according to the weapon policy; the client should reconcile to the returned server state rather than guess. See [[FPS Reticle and Shot Feedback]] and [[FPS Recoil Spread and Shot Contracts]].

## Handle responses that arrive after context changes

1. When the server creates or changes a life or round, issue a new context ID. Old requests must fail the server's active-context validation.
2. When a shot response arrives, match it to the pending shot and its original life, round, and weapon. Apply each response at most once.
3. If the life or round has ended, discard old transient feedback so it cannot show a hit on the new life. The server's accepted gameplay outcome remains authoritative even if the original client no longer sees the response.
4. If the player switched weapons in the same life, the response still belongs to the weapon that fired. It may confirm that shot, but it must not replace the newly equipped weapon's ammo, ADS, recoil, or selection state with stale values.
5. A local pending-visual timeout may retire a tracer or pending UI marker, but it must not convert an unknown shot into a confirmed miss or cause a new damaging retry. RemoteEvent messages can be delayed by engine throttling and are retransmitted while the recipient remains connected. [Remote delivery guarantees](https://create.roblox.com/docs/scripting/events/remote)

If the response is duplicated at the application layer, the client should not show a second confirmation or replay a second state transition. If a connection ends, clear transient pending UI; do not infer which server outcome happened from a missing response. Reconcile with authoritative state when the client rejoins the round or receives the next server snapshot.

Use [[Workflow - Build and Verify FPS Camera and Weapon Feel]] for input, recoil, and reticle presentation. Use [[Workflow - Reconcile FPS Shot Feedback]] to wire an explicit request/response contract and test stale contexts. For shot, reload, and hit-confirm audio, see [[FPS Port Weapon, Footstep, and Impact Audio]]; all feedback and audio cases in [[FPS Port Test Matrix]] remain planned until run against a named target build.

**Back:** [[Game Systems Index]]
