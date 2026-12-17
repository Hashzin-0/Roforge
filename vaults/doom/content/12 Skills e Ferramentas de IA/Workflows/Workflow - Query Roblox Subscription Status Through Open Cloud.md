---
tags: [roblox, workflow, subscriptions, open-cloud, security, reconciliation]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud/openapi.json
  - https://create.roblox.com/docs/cloud/reference/openapi
  - https://create.roblox.com/docs/cloud/auth/api-keys
  - https://create.roblox.com/docs/cloud/auth/oauth2-overview
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
---
# Workflow - Query Roblox Subscription Status Through Open Cloud

## Goal

Evaluate an optional backend-only Roblox Open Cloud Beta lookup for subscription support and offline reconciliation. Keep live benefit decisions in the experience server and do not create or handle credentials during this workflow. Read [[Roblox Subscription Open Cloud Lookup and Reconciliation]], [[Roblox Subscription Webhook Delivery and Reconciliation]], and [[Roblox Subscription Open Cloud Lookup Test Matrix]].

## Tools

- Current Roblox OpenAPI document and Creator Hub API-key/OAuth references
- A separately hosted trusted backend, only if the reviewed use case requires a query
- Restricted support logs and a disposable non-production subscription fixture
- The existing session-locked profile writer and in-experience MarketplaceService status check

## Steps

1. **Decide whether lookup is needed.** Prefer the live-player MarketplaceService query for in-game entitlement; identify a support/offline case that truly needs a server-to-server lookup. **Done when:** the use case, operator, and decision this lookup can inform are written down.
2. **Recheck the official contract.** Inspect the current OpenAPI route, Beta label, subscription resource, view parameter, and rate-limit metadata. **Done when:** the research record has a check date and no undocumented response fields are used.
3. **Map only verified identifiers.** Confirm universe_id, subscription_product_id, and subscription_id from a reviewed source. Remember the API schema says subscription_id equals the subscriber user ID; the webhook page still lacks exact EventPayload keys. **Done when:** event-to-path mapping is supported by a current official schema or controlled authentic sample.
4. **Choose the narrowest valid authentication.** Review API-key permissions and OAuth audience. The self-read OAuth scope cannot query another subscriber; all-user universe lookup requires universe:write. **Done when:** access is blocked for unknown owners/universes and any broad permission has a documented reason.
5. **Keep credentials off-platform and secret.** If a backend is justified, store its credential only in managed server-side secret storage. Do not use API-key authentication through Roblox HttpService. **Done when:** no key/token exists in source, place, client, vault, or ordinary logs.
6. **Request the minimum view.** Start with BASIC. The query description says active and renewing, while the full resource names the property willRenew; verify the live response before parsing. **Done when:** a controlled response confirms exact fields and missing/malformed values produce Unknown.
7. **Handle state and limits conservatively.** Treat active as current access candidate, willRenew as renewal intent, and payment-pending as active only as currently documented. Apply rate-limit backoff and bounded retries. **Done when:** 429, permission, not-found, malformed, and unavailable responses never become false inactive status.
8. **Keep profile ownership in the experience.** Store only a minimal backend support result. When the player is online, have the experience server recheck MarketplaceService and apply a status snapshot through the session-locked profile writer. **Done when:** no backend or webhook process writes an offline player profile or bypasses the lock.
9. **Review privacy and lifecycle.** Avoid storing provider/platform/raw response data; define support access, retention, and incident evidence. **Done when:** every persisted field has a purpose and removal date.
10. **Verify in isolation.** Follow [[Roblox Subscription Open Cloud Lookup Test Matrix]] without using live user credentials or production subscriptions. **Done when:** each executed row records API-spec revision, test identity category, response-view, expected/actual normalized status, redacted HTTP outcome, and whether it changed only a test profile; all unrun rows remain planned.

## Quality checks

- Open Cloud lookup is optional backend support; the game server remains the live entitlement/profile owner.
- Subscription IDs and webhook identity mapping are confirmed, not guessed.
- The endpoint remains marked Beta and its OpenAPI schema is date-stamped.
- API key/OAuth permissions match the user being queried; self-read OAuth is not mistaken for all-player access.
- The API key is not exposed through HttpService, clients, source, place, or logs.
- BASIC/full field mismatch is validated before parsing; unknown remains unknown.
- Current active access and renewal intent are stored/displayed separately.
- Rate limiting and errors never revoke or grant access.
- Backend support data is minimized and no offline profile write bypasses session locking.

## Pitfalls

- Treating an endpoint title or successful transport as proof that the intended user/product was queried.
- Assuming the OAuth self-read scope can query arbitrary players.
- Granting a broad universe:write permission without a scoped use case.
- Calling an endpoint marked unavailable to HttpService with an in-experience API key.
- Depending on an unvalidated BASIC renewal field name when the full resource says willRenew.
- Interpreting active=false from malformed/missing data or a failed request.
- Using webhook payload field names that Roblox has not documented.
- Persisting the full response, payment provider, or purchase platform for routine gameplay.
- Writing an offline profile from a backend while a game server may hold the session lock.

## Lessons from tests


**Back:** [[Workflow Index]]

