---
tags: [roblox, game-systems, moderation, open-cloud, api]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud/reference/features/bans-and-blocks
  - https://create.roblox.com/docs/cloud
  - https://create.roblox.com/docs/cloud-services/http-service
  - https://create.roblox.com/docs/production/bans
---
# Open Cloud User Restrictions for Roblox Moderation

Open Cloud exposes user-restriction endpoints for moderation systems that run outside an experience server. The current Bans and Blocks reference labels these endpoints Beta. Prefer a documented Open Cloud endpoint over legacy cookie-authenticated web APIs for production tooling; Open Cloud documents API key and OAuth 2.0 authentication. Recheck endpoint status and schemas before building an integration. [Bans and blocks](https://create.roblox.com/docs/cloud/reference/features/bans-and-blocks) · [Cloud API reference](https://create.roblox.com/docs/cloud)

## Current endpoint map

The current feature reference lists:

- **Place scope:** `GET` list restrictions, `GET` one restriction, and `PATCH` update one restriction under `/cloud/v2/universes/{universe_id}/places/{place_id}/user-restrictions`.
- **Universe scope:** the same list/get/update operations under `/cloud/v2/universes/{universe_id}/user-restrictions`, plus `GET` restriction logs at `/cloud/v2/universes/{universe_id}/user-restrictions:listLogs`.

The API reference lists these routes and authentication options but does not replace the endpoint schema. Use its current OpenAPI/request-body documentation for fields, paging, errors, and permissions; do not guess a PATCH body from an old sample. [Bans and blocks](https://create.roblox.com/docs/cloud/reference/features/bans-and-blocks)

The in-game `HttpService` integration currently supports the listed place and universe list/get/update/log endpoints. Its current documentation states a per-server total of 2,500 Open Cloud requests per minute; endpoint-specific API-key-owner limits also apply. Treat quotas and the supported-endpoint list as volatile. Store any API key as a Roblox Secret and never place it in a client, shared module, log, source control, or user-authored text. [In-game HTTP requests](https://create.roblox.com/docs/cloud-services/http-service)

## Choose an operator surface

- Use the Creator Hub Bans dashboard for direct manual case review. Roblox requires the game owner or the relevant group permission to access it; it shows active bans, reasons, expiration, and history. [Bans dashboard](https://create.roblox.com/docs/production/bans)
- Use `Players:BanAsync()`, `UnbanAsync()`, and `GetBanHistoryAsync()` for server-owned in-experience logic, following [[Roblox Ban API and Moderation Lifecycle]].
- Use Open Cloud when an authorized external moderation tool needs to list, inspect, or update restrictions across a universe or place. Build the tool only after its API-key/OAuth authorization scope, audit trail, confirmation UX, paging, and error handling are specified.

Open Cloud endpoint availability does not authorize any moderation decision. Gate all tooling to authorized operators, show the target user ID and restriction scope before a mutation, retain a case record, and confirm the final state after a successful response. This note is a research guide; no credentials or requests were used. For the existing credential-safe upload pattern, see [[Workflow - Publish a Roblox Asset Safely Through Open Cloud]].

**Back:** [[Game Systems Index]]
