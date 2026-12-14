---
tags: [workflow, roblox, moderation, security, bans]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/Players
  - https://create.roblox.com/docs/players
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/scripting/security/server-side-detection
---
# Workflow - Implement a Server-Authorized Ban Flow

## Goal

Implement a reviewable, policy-based server ban action that validates moderator authority, calls Roblox's Ban API safely, and leaves a player-facing appeal path.

## Tools

- Server `Script`, minimal moderation request path, `Players` service
- Published rules and moderator authorization source
- [[Roblox Ban API and Moderation Lifecycle]], [[Ban Policy, User Messages, and Appeals]], [[Secure Client-Server Actions]]
- [[Roblox Moderation Case Record Template]] and [[Roblox Moderation Test Matrix]]

## Steps

1. **Publish the rules and appeal route.** Define allowed behavior, consequence bands, ban duration policy, and an accessible appeal method. **Done when:** every rule maps to an observable behavior and a player can find the appeal route before joining.
2. **Choose the operator path.** Decide whether bans are handled in the Creator Hub, by a trusted server-side moderator command, or by an external Open Cloud tool. Do not build two mutation paths without a shared case record. **Done when:** each authorized role and operator surface is documented.
3. **Authorize on the server.** For any client request, derive the caller from the server event parameter and check a server-controlled moderator role. Treat target ID, duration, scope, and reason from a client as untrusted input. Rate-limit and audit the request. **Done when:** an ordinary client cannot invoke a ban or choose an unapproved consequence.
4. **Validate the case.** Resolve the target user ID, evidence pointer, rule, confidence, history/review need, scope, and expiry. Prefer a reversible consequence when evidence confidence is low. **Done when:** the case record explains why the selected action and duration fit the rule.
5. **Prepare bounded reasons.** Write a concise `DisplayReason` tied to a published rule and an internal factual `PrivateReason`. Keep direct links, handles, personal information, and raw chat out of the display message; do not place raw messages or secrets in the unfiltered private field. **Done when:** both strings pass the policy review and documented size limits.
6. **Call the API safely.** Confirm `Players.BanningEnabled` is enabled in place configuration, then call `Players:BanAsync()` from a server Script inside `pcall()`. Prefer one user per reviewed decision because multi-ID requests can partially fail. Record scope, duration, alt-account option, device-block option, and error result. **Done when:** success and failure states produce distinct auditable outcomes.
7. **Communicate and preserve review.** Show Roblox's ban modal reason through `DisplayReason`; include only a policy-compliant appeal direction. Preserve the case and review path without claiming success after an API failure. **Done when:** player messaging, case state, and backend result agree.
8. **Plan the test without touching production users.** Use the cases in [[Roblox Moderation Test Matrix]] with controlled accounts in an isolated experience. Remember that ban API test calls in Studio do not apply to production, while `GetBanHistoryAsync()` requires a production server. **Done when:** the plan separates Studio-checkable behavior from later isolated production evidence and marks every unrun case.

## Quality checks

- Ban action originates on the server and the caller's role is checked there.
- Published rule, evidence, consequence, duration, and scope agree.
- `DisplayReason` is policy-based; `PrivateReason` contains no raw chat or secret.
- Backend errors, throttling, and partial multi-user failures never appear as success.
- An appeal channel and reversible review path are documented.

## Pitfalls

- Letting a client supply an admin flag, role, reason, or unrestricted target list.
- Treating a detector score, text-filter result, or report alone as proof.
- Banning from a `LocalScript` or assuming an API failure succeeded.
- Forgetting that `PrivateReason` is unfiltered or that device blocks require `Players:UnbanAsync()` to clear.
- Treating Studio calls as proof of production ban-history behavior.

## Lessons from tests


**Back:** [[Workflow Index]]
