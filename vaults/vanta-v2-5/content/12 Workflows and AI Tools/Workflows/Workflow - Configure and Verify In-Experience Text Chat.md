---
tags: [workflow, roblox, game-systems, chat, moderation]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/chat/in-experience-text-chat
  - https://create.roblox.com/docs/chat/guidelines
  - https://create.roblox.com/docs/chat/platform-integrated-chat
  - https://create.roblox.com/docs/studio/testing-modes
---
# Workflow - Configure and Verify In-Experience Text Chat

## Goal

Add a Roblox-native chat experience with explicit channel membership, privacy-aware delivery, safe commands, and a UI compatible with the current TextChatService mode.

## Tools

- Roblox Studio `TextChatService`, `TextChannel`, `TextSource`, and `TextChatCommand`
- `TextChannelWindow` if using platform-integrated chat
- [[TextChatService Architecture]], [[TextChatService Channels Commands and Delivery]], and [[Workflow - Self-Check a Roblox Build]]

## Steps

1. **Check the current chat mode.** Inspect `TextChatService` settings and the current platform-integrated-chat documentation before choosing callbacks or custom UI. **Done when:** the supported chat mode and API constraints are written into the implementation plan.
2. **Choose the native UI path.** Keep the default chat window where it meets the design, or configure supported UI objects. In platform-integrated mode, use a `TextChannelWindow` and do not depend on script access to message text. **Done when:** every chat view uses the API path supported by the chosen mode.
3. **Define channels and membership.** Decide which players can send to global, team, or direct channels. Keep membership changes on the server and avoid duplicate channel names. **Done when:** the membership and recipient rules can be explained and tested for every player state.
4. **Respect communication permissions.** Use native `TextChannel` delivery for user-to-user text; use direct-chat requester and `TextChatService` permission APIs where applicable. **Done when:** privacy and parental restrictions have no custom bypass path.
5. **Add commands deliberately.** Use `TextChatCommand` for `/` actions, resolve the originating user from `TextSource`, and validate role, arguments, gameplay state, and rate on the server. **Done when:** invalid, unauthorized, and repeated commands cannot change state.
6. **Keep game state independent of chat presentation.** Use client callbacks only to decorate messages. Server systems own gameplay outcomes and must not trust an incoming chat string as authorization. **Done when:** message styling and filtering cannot grant items, damage, or privileges.
7. **Playtest the supported paths.** Use Studio's client/server test with at least two players. Check normal chat, channel membership, mute/report controls, disabled chat, command aliases, and transitions such as team changes and respawn. **Done when:** the evidence log records each case and no message appears in an unauthorized channel.
8. **Check platform-integrated compatibility.** Where this mode is available for the experience, verify the UI, commands, and gameplay without reading message content from code. Roblox documents a May 2027 requirement; recheck current rollout guidance before release. **Done when:** no required feature depends on an API the integrated mode disables.

## Quality checks

- Chat uses native `TextChannel` routing and automatic message filtering.
- Team, direct, and global messages have explicit audience rules.
- Command handlers are server-side, bounded, and independently authorized.
- Custom presentation preserves platform safety controls and works on target devices.

## Pitfalls

- Reimplementing chat by forwarding raw text through a `RemoteEvent`.
- Using message text or client callback output to authorize a game action.
- Assuming `Player.Chatted` or custom message rendering works in platform-integrated mode.
- Duplicating channel names or skipping native privacy checks for direct messages.

## Lessons from tests


**Back:** [[Workflow Index]]
