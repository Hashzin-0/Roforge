---
tags: [roblox, game-systems, text-filtering, user-generated-content, safety]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/safety
  - https://create.roblox.com/docs/chat/guidelines
  - https://create.roblox.com/docs/reference/engine/classes/TextService
  - https://create.roblox.com/docs/reference/engine/classes/TextFilterResult
---
# Filter User-Generated Text

Filter every user-authored string that another player can see, including sign text, pet names, tycoon names, and message-board content. Roblox distinguishes chat from other shared player text: conversation uses `TextChatService` and `TextChannel`; non-chat user content still needs `TextService` filtering before display. Roblox's safety guidance warns that unfiltered user text can lead to moderation action. [Chat guidelines](https://create.roblox.com/docs/chat/guidelines) · [Safety](https://create.roblox.com/docs/safety)

## Server-side filter flow

1. Receive the text through a server-owned request. Confirm the player is allowed to edit this object and that the value has the expected type, length, and rate. Never accept a client-supplied user ID as the author.
2. Call `TextService:FilterStringAsync(text, player.UserId, textContext)` on the server once for each submitted string. The context tells Roblox how the text will be used. This method can fail; if filtering or result retrieval fails, do not display the original text. [TextService](https://create.roblox.com/docs/reference/engine/classes/TextService)
3. For non-chat text shown to everyone, retrieve `TextFilterResult:GetNonChatStringForBroadcastAsync()`. For text shown to one recipient, use `GetNonChatStringForUserAsync(recipient.UserId)` so the result reflects that recipient's account settings. The older chat-specific `GetChatForUserAsync()` is deprecated. [TextFilterResult](https://create.roblox.com/docs/reference/engine/classes/TextFilterResult)
4. Send only the filtered result to display code. Do not mirror or log the raw user string as visible content.

Editable text shared between users, such as signs or a bulletin board, must be rate-limited by at least one minute. Roblox's in-experience chat requirements say that conversation-like communication must use `TextChatService`; text arriving from another user must be filtered before display. [Chat system guidelines](https://create.roblox.com/docs/chat/guidelines)

For conversations, use [[TextChatService Architecture]]. For a procedural build and failure-path checks, follow [[Workflow - Filter Player-Authored Text Safely]].

Filtering controls what text is safe to display. It is not, by itself, proof that a player broke a rule or authority to ban them. Review behavior under a published policy and use [[Ban Policy, User Messages, and Appeals]] and [[Proportionate Moderation Consequences]] for enforcement. Do not store raw chat as a moderation record merely because filtering failed.

**Back:** [[Game Systems Index]]
