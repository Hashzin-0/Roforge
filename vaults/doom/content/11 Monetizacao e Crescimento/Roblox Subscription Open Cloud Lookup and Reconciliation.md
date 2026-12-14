---
tags: [roblox, business, subscriptions, open-cloud, security, reconciliation]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud/openapi.json
  - https://create.roblox.com/docs/cloud/reference/openapi
  - https://create.roblox.com/docs/cloud/reference/features/users
  - https://create.roblox.com/docs/cloud/auth/api-keys
  - https://create.roblox.com/docs/cloud/auth/oauth2-overview
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
  - https://create.roblox.com/docs/production/monetization/subscriptions
---
# Roblox Subscription Open Cloud Lookup and Reconciliation

Roblox's published OpenAPI document currently lists a Beta GET endpoint for retrieving one subscription resource by universe, product, and subscription ID. The route does not take a live Player parameter; inference: an authorized external backend could query a subscriber even when that user is offline. Confirm access and a controlled response before relying on this path; no live request was run. Treat it as a secondary support/reconciliation tool. Keep in-experience entitlement checks on MarketplaceService:GetUserSubscriptionStatusAsync when the Player is present; do not copy an Open Cloud result directly into a saved profile or treat the Beta endpoint as a stable live entitlement contract.

Checked against Roblox's OpenAPI document and Creator Hub on 2026-11-01. The OpenAPI reference is explicitly under active development and may contain issues. Recheck the live specification before any later integration. No API request, API key, or OAuth authorization was created or used.

## Current endpoint contract

The current documented route is:

    GET https://apis.roblox.com/cloud/v2/universes/{universe_id}/subscription-products/{subscription_product_id}/subscriptions/{subscription_id}

It is listed as Beta, supports API Key and OAuth 2.0 authentication, and has no request body. The resource is one user's subscription to one product in one universe. Roblox documents that subscription_id is the same as the user ID of the user who subscribed. The resource's user field is a users/{id} path. This is a subscription lookup, not a list-all-users endpoint. [OpenAPI document](https://create.roblox.com/docs/cloud/openapi.json)

The Subscription schema currently lists these fields:

| Field | Meaning |
|---|---|
| path | Resource path, including universe, product, and subscription IDs |
| createTime / updateTime | Subscription creation and last-update timestamps |
| active | Whether current subscription access is active |
| willRenew | Whether it will renew |
| state | SUBSCRIBED_WILL_RENEW, SUBSCRIBED_WILL_NOT_RENEW, SUBSCRIBED_RENEWAL_PAYMENT_PENDING, or EXPIRED, plus STATE_UNSPECIFIED |
| expireTime | When it will or did expire |
| expirationDetails.reason | Current schema values include product inactive/deleted, subscriber cancelled/refunded, and lapsed |
| lastBillingTime / nextRenewTime | Last billing and next automatic renewal timestamps |
| purchasePlatform / paymentProvider | Platform and provider classification; avoid persisting or exposing these for gameplay |
| user | Subscriber resource path |

The endpoint's view query defaults to BASIC. The endpoint description says BASIC includes active and renewing; the Subscription resource schema names its renewal field willRenew. FULL includes all resource fields. This mismatch means a later implementation must inspect the current OpenAPI schema and a controlled response before relying on the exact BASIC JSON property name. Do not guess, alias silently, or treat a missing field as false. If testing the FULL view, parse only required status fields in memory and discard provider/platform data unless a separately authorized support need justifies them. [OpenAPI document](https://create.roblox.com/docs/cloud/openapi.json)

The current schema defines active as true for WILL_RENEW, WILL_NOT_RENEW, and RENEWAL_PAYMENT_PENDING states. Therefore, renewal being off does not imply access ended, and renewal payment pending is still marked active by this schema. Use active for a current-access candidate and willRenew only for renewal intent. Treat these semantics as Beta documentation to validate before integration. [OpenAPI document](https://create.roblox.com/docs/cloud/openapi.json)

## Authentication and least privilege

The endpoint's OpenAPI metadata lists two OAuth scopes with different audiences:

- universe.subscription-product.subscription:read only reads the requesting user's own subscription. For this scope, subscription_id must match the user's ID. It is not a general game-backend scope for looking up any player.
- universe:write is required to read subscriptions made by all users for a particular universe. This is broad access. Do not request it casually for a small entitlement feature; review the actual API-key permission and account-owner access in Creator Hub.

OpenAPI lists API-key authentication and OAuth 2.0. It marks apiKeyWithHttpService as false, so do not place an API key in an experience and call this endpoint from Roblox HttpService. If a backend lookup is justified, call it only from a separately hosted trusted service, protect credentials there, scope the key to the correct owner/universe and minimum available permissions, and keep key values out of this vault, client, place, source control, and logs. Do not create or handle credentials during research. [OpenAPI document](https://create.roblox.com/docs/cloud/openapi.json) · [Manage API keys](https://create.roblox.com/docs/cloud/auth/api-keys)

The current specification lists limits of 500 requests per minute per API-key owner and 3 requests per second per OAuth authorization. These are mutable Beta limits; check the current OpenAPI file, honor 429 responses, and use bounded backoff rather than polling. The specification lists only the success schema for this operation; implement errors as unknown/retryable and consult current Open Cloud error guidance rather than converting a failed request to inactive. [OpenAPI document](https://create.roblox.com/docs/cloud/openapi.json)

## Recommended use and authority

- **Active player:** the game server calls MarketplaceService:GetUserSubscriptionStatusAsync with the live Player and configured SubscriptionId. Apply a successful current snapshot through the session-locked profile writer. The prompt event and a backend response never replace this check. [MarketplaceService](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService)
- **Offline support lookup:** an authorized backend may use Get Subscription Beta to inspect one user's current resource, if it has the correct identity mapping and permission. Keep this as restricted support/reconciliation evidence. The subscription webhook guide does not publish exact EventPayload property names, so do not derive the API path from guessed webhook keys.
- **Offline profile:** do not write the game DataStore or mutate a profile from the webhook service. Store only a minimal support/reconciliation result in the backend's restricted inbox; the experience server checks current status and owns profile changes when the user joins.
- **API mismatch/error:** keep status unknown. A 404, permission failure, rate limit, missing field, or unavailable Beta endpoint is not proof of expiration. Retry with a bound or route to support; the MarketplaceService join check remains available for a connected player.
- **Dashboard metrics:** aggregate subscription analytics are not per-user lookup evidence and do not substitute for either API.

If an experience truly needs a backend-to-game signal, deliver only a signed, short-lived request to recheck a configured SubscriptionId. The game server must validate the message, resolve the Player itself, call MarketplaceService, and mutate only through the normal profile owner. Do not relay an active/inactive claim from a client or an unvalidated backend payload.

## Privacy and evidence limits

Prefer BASIC to minimize returned fields, but validate its current response field names before use. If a support task requires FULL, keep the response in memory, extract only active, willRenew/state, and the minimum timestamps needed, then discard the raw response. Do not log or store purchasePlatform, paymentProvider, full raw objects, or exact timestamps in broad player analytics.

The Beta Open Cloud resource schema is separate from the subscription webhook EventPayload schema. It does not repair the webhook documentation gap or establish webhook ordering. See [[Roblox Subscription Webhook Delivery and Reconciliation]] and [[Workflow - Ingest and Reconcile Roblox Subscription Webhooks]]. For a future isolated backend integration, use [[Workflow - Query Roblox Subscription Status Through Open Cloud]] and [[Roblox Subscription Open Cloud Lookup Test Matrix]].

**Back:** [[Business Index]]


