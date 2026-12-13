---
tags: [workflow, roblox, datastores, privacy, rtbf]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud-services/data-stores/right-to-be-forgotten
  - https://create.roblox.com/docs/cloud-services/data-stores/best-practices
  - https://create.roblox.com/docs/cloud/guides/configs
  - https://create.roblox.com/docs/cloud/webhooks/automate-right-to-erasure
  - https://create.roblox.com/docs/cloud/reference/features/storage
  - https://create.roblox.com/docs/cloud/webhooks/webhook-notifications
---
# Workflow - Configure Roblox RTBF Data Store Templates

## Goal

Configure automated Roblox RTBF templates that identify all supported player-owned standard and ordered data-store entries, then validate them in an isolated test experience.

## Tools

- Roblox Creator Hub Data Stores Manager or the Open Cloud Configs API
- Current store/key inventory and source code showing the real key construction patterns
- A separate test experience and synthetic records/dummy account for end-to-end verification
- [[Roblox Data Store Right to Be Forgotten Templates]], [[Roblox Player Data Inventory and Removal Template]], and [[Player Data Removal Test Matrix]]

## Steps

1. **Inventory patterns first.** List each standard/ordered store, scope, player key pattern, and any per-user store name. Mark analytics, external data, caches, and unsupported schemas for a separate handling route. **Done when:** every personal-data location has a specific template candidate or a documented fallback owner.
2. **Choose the narrowest matching template.** Prefer key templates for deterministic per-player records. Use a standard whole-store pattern only if the store is intentionally dedicated to one user. Insert the exact `{UserId}` token in the name, scope, or key pattern where the real schema has the user ID. **Done when:** each proposed template matches only the intended user's record and its type is correct.
3. **Review capacity and scope.** The current RTBF guide allows at most 100 templates. Include `scope_pattern: "global"` for a default-scope key; the token spelling is case-sensitive. Merge patterns only when every actual key shape is unambiguous. **Done when:** the template set fits the limit and no case, scope, or key ambiguity remains.
4. **Configure a draft.** In Data Stores Manager, open **RTBF Deletion**, create each template, and inspect the sample path. For Configs API use, write `user_data_templates` into a draft; treat draft overwrite as replacing the draft contents. **Done when:** a complete draft exists and the sample output matches the inventory.
5. **Read back and review.** Retrieve the entire draft/configuration and compare every template field with the live store/key construction, including default scopes, standard versus ordered type, and whole-store effects. **Done when:** a second reviewer confirms no unintended store or player match.
6. **Publish through the approved owner.** Check current Creator Hub permissions and publishing eligibility. For the Configs API, publish only the reviewed draft; publishing takes effect immediately in the documented flow. Preserve the prior configuration because Roblox documents restoration of a previous version as the undo path. **Done when:** an authorized owner publishes the reviewed version and records its version/time without copying secrets.
7. **Verify the live configuration.** Read the full published Configs API state or inspect the RTBF Deletion tab, then compare it with the approved draft. **Done when:** every intended template is visible in the live configuration and there are no unexpected entries.
8. **Run the isolated end-to-end check.** In a separate test experience, populate synthetic standard and ordered records for a dummy account, submit the supported test request path, and observe the processed result. Check unrelated dummy records and each configured scope. **Done when:** all expected entries are removed, nonmatching entries remain, and evidence is recorded; tests are still not production approval.
9. **Route unsupported locations.** Use the documented signed right-to-erasure webhook or owned manual process for external personal data and unsupported schemas. Configure a secret and verify the HMAC-SHA256/Base64 signature over timestamp plus body; deduplicate `NotificationId` and reject stale timestamps. A custom endpoint must accept HTTPS POST and return 2xx within five seconds; Roblox retries failures five times and then stops, so retain an idempotent request record and manually reconcile missed events after downtime. The general security guide suggests a timestamp window around ten minutes; its sample uses five. The official deletion tutorial's sample calls currently use Open Cloud v1 endpoints labeled Beta/Not Recommended; check the current feature index and endpoint schemas before building an integration. **Done when:** no inventoried row is left without an assigned processing route, and any chosen API version is supported by a current reference.
10. **Maintain on schema changes.** Update templates alongside key migrations and review them whenever a store, scope, key prefix, or external data location changes. **Done when:** the inventory and live template set share a dated owner/review record.

## Quality checks

- `{UserId}` is spelled and cased exactly; patterns match actual persisted names, scopes, and keys.
- Default scope is explicit in the pattern review.
- Whole-standard-store deletion is used only for a deliberate per-user store pattern.
- Draft read-back was checked before publishing; the live configuration was read back afterward.
- The prior configuration is recoverable and the publishing owner is authorized.
- Test records are synthetic and isolated from production.
- Every external/unsupported location has an authenticated fallback and retry/recovery owner.

## Pitfalls

- Assuming user-ID metadata can find a key whose name, scope, and store name do not contain a supported static pattern.
- Using `{userId}` or another case variant instead of `{UserId}`.
- Omitting a non-default scope or accidentally using the default store name as a scope.
- Replacing the draft configuration without preserving unrelated templates.
- Publishing a broad whole-store pattern that removes other users' data.
- Treating Open Cloud's stable entry-delete API as a substitute for configuring RTBF templates.
- Leaving a custom webhook offline without a missed-message recovery procedure.
- Copying the official webhook tutorial's legacy v1 deletion calls without checking their current Beta/Not Recommended status and the stable v2 alternatives.
- Treating an isolated test or a platform's processing notification as proof that unrelated external systems were covered.

## Lessons from tests


**Back:** [[Workflow Index]]
