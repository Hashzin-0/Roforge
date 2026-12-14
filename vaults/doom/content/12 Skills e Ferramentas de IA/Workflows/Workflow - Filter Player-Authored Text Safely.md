---
tags: [workflow, roblox, text-filtering, user-generated-content, safety]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/chat/guidelines
  - https://create.roblox.com/docs/reference/engine/classes/TextService
  - https://create.roblox.com/docs/reference/engine/classes/TextFilterResult
---
# Workflow - Filter Player-Authored Text Safely

## Goal

Accept bounded player-authored text for a non-chat feature and show only Roblox-filtered output to its intended audience.

## Tools

- A server Script and a narrow RemoteEvent or server-owned input path
- `TextService:FilterStringAsync()` and `TextFilterResult`
- [[Filter User-Generated Text]], [[Secure Client-Server Actions]], and [[Roblox Feature Contract Template]]

## Steps

1. **Classify the feature.** Decide whether the content is conversation or a non-chat item such as a pet name or sign. Conversation must use `TextChatService`; this workflow is for non-chat user content. **Done when:** the feature's category and display audience are recorded.
2. **Define the request contract.** Accept only the text and object identifier needed for the action. Derive the author from the server's `Player` argument; validate ownership, object state, type, length, and per-player cooldown. For editable text visible between users, enforce a rate limit of at least 60 seconds. **Done when:** invalid and over-rate requests are rejected before filtering.
3. **Filter on the server.** Call `TextService:FilterStringAsync()` in a protected call using the author ID and intended text context. **Done when:** the server has a `TextFilterResult`, and a filtering error produces no display update.
4. **Choose the right output form.** For a public sign or bulletin, use `GetNonChatStringForBroadcastAsync()`. For private non-chat content, use `GetNonChatStringForUserAsync()` with the recipient's `UserId`. Protect result retrieval too. **Done when:** the display path receives only the audience-appropriate filtered text.
5. **Update visible state.** Send the filtered value to clients or persist the safe application state according to the feature contract. Never display the original value as a fallback and do not log it as visible text. **Done when:** every visible string comes from a successful filter result.
6. **Test the negative paths.** Submit normal text, blocked text, empty/oversized input, malformed object IDs, requests by a non-owner, rapid repeat submissions, and simulated filter/result errors. **Done when:** each case has an expected rejection or filtered display and no raw text leaks.
7. **Record evidence.** Capture the recipient scope, rate-limit result, failure behavior, and client/server Output in [[Roblox Playtest and Tuning Run Log Template]]. **Done when:** the report lists all untested cases and the build revision.

## Quality checks

- Every user-originated string is filtered before another player sees it.
- Author identity comes from the server event parameter.
- Filtering failures drop the update rather than reveal raw content.
- Shared editable text uses at least a 60-second rate limit.
- Chat-like messages use `TextChatService` and its native delivery controls.

## Pitfalls

- Filtering on the client or trusting a client-supplied author ID.
- Showing the raw string when a filter call fails or times out.
- Calling the deprecated chat-only `TextFilterResult:GetChatForUserAsync()`.
- Using non-chat filtering as a custom substitute for user-to-user chat.
- Testing only the author view when each recipient may receive a different filtered result.

## Lessons from tests


**Back:** [[Workflow Index]]
