---
tags: [prompts, ui, ux, mobile, monetization, thumbnails, deepwork]
updated: 2026-12-09
---

# Prompt Pack: UI, Mobile Ergonomics & Monetization (P55–P59)

Aligned with `01 UI/Roblox UI Engineering Guide (2026).md`, `11 Business and Growth/Monetization and Economy Guide (2026).md`, `Skills/fwjelaa-core/fwjelaa-ui-builder`, and `16 Prompts/AI_QUALITY_GATES.md`.

---

### P55 · Build a Phone-First Responsive HUD (PC / Mobile / Console)
```
GOAL     Design and build the main gameplay HUD so it stays crisp and tappable on phones without cluttering PC screens.
INPUTS   HUD elements (HP, currency, hotbar, quest, settings): [ELEMENTS]
         Locked game art style & palette (hex): [STYLE_AND_PALETTE]
STEPS    1. Read 01 UI/Roblox UI Engineering Guide (2026).md and 16 Prompts/AI_QUALITY_GATES.md (Gate 4).
         2. Use Scale sizing + UIAspectRatioConstraint + UISizeConstraint + UIPadding + SafeArea (ScreenInsets.CoreUISafeInsets).
         3. Keep mobile touch targets >= 44x44 px equivalent and clear of Roblox thumbstick/jump zones.
         4. Drive keycap hints dynamically from InputAction.PreferredBinding (IAS) on PC/Console and hide keycaps on Touch.
         5. Test in Studio Device Emulator at iPhone SE, iPad, and 1080p PC resolutions.
PROOF    3 Studio screenshots (phone, tablet, 1080p) proving zero clipping, zero overlap, and readable typography.
NEVER    Build offset-only pixel layouts or stack 6+ noisy bars across the top of a phone screen.
REPORT   Hierarchy tree, constraint values, and device test results.
```

### P56 · Build a Tactile Shop / Inventory UI with Micro-Interaction Juice
```
GOAL     Build ONE clean Shop or Inventory modal with hover/press tweens, rarity framing, and instant audio/haptic feedback.
INPUTS   Screen type (Shop / Inventory / Gacha / Upgrade): [SCREEN_TYPE]
         Item card fields (icon, name, rarity, price, stats): [FIELDS]
STEPS    1. Separate layout components from data-binding logic (--!strict Luau controller).
         2. Add crisp TweenService feedback (0.08s–0.14s Quint/Back easing on hover/press/open) + UIClick HapticEffect + subtle UI AudioFader SFX.
         3. Support scrolling grids via UIGridLayout + AutomaticCanvasSize without manual canvas math bugs.
         4. Include clear empty, loading, error, and "cannot afford" states.
PROOF    Playtest video/screenshots of open, scroll, select, purchase-fail, and purchase-success states.
NEVER    Trust client UI click data for item prices or ownership—always verify purchase on the server.
REPORT   UI hierarchy, controller API, and state table.
```

### P57 · Implement Server-Safe Monetization (GamePasses & DevProducts)
```
GOAL     Wire MarketplaceService GamePasses and Developer Products with idempotent ProcessReceipt handling and zero double-grants.
INPUTS   Product list (ID, type, reward): [PRODUCTS]
         DataStore save module: [SAVE_MODULE]
STEPS    1. Read 11 Business and Growth/Monetization and Economy Guide (2026).md and 07 Luau and Engine/DataStore and MemoryStoreService Limits and Patterns (2026).md.
         2. Implement MarketplaceService.ProcessReceipt strictly on the server, storing processed PurchaseIds in player DataStore via UpdateAsync BEFORE returning Enum.ProductPurchaseDecision.PurchaseGranted.
         3. Return NotProcessedYet on transient save failure so Roblox retries safely without losing the buyer's Robux.
         4. Cache GamePass ownership on PlayerAdded and update live on PromptGamePassPurchaseFinished (verify server-side via UserOwnsGamePassAsync).
         5. Test every product in Studio Playtest and simulate a duplicate receipt callback.
PROOF    Server test log showing first grant = PASS, duplicate PurchaseId = idempotent skip, and save failure = NotProcessedYet.
NEVER    Grant currency/items from a client RemoteEvent or return PurchaseGranted before the save succeeds.
REPORT   Receipt handler path, idempotency window, and edge cases verified.
```

### P58 · Audit & Fix UI Performance and Accessibility
```
GOAL     Audit existing ScreenGuis for layout thrashing, readability failures, and accessibility gaps.
INPUTS   Target StarterGui / PlayerGui: [TARGET]
STEPS    1. Flag per-frame Tween/Property spam on invisible GUIs, unclipped ScrollingFrames, low-contrast text, and missing UIScale constraints.
         2. Add a Settings toggle panel covering: Audio Buses (Master/Music/SFX/UI), Screen Shake scale, Haptics ON/OFF, and Low-VFX mode.
         3. Verify keyboard/gamepad focus navigation (Selectable / SelectionGroup) works on primary menus.
PROOF    Before/after issue list and Studio screenshot of the unified Settings panel.
NEVER    Leave hidden frames running RenderStepped loops in the background.
REPORT   Issues fixed and settings keys persisted to player DataStore.
```

### P59 · High-CTR Thumbnail & Icon Production Brief
```
GOAL     Produce a testable Roblox game Icon (512x512) and Thumbnail (1920x1080) brief anchored in real in-game content.
INPUTS   Game core fantasy in 1 line: [FANTASY]
         Hero character/prop/environment: [HERO_SUBJECT]
         Locked game art style: [STYLE]
STEPS    1. Define ONE focal subject, ONE clear action/emotion, high figure-ground contrast, and max 3 dominant colors.
         2. Design for small-card readability first (test legibility at 150x150px thumbnail card size).
         3. Keep zero tiny unreadable text; if using a logo/badge, keep it <= 2 words with bold stroke/contrast.
         4. Write 2 distinct A/B test variants (e.g., Action Moment vs. Reward/Progression Showcase) to test with Roblox Thumbnail Personalization / Ads.
PROOF    Structured brief + card-size readability checklist for both A/B variants.
NEVER    Promise fake gameplay that doesn't exist in the first 3 minutes or invent CTR percentages before running real tests.
REPORT   Saved brief path and A/B test hypothesis.
```
