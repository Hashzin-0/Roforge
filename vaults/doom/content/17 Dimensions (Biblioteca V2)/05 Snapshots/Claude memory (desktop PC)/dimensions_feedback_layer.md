---
name: dimensions_feedback_layer
description: "2026-11-10 UI/Feedback (Deny/Notify/Purchase/Ready/Tap) + 8 UISfx entries reusing in-game ids; wired into 26 files by 3 agents; draw floating words in the TARGET's ScreenGui (inset trap); dev switches; backups"
metadata:
  node_type: memory
  type: project
  originSessionId: f0813ac6-9976-4110-9255-2ce221f5ceb6
  modified: 2026-11-10T07:52:27.129Z
---

Asked 2026-11-10: "make simple actions more satisfying ... find every action that lacks visual feedback and add clear responses for purchases, upgrades and completed task".

- `StarterPlayerScripts/UI/Feedback.luau`: Deny(target?, reason?), Notify(head, line?, kind info|good|bad, icon?) (queued toast hung via UI/TopStrip), Purchase(target?, text?), Ready(head, line?, target?), Tap(target?). Its own ScreenGui "Feedback" (DisplayOrder 45).
- UISfx got Purchase/Spend (KaChing 131886985), CashTick (138090647930091), Deny (Error id), Notify (QuestTracker chime 9125670504), Unlock (Milestone 1840076509), HoldTick (tick 114475771299615), Trigger (Stamp 9113477342) - no new assets - and `UISfx.Play(name, volumeScale?, pitch?)` + Entry.Speed.
- **Traps measured in Play:** (1) RetroHUD.hudScale is ~0.45 on a 650-px window, so toast/words are drawn at x1.55 (GROW) or they're ~8 px tall. (2) ScreenGuis measure from different tops (HUDGui IgnoreGuiInset/DeviceSafeInsets vs CoreUISafeInsets): converting put the words ~60 px off; now words/sparkles are drawn in the target's own ScreenGui at AbsolutePosition - screen.AbsolutePosition.
- Wired by three agents (purchases/economy, prompts/upgrades/progress, social/inputs) across 26 files; server changes are words-only messages (PurchaseService "Granted"/"Refused" on its State remote, PackAPunch "Refused" Busy/Downed, ChallengeService "Refused" with reasons, DownedService "BuyRefused", TradeService "InviteEnded", PartyService notice Tone). Bugs fixed: StoreController credited any cash delta equal to a pack's Cash; declined trade invites left the inviter on WAITING.
- Studio-only switches (LocalPlayer attrs): DevReadyMoment, DevStorePurchase, DevRunDoubled, DevDownedBuy, DevSettingsDrop.
- Backups of every pre-change file: `Dimensions_handoff/_backups/feedback_2026-11-10/`. Not yet tested: 2-player trade/party, phones.
