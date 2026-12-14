---
tags: [roblox, game-systems, messaging, cross-server, multiplayer]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud-services/cross-server-messaging
  - https://create.roblox.com/docs/reference/engine/classes/MessagingService
  - https://create.roblox.com/docs/reference/engine/classes/MessagingService/SubscribeAsync
---
# Cross-Server Messaging

Use `MessagingService` when live servers in the same experience need to exchange a small event, such as a global announcement or server-browser update. A server subscribes to a topic with `SubscribeAsync(topic, callback)` and publishes data with `PublishAsync(topic, message)`. Both are yielding network operations and should be protected with `pcall()`. [Cross-server messaging](https://create.roblox.com/docs/cloud-services/cross-server-messaging) · [MessagingService](https://create.roblox.com/docs/reference/engine/classes/MessagingService)

## Send notifications, keep authority elsewhere

Treat a message as a notification that something may have changed, not as the durable record of a purchase, inventory transfer, or match assignment. Roblox documents topic messaging and rate limits but does not describe it as persistent state. Recommended pattern: publish a small versioned event containing an event ID and authoritative record key; have the receiving server validate the schema, deduplicate briefly, and read current state from the correct server-owned store. This is a reliability pattern inferred from the separation between pub/sub messaging and persistent/memory stores, not a delivery guarantee. See [[MemoryStore for Matchmaking and Temporary State]] and [[Player Data Persistence Basics]].

Subscribe once per server feature when possible. Avoid opening the same topic subscription for every player if one server callback can route the event locally. Keep payloads small and omit passwords, API keys, raw user text, and unnecessary personal information.

## Current size and rate limits

As of 2026-11-01, Roblox's MessagingService reference lists a 1 KB message size maximum. Its current rate limits vary with players and live servers: per-server publish rate is `600 + 240 × players` messages per minute; per-topic receives are `40 + 80 × servers` per minute; whole-experience receives are `400 + 200 × servers` per minute; and per-server subscriptions are `20 + 8 × players`. These limits are subject to change. Keep below them, reuse subscriptions, and recheck the current reference before release. [MessagingService limits](https://create.roblox.com/docs/reference/engine/classes/MessagingService/SubscribeAsync)

If publishing fails, keep the local server functional and report the failure. If the event is business-critical, persist its authoritative state first and make consumers able to reconcile from that record. Follow [[Workflow - Publish Cross-Server Events with MessagingService]].

**Back:** [[Game Systems Index]]
