---
tags: [roblox, game-systems, lobbies, matchmaking, teleport]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/matchmaking
  - https://create.roblox.com/docs/cloud-services/memory-stores
  - https://create.roblox.com/docs/projects/teleport
  - https://create.roblox.com/docs/reference/engine/classes/TeleportService/ReserveServerAsync
  - https://create.roblox.com/docs/chat/guidelines
  - https://create.roblox.com/docs/cloud-services/cross-server-messaging
---
# Lobbies and Matchmaking

Roblox's matchmaking service chooses an eligible server using default or creator-defined signals. A lobby is a game-specific layer for party formation, loadouts, map voting, and ready state; it should feed a server-owned match state machine. [Matchmaking](https://create.roblox.com/docs/matchmaking) · [[Rounds, Intermissions, and Match State]]

## Custom queue needs

Use `MemoryStoreService` for shared, short-lived queue/session data across live servers. It supports queues, sorted maps, and hash maps; data has expiration and quotas, so it is not the durable player profile store. For skill matching, a queue can store player ID, skill band, region/latency group, party ID, and enqueue time. Match compatible parties, prevent duplicate queue entries, and expire stale requests. Set short TTLs, remove processed entries, and handle concurrent reads safely; see [[MemoryStore for Matchmaking and Temporary State]]. [Memory stores](https://create.roblox.com/docs/cloud-services/memory-stores)

## Server teleport flow

Call `TeleportService:TeleportAsync()` from a server Script. Provide the destination place, a list of Player instances, and optional `TeleportOptions`. Current teleport guidance supports `TeleportOptions.ReservedServerId` for reserved routing. Keep authoritative match state in MemoryStore/DataStore; `TeleportData` is visible to the client and should contain non-secure hints only. Handle thrown errors and `TeleportInitFailed` with bounded retry and a lobby fallback. TeleportService does not work in Studio playtests; publish to a test experience and verify in the Roblox client. [Teleport between places](https://create.roblox.com/docs/projects/teleport) · [TeleportService](https://create.roblox.com/docs/reference/engine/classes/TeleportService)

Use [[Cross-Server Messaging]] for small live-server notifications, not durable match ownership. The destination revalidates party membership and eligibility from the authoritative match record. Keep parties together and make failed teleports recoverable. See [[Workflow - Build a Cross-Server Matchmaking Queue]], [[Workflow - Publish Cross-Server Events with MessagingService]], [[Matchmaking and Cross-Server Test Matrix]], and [[Client-Server Runtime and Authority]].

**Back:** [[Game Systems Index]]
