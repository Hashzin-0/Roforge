---
tags: [roblox, workflow, monetization, robux-transfers, receipts, persistence, security, testing]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/monetization/robux-transfers
  - https://create.roblox.com/docs/reference/engine/classes/MarketplaceService
  - https://create.roblox.com/docs/production/monetization/roblox-plus
  - https://en.help.roblox.com/hc/en-us/articles/48510707796756-Sending-and-Receiving-Robux
  - https://create.roblox.com/docs/cloud-services/data-stores/player-data-purchasing
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/studio/testing-modes
---
# Workflow - Implement and Verify Roblox Robux Transfers

## Goal

Plan an in-experience Roblox platform Robux transfer using a server-owned request, Roblox's controlled prompt, a durable TransferRequestId, and separate sender/receiver receipt handlers. Optional experience perks must be receipt-backed and idempotent. Use [[Roblox Platform Robux Transfers]] and [[Robux Transfer Test Matrix]].

## Tools

- Roblox Studio in an isolated test experience and disposable test profiles; no live Robux transfer during this research phase
- [[Roblox Platform Robux Transfers]], [[Robux Transfer Test Matrix]], [[Roblox Purchase Receipt and Redeem Code Reward Delivery]]
- [MarketplaceService API](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService), [[Player Data Persistence Basics]], [[Session Locking and Shutdown Saves]], [[Secure Client-Server Actions]], [[UI Foundations and Responsive Layout]], [[Gamepad and Console UI Navigation]]
- Server logs with redacted TransferRequestId, profile snapshots, receipt results, and touch/desktop/controller captures

## Steps

1. **Choose the correct transfer type.** Decide whether the feature moves platform Robux, an experience-owned item, or a developer-product reward. **Done when:** the UI and data contracts name one platform and don't promise a Robux transfer as a game-item trade.
2. **Confirm current Creator Hub and Support rules.** Recheck the Roblox Plus sender requirement, amount bounds, recipient share, platform prompt, age/parent eligibility, acceptance, reversibility, and current aggregate limits. **Done when:** release notes use current values only and mark Support limits as changeable.
3. **Specify an exact confirmation view.** Show the recipient account, amount, platform conditions, and any optional game perk before starting the Roblox-controlled prompt. **Done when:** a sender can review the exact request and the game does not impersonate platform approval UI.
4. **Validate the client request on the server.** Derive the sender from `OnServerEvent`; validate a numeric integer receiver ID, amount within the current API range, rate limit, and feature/moderation state. **Done when:** clients cannot choose an arbitrary sender, bypass range checks, or claim a transfer completed.
5. **Persist a server-created pending intent.** Save a stable intent ID, sender, recipient, amount, and state before calling MarketplaceService. **Done when:** a server restart can distinguish an unprompted intent from a request with a returned TransferRequestId.
6. **Open the platform prompt from the server.** Call `PromptRobuxTransferAsync` inside `pcall`, retain the returned string ID, and durably associate it with the intent before reporting a tracked pending request. **Done when:** a client cannot supply the request ID and a thrown/ambiguous call cannot trigger an automatic duplicate prompt.
7. **Register both receipt handlers.** Bind one handler for `RobuxTransferSender` and one for `RobuxTransferReceiver`; use `ReceiptDecision` values and don't route them through developer-product `ProcessReceipt`. **Done when:** each receipt type has exactly one handler and identifies its own affected `PlayerId` and TransferRequestId.
8. **Grant an optional per-side reward once.** Under that player's session lock, apply the fixed reward and a composite `(receipt type, PlayerId, TransferRequestId)` marker, save, and then return `Processed`. Return `NotProcessedYet` if durable data is unavailable. **Done when:** replay or concurrent servers grant no duplicate and one side's receipt cannot consume the other's marker.
9. **Recover pending states and build accessible feedback.** Reconcile each receipt side separately after rejoin; keep prompt-open, transfer-pending, recipient approval, rejected, receipt-processed, and game-reward-saved states distinct. **Done when:** the UI never calls an initiated prompt a settled transfer and supports keyboard/mouse, touch, and controller focus.
10. **Run the planned cases safely.** Use an approved isolated setup with no production balances or profiles, and record unavailable platform failure injections as unrun. **Done when:** every runnable case has a build revision and evidence; no real-money transfer is used as routine test data.

## Quality checks

- `PromptRobuxTransferAsync` is called on the server only after server validation.
- TransferRequestId is stored from the server method result and never accepted from the client.
- Both sender and receiver receipt types are bound with `BindReceiptHandler` and `ReceiptDecision`.
- Transfer receipt processing proves settlement; prompt return alone does not.
- Optional per-participant reward and marker save together under that profile's lock.
- Idempotency scopes a shared TransferRequestId by participant and receipt type.
- Unavailable profiles or failed saves remain unresolved; no success is shown from memory alone.
- Platform policy, consent, acceptance, and account caps remain controlled by Roblox.
- The experience discloses current recipient/game payout split and treats account limits as changeable.
- All test cases remain planned until isolated evidence exists.

## Pitfalls

- Treating the returned TransferRequestId as proof the transfer settled.
- Granting rewards from the button press, client response, or an optimistic animation.
- Handling only one side's receipt or confusing `ReceiptDecision` with `ProductPurchaseDecision`.
- Using a single TransferRequestId completion Boolean for both sender and receiver perks.
- Trusting a client-selected amount or recipient without server validation.
- Recreating or bypassing the Roblox transfer, age-check, parental-consent, or recipient-acceptance UI.
- Hard-coding daily/monthly account caps from a help page that can change.
- Promising that an accepted transfer can be cancelled or reversed.
- Granting an experience perk before the receipt-backed per-user save is durable.
- Assuming two profiles, or one profile plus a global request record, are one atomic write.

## Lessons from tests

**Back:** [[Workflow Index]]
