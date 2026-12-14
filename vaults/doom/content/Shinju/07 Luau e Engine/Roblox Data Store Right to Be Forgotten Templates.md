---
tags: [roblox, datastores, privacy, rtbf, data-lifecycle]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud-services/data-stores/right-to-be-forgotten
  - https://create.roblox.com/docs/cloud-services/data-stores/best-practices
  - https://create.roblox.com/docs/cloud/webhooks/automate-right-to-erasure
  - https://create.roblox.com/docs/cloud/webhooks/webhook-notifications
  - https://create.roblox.com/docs/cloud/guides/configs
  - https://create.roblox.com/docs/cloud/reference/features/storage
---
# Roblox Data Store Right to Be Forgotten Templates

Roblox's automated Right to Be Forgotten (RTBF) system applies deletion templates when Roblox processes an eligible request. Roblox recommends this path for supported player data in standard and ordered data stores; a custom signed webhook is for data outside data stores, unsupported schemas, or custom deletion logic. [RTBF guide](https://create.roblox.com/docs/cloud-services/data-stores/right-to-be-forgotten) · [Data-store lifecycle best practices](https://create.roblox.com/docs/cloud-services/data-stores/best-practices) · [Webhook fallback](https://create.roblox.com/docs/cloud/webhooks/automate-right-to-erasure)

## Eligibility and pattern design

- The user ID must appear in the data-store name, scope, or key using a static string pattern.
- Use the exact, case-sensitive token `{UserId}`. Examples: `Player_{UserId}`, `Inventory_{UserId}`, or a known per-user scope pattern.
- Templates can target a standard data-store key, an ordered data-store key, or (for standard stores only) a data-store name. Roblox currently allows up to 100 templates.
- For key templates, specify the data-store type, exact data-store name, key pattern, and scope pattern. Set a default scope explicitly as `global`; the template's missing scope defaults to global.
- Prefer a small number of deterministic keys per user. Use a whole-standard-store template only when the data store itself is intentionally per-user; it can delete that matching store, not just a single record.
- A template covers only the exact store/key/scope pattern it describes. It does not discover arbitrary keys, profile fields in external systems, or caches. Keep the full inventory and map every row to a template or a reviewed fallback.

These rules come from Roblox's eligibility and template documentation. Recheck the live Creator Hub page before publishing because platform details can change. [RTBF eligibility and templates](https://create.roblox.com/docs/cloud-services/data-stores/right-to-be-forgotten)

## Configure in Creator Hub

In Creator Hub, select the experience, open **Configurations → Data stores manager → RTBF Deletion**, create a template, select **Standard Data Store**, **Standard Key**, or **Ordered Key**, and enter the exact pattern. Review the sample output against the game's actual store/scope/key code before saving. For group-owned experiences, Roblox documents View Analytics and Edit and publish experience permissions; the account must also be eligible to publish games. [Data Stores Manager setup](https://create.roblox.com/docs/cloud-services/data-stores/right-to-be-forgotten)

## Configure with the Open Cloud Configs API

For managed automation, templates use the `user_data_templates` configuration in the `DataStoresConfig` repository. A key template has `data_store_type`, `data_store_name`, `key_pattern`, and optional-but-recommended `scope_pattern`; a data-store template uses `data_store_type: STANDARD` and `data_store_pattern`.

Roblox's documented release sequence is to overwrite a draft, GET and review the draft, publish it, then GET the full configuration to confirm the live version. Publishing is immediate in the documented example; the guide says the only undo path is restoring a previous configuration. Use a narrowly scoped, authorized API key, keep it out of the vault, and review any proposed replacement of the full template list carefully. [Configs API RTBF setup](https://create.roblox.com/docs/cloud-services/data-stores/right-to-be-forgotten) · [Open Cloud Configs guide](https://create.roblox.com/docs/cloud/guides/configs)

## Validate without touching live player data

Roblox recommends an end-to-end check in a separate test game with a dummy account and synthetic records. Verify that each intended standard/ordered entry matches, that unrelated records do not, and that Roblox processes the dummy account request as expected. The guide recommends confirming removal within 30 days after an RTBF request reaches a live game. Keep this timing separate from `RemoveAsync()` tombstone/version-history behavior. No template, request, or deletion has been configured or run for this vault.

The official webhook tutorial's sample deletion calls use Open Cloud v1 endpoints currently labeled Beta/Not Recommended in Roblox's feature index. If the webhook fallback is needed, re-check current endpoint status and prefer the current stable v2 data-store entry operations where they support the required workflow; do not copy an old endpoint or payload shape without validating it. [Storage API feature status](https://create.roblox.com/docs/cloud/reference/features/storage) · [Webhook tutorial](https://create.roblox.com/docs/cloud/webhooks/automate-right-to-erasure)

### Webhook security and delivery

The right-to-erasure payload carries a `NotificationId`, event type, user ID, and game IDs. Deduplicate by `NotificationId`; do not act on a message just because it mentions a user ID. Configure a secret and verify the `roblox-signature` HMAC-SHA256/Base64 signature from the timestamp plus the request-body JSON. Roblox recommends rejecting old timestamps to reduce replay risk; its general guidance suggests about 10 minutes, while a sample handler uses five minutes. Use a consistent clock and a documented window, and test verification against Roblox's sample request. [Webhook security and payload schema](https://create.roblox.com/docs/cloud/webhooks/webhook-notifications)

For a custom endpoint, Roblox requires a publicly reachable HTTPS URL that accepts POST and returns a 2xx response within five seconds. Roblox retries a failed delivery five times, then stops and treats the URL as invalid; check the webhook configuration and manually recover missed notices after downtime. Keep an idempotent request record, alert on delivery failures, and do not expose user IDs or status reports in a public channel. Only group owners can configure and receive webhooks for group-owned games. [Webhook setup and retry policy](https://create.roblox.com/docs/cloud/webhooks/webhook-notifications) · [Right-to-erasure tutorial](https://create.roblox.com/docs/cloud/webhooks/automate-right-to-erasure)

See [[Workflow - Configure Roblox RTBF Data Store Templates]], [[Player Data Inventory and Removal]], [[Player Data Removal Test Matrix]], and [[Roblox Player Data Inventory and Removal Template]]. Use [[Workflow - Process a Roblox Player Data Removal Request]] for the whole request path.

**Back:** [[Roblox Engine and Luau Index]]
