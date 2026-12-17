---
tags: [roblox, game-systems, monetization, robux-transfers, receipts, security, persistence]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/monetization/robux-transfers
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
  - https://create.roblox.com/docs/production/monetization/roblox-plus
  - https://en.help.roblox.com/hc/en-us/articles/48510707796756-Sending-and-Receiving-Robux
  - https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/production/publishing/accessibility
---
# Roblox Platform Robux Transfers

## What this API does

Roblox's Transfers API opens a Roblox-controlled flow for one user to send Robux directly to another user. It is a platform money transfer, not a developer-product receipt, an experience-owned currency grant, or an item trade. The platform controls execution, eligibility checks, and the transfer UI. The experience can initiate the request and process sender/receiver receipts; it does not control settlement or see every platform transaction detail. [Robux transfers](https://create.roblox.com/docs/production/monetization/robux-transfers)

Current Creator Hub guidance says the sender must be a Roblox Plus subscriber, the receiver does not need Plus, each in-experience request must be 10–500 Robux, the recipient receives 90% and the experience receives 10%, and the experience's share is DevEx eligible. The platform support page separately lists dynamic daily/monthly caps, age-check requirements, linked-parent and approval requirements, and receiver acceptance. Treat those user eligibility rules and caps as platform-owned and changeable; check current Roblox help before release and let Roblox's prompt enforce them. [Roblox Plus](https://create.roblox.com/docs/production/monetization/roblox-plus) · [Sending and receiving Robux](https://en.help.roblox.com/hc/en-us/articles/48510707796756-Sending-and-Receiving-Robux)

Use this API when the intended action is truly a user-to-user Robux transfer and the experience benefits from a platform-managed flow. Use an in-experience trade for owned experience items and use developer products for items the buyer purchases from the experience. Do not describe the platform transfer as buying a specific game item unless a separate, receipt-backed reward contract is actually implemented.

## Server-side request flow

`MarketplaceService:PromptRobuxTransferAsync(sender, receiverUserId, amount)` is server-only, yields, requires a valid in-server sender, a positive integer amount, and returns a string `transferRequestId`. Current Creator Hub transfer guidance narrows the supported in-experience amount to 10–500 Robux. The call starts a platform prompt; the returned ID identifies the request and is not proof that it settled. [MarketplaceService](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService) · [Robux transfers](https://create.roblox.com/docs/production/monetization/robux-transfers)

Recommended request sequence:

1. Show the exact recipient account and Robux amount. The platform-controlled prompt is the final platform confirmation. Warn that a completed transfer is final; the current Support article says accepted transfers cannot be reversed. [Sending and receiving Robux](https://en.help.roblox.com/hc/en-us/articles/48510707796756-Sending-and-Receiving-Robux)
2. Have the client request only an action. The server validates sender, recipient UserId, integer amount, product/feature policy, rate limit, and moderation eligibility. Keep the sender from modifying the target or amount after confirmation. Roblox's API reference demonstrates server validation before calling the method. [MarketplaceService](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService) · [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)
3. Save a server-created `TransferIntentId` with sender, recipient, amount, and a fixed schema before prompting. This record is an experience audit trail, not proof of a completed transfer.
4. Call the method from a server Script. On return, persist the returned `TransferRequestId` with the intent before showing the request as tracked. Do not accept a request ID from the client.
5. Treat a thrown prompt call or missing ID as `StartUnknown` unless the error semantics prove it never started. Do not automatically open a replacement transfer; show that the platform did not provide a confirmed request ID and provide a safe retry/support path.
6. If a receipt arrives before the durable request mapping is readable, do not grant an experience reward. Return `NotProcessedYet` and reconcile by the same TransferRequestId later. This is a conservative recovery design; verify redelivery behavior in a safe test setup.

An intent record must not imitate the Roblox safety prompt or collect age/parent information. The platform checks sender and receiver eligibility and handles consent/approval. The current support article says users 16+ need an Age Check, users under 16 need a linked parent and parent/caregiver approval for each send or receive, and some regions require approval under 18. Requirements can change, so don't hard-code eligibility conclusions from age alone. [Sending and receiving Robux](https://en.help.roblox.com/hc/en-us/articles/48510707796756-Sending-and-Receiving-Robux)

## Sender and receiver receipts

Register `MarketplaceService:BindReceiptHandler()` separately for `Enum.ReceiptType.RobuxTransferSender` and `Enum.ReceiptType.RobuxTransferReceiver`. Each handler returns `Enum.ReceiptDecision.Processed` only after its own receipt work is complete; return `NotProcessedYet` when the player, mapping, profile, or durable save is unavailable. The developer-product `ProcessReceipt` callback is not a substitute for these transfer receipt types. The MarketplaceService reference's transfer sample warns that the same receipt can reach multiple servers and recommends a durable `UpdateAsync()` check keyed by TransferRequestId for persistent benefits. [MarketplaceService](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService) · [Robux transfers](https://create.roblox.com/docs/production/monetization/robux-transfers)

Both receipt types contain `TransferRequestId`, which matches the ID returned by the server method. Each receipt's `PlayerId` names the affected account: sender on the sender receipt, receiver on the receiver receipt. The transfer request record supplies the intended counterpart and amount when an experience needs to cross-check them. The sender and receiver receipts are delivered separately after the transfer settles. The receiver's receipt goes to their current server or next session if offline. The sender receipt is delivered when a synchronous transfer settles, or after receiver approval/the sender's next join when approval is required. [MarketplaceService](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService) · [Robux transfers](https://create.roblox.com/docs/production/monetization/robux-transfers)

If the experience awards an optional perk, first define the reward by side and fixed policy. Under that participant's session lock, save the reward and receipt marker together in the profile, then return `Processed`. A replay must find the marker and grant nothing again. A useful composite receipt key is `(ReceiptType, PlayerId, TransferRequestId)`. Both sides intentionally share one TransferRequestId, so a single global “request already rewarded” Boolean would incorrectly suppress the second side if both participants receive perks. This composite marker is an application-level design inference from the official paired-receipt contract; test it before use.

Do not wait for the other participant's profile to be online before resolving a participant's already-settled receipt. The two receipts are separate, and their profile writes are independent. If product design requires both sides to receive a coordinated bonus, store sender and receiver leg markers separately and reconcile them by TransferRequestId; do not claim atomicity across profiles. The default should be no added game reward unless it supports a clear game purpose and can be granted safely.

## Eligibility, rejection, and failures

- The platform prompt is responsible for Roblox Plus eligibility, age and parent approval, recipient acceptance, regions, and account limits. A returned TransferRequestId means “request identified,” not “transfer completed.” Only a settled sender or receiver receipt proves the corresponding side for an experience reward. [Robux transfers](https://create.roblox.com/docs/production/monetization/robux-transfers) · [Sending and receiving Robux](https://en.help.roblox.com/hc/en-us/articles/48510707796756-Sending-and-Receiving-Robux)
- Current help guidance says that recipient rejection, missing acceptance, parent rejection, or unmet age requirements can return/cancel the transfer. A completed transfer is final. Show pending and cancelled separately; don't promise a game reward before the corresponding receipt. The platform owns these rules and may change them.
- If a player's profile is unavailable, unlocked elsewhere, not loaded, or cannot save a reward and marker together, keep that side's receipt unresolved. Do not grant from an in-memory increment and acknowledge it later without durable idempotency.
- Store TransferRequestId and any cross-side intent mapping durably. Use the player's profile lock for profile mutations and ordered updates. If a write times out with unknown final state, retry the same IDs and inspect saved markers; don't make a second request just because the UI stopped waiting. See [[Player Data Persistence Basics]] and [[Session Locking and Shutdown Saves]].
- Do not put untrusted user-authored “transfer reason” text into the flow. Keep support logs limited to the IDs and states required to reconcile the platform receipts; analytics should not collect unnecessary identity data.

## UI and design checks

- Before the prompt, show the selected recipient's Roblox name/account and exact Robux amount, then ask the sender to review. Do not hide the fact that the experience receives a current 10% share.
- Explain that platform eligibility, receiver acceptance, or parent approval may leave a request pending or cancel it. Show only the Roblox prompt as platform confirmation; use receipt-backed state for any experience-specific perk.
- Do not imply that a transfer is refundable or reversible after completion. The Roblox prompt and platform help remain the authoritative flow.
- Support touch, keyboard/mouse, and controller focus with readable status text. Do not rely on sound, color, or animation alone. Keep platform-owned decisions outside the experience's recreated UI. See [[UI Foundations and Responsive Layout]], [[Gamepad and Console UI Navigation]], and [[Screen Shake and Camera Motion with Accessibility Controls]].
- Track only coarse server-confirmed states such as request-created, sender-receipt-processed, receiver-receipt-processed, or platform-prompt-error. Keep a reconciliation record for support, with restricted access and retention rules.

## Verification boundary

The workflow and matrix are plans. No Robux transfer, approval prompt, real purchase, profile mutation, Studio setup, or test was run. The transfer split, eligibility, request limits, and age rules are current documentation snapshots checked 2026-11-01 and must be rechecked before release.

**Back:** [[Game Systems Index]]
