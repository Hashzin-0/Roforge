---
tags: [roblox, game-systems, chat, moderation, multiplayer]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/chat/in-experience-text-chat
  - https://create.roblox.com/docs/chat/guidelines
  - https://create.roblox.com/docs/chat/platform-integrated-chat
  - https://create.roblox.com/docs/reference/engine/classes/TextChatService
---
# TextChatService Architecture

Use Roblox's `TextChatService` for player-to-player text chat. Its `TextChannel` system routes messages through the client and server, applies Roblox filtering and privacy checks, and makes chat reportable. User-to-user communication in chat bubbles, DMs, global chat, or team chat must pass through a `TextChannel`. Do not build a separate raw-text relay. [Text chat guidelines](https://create.roblox.com/docs/chat/guidelines) · [In-experience text chat](https://create.roblox.com/docs/chat/in-experience-text-chat)

## Normal chat path

The sending client calls `TextChannel:SendAsync()`. `TextChatService` recognizes a `TextChatCommand` or submits the message to the server; the channel determines who can receive it. The receiver client gets the filtered message and can customize its presentation with supported callbacks. Roblox automatically filters ordinary `TextChatService` messages; do not add a second custom filter to the normal chat path. [In-experience text chat](https://create.roblox.com/docs/chat/in-experience-text-chat) · [TextChannel](https://create.roblox.com/docs/reference/engine/classes/TextChannel)

Use client-only `OnIncomingMessage` and channel callbacks for decoration, not authority. Use server channel membership and delivery rules to decide recipients. Keep gameplay permissions, purchases, and state changes on the server and validate them independently of chat. See [[Secure Client-Server Actions]].

## Platform-integrated chat compatibility

As of this note's update, Roblox documents platform-integrated chat as a future requirement starting May 2027. When enabled, code cannot read, log, or export player message text; message-text properties may return an empty string. Custom chat windows should use Roblox's native `TextChannelWindow`, and chat-triggered actions should use `TextChatCommand`. `OnIncomingMessage`, `Player.Chatted`, custom message rendering, and some other APIs are unsupported in that mode. Recheck the current migration docs before shipping because the rollout can change. [Platform-integrated chat](https://create.roblox.com/docs/chat/platform-integrated-chat)

Design a chat experience that uses native chat safety tools and does not depend on inspecting message text. Use [[TextChatService Channels Commands and Delivery]] for channel design, and [[Filter User-Generated Text]] for player-authored content outside chat.

**Back:** [[Game Systems Index]]
