---
tags: [roblox, game-systems, chat, channels, commands]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/chat/in-experience-text-chat
  - https://create.roblox.com/docs/chat/guidelines
  - https://create.roblox.com/docs/chat/examples/custom-text-chat-commands
  - https://create.roblox.com/docs/reference/engine/classes/TextChannel
  - https://create.roblox.com/docs/reference/engine/classes/TextChatCommand
---
# TextChatService Channels, Commands, and Delivery

`TextChatService` creates `RBXGeneral` and `RBXSystem` when `CreateDefaultTextChannels` is enabled. Additional `TextChannel` instances must be parented to `TextChatService`; give every channel a unique name because duplicates can confuse the default window. `TextSource` membership records which players can send in a channel. [Text chat overview](https://create.roblox.com/docs/chat/in-experience-text-chat)

## Scope delivery

- Use distinct channels for global and team communication. Set channel membership on the server. If using `ShouldDeliverCallback`, make the recipient rule explicit and deterministic; it controls delivery, not whether a client is allowed to change gameplay state. [TextChannel](https://create.roblox.com/docs/reference/engine/classes/TextChannel)
- Direct-message channels have extra privacy rules. Use `TextChannel:SetDirectChatRequester()` for channels created for direct chat and check `TextChatService:CanUsersChatAsync()` / `CanUsersDirectChatAsync()` where appropriate. `TextChannel:SendAsync()` handles basic platform privacy and parental settings. [Chat guidelines](https://create.roblox.com/docs/chat/guidelines)
- Set `CreateDefaultCommands` intentionally. Roblox's defaults include help, emote, mute, team, whisper, and other utility commands. Add commands with a `TextChatCommand` child of `TextChatService`, unique `/alias` values, and a server Script connected to `Triggered`. [Custom text chat commands](https://create.roblox.com/docs/chat/examples/custom-text-chat-commands)
- Treat command arguments as untrusted input. The server should resolve the calling user from `TextSource`, check role/state/cooldowns, validate arguments, and rate-limit privileged effects. Do not grant authority because a command name matched.

When platform-integrated chat is enabled, use native chat commands and a `TextChannelWindow` for custom placement. Player message text is not available to scripts in that mode; the platform also requires user-to-user chat to use `TextChannel`. [Platform-integrated chat](https://create.roblox.com/docs/chat/platform-integrated-chat) · [Chat guidelines](https://create.roblox.com/docs/chat/guidelines)

See [[TextChatService Architecture]] and [[Workflow - Configure and Verify In-Experience Text Chat]].

**Back:** [[Game Systems Index]]
