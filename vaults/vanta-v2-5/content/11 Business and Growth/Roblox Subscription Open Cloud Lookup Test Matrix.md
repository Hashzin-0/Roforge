---
tags: [roblox, business, subscriptions, open-cloud, security, testing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud/openapi.json
  - https://create.roblox.com/docs/cloud/auth/api-keys
  - https://create.roblox.com/docs/cloud/auth/oauth2-overview
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
  - https://create.roblox.com/docs/studio/testing-modes
---
# Roblox Subscription Open Cloud Lookup Test Matrix

Planned and unrun cases for [[Workflow - Query Roblox Subscription Status Through Open Cloud]]. This Beta endpoint is not a live production entitlement dependency. Use an isolated test universe and disposable identities. Do not create API keys, exercise production credentials, query another real user's subscription, change a live plan, or persist full response payloads. Record OpenAPI revision/date, test identity category, permission type, view parameter, redacted HTTP status/error category, expected/actual fields, and evidence of whether any profile changed.

| ID | Setup and action | Expected result | Evidence to capture |
|---|---|---|---|
| SUBCLOUD-01 | Inspect the documented route and use a known test universe/product/subscriber mapping | Request path uses the configured universe, product, and subscriber ID in the correct segments | Redacted path template and mapping source |
| SUBCLOUD-02 | Compare subscription_id to the subscribed user's ID in an authorized test fixture | Mapping follows the published schema; unrelated user IDs cannot be substituted | Test identity category, mapping evidence |
| SUBCLOUD-03 | Request the default BASIC view with approved test auth | Minimum documented status fields are returned or a clear schema mismatch is recorded | View, sanitized field names |
| SUBCLOUD-04 | Compare BASIC response property names with the published full Subscription schema | The active field and renewal field are explicitly validated; missing/ambiguous name stays Unknown | OpenAPI revision, normalized fields |
| SUBCLOUD-05 | Request FULL in an isolated test fixture, then parse only selected fields | Status, state, and needed timestamps can be read while provider/platform/raw response are discarded | Redacted parser output, zero raw persistence |
| SUBCLOUD-06 | Test an active subscription with renewal on | Active access and renewal intent are represented separately | Normalized state |
| SUBCLOUD-07 | Test an active subscription with renewal off | Current access remains active while willRenew is false | State, no early revoke |
| SUBCLOUD-08 | Test SUBSCRIBED_RENEWAL_PAYMENT_PENDING | Current schema's active semantics are handled without treating it as expired | State and normalized access |
| SUBCLOUD-09 | Test EXPIRED with documented expiration details | Successful verified inactive state is distinguishable from missing/error data | State, reason category |
| SUBCLOUD-10 | Request an unknown product/subscription or unauthorized universe | Not-found/permission outcome remains Unknown; no entitlement mutation | Sanitized HTTP category, profile unchanged |
| SUBCLOUD-11 | Attempt OAuth self-read with a subscription_id different from the requesting user | Authorization does not permit arbitrary subscriber lookup | Scope category, rejection |
| SUBCLOUD-12 | Attempt authorized all-universe read only in a disposable environment | Required universe:write access is explicit and reviewed before use | Scope/permission record |
| SUBCLOUD-13 | Compare API-key endpoint availability with Roblox HttpService support metadata | API key call is made only from the approved external backend, never the place/client | Architecture record |
| SUBCLOUD-14 | Simulate rate limiting at the documented Beta boundary | 429 invokes bounded backoff and does not change entitlement | Retry trace, unchanged profile |
| SUBCLOUD-15 | Simulate backend timeout or Open Cloud service failure | State remains Unknown/retryable; API failure is not inactive | Error category, no false revoke |
| SUBCLOUD-16 | Deliver a webhook for a user with no active Player, then query only with approved backend permission | Lookup may support restricted operations review; webhook processing still does not write the offline profile | Inbox record, no profile write |
| SUBCLOUD-17 | Player joins after an offline backend lookup | Experience server performs its own MarketplaceService status check and profile-owner mutation | Join query, session-lock save |
| SUBCLOUD-18 | Compare Cloud Beta snapshot and MarketplaceService live status for a disposable test user | Differences are logged for review; no source silently overrides the other | Redacted comparison and decision |
| SUBCLOUD-19 | Inspect normal logs and retention after FULL response handling | No credentials, raw response, precise payment details, or unnecessary provider/platform fields remain | Redacted log sample, retention |
| SUBCLOUD-20 | Recheck after a Creator Hub/OpenAPI schema revision | Parser changes only through reviewed versioning; unknown fields do not become entitlement authority | Schema diff, parser version |

All cases are planned and unrun. OpenAPI is actively maintained and the endpoint is Beta; a matrix pass would not establish long-term platform stability.

**Back:** [[Business Index]]

