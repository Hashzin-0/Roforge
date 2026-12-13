# Monetization Setup (Phase 12)

**Live sales are OFF.** Nothing in this game can be bought right now, by design. This document is the
checklist for turning it on, and the procedure for turning it off again in a hurry.

---

## 1. Where everything lives

| Thing | File |
|---|---|
| The catalog + every switch | `ReplicatedStorage/Monetization/MonetizationConfig.luau` |
| Receipts, pass ownership, prompts | `ServerScriptService/Monetization/PurchaseService.luau` |
| Startup + config validation | `ServerScriptService/Monetization/Bootstrap.legacy.luau` |
| Studio-only tests | `ServerScriptService/Monetization/MonetizationTest.luau` |
| Store window | `StarterPlayerScripts/UI/StoreController.luau` |
| Receipt ledger in the save | `ServerScriptService/Data/ProfileSchema.luau` → `Profile.Purchases` |

You only ever edit `MonetizationConfig.luau` for day-to-day changes.

---

## 2. The three switches

All three are in `MonetizationConfig.luau` and all three are currently `false`.

```lua
MonetizationConfig.LiveSalesApproved      = false  -- master: may we sell anything at all?
MonetizationConfig.GachaPaidPathResolved  = false  -- cash packs: paid-random-item work done?
MonetizationConfig.RebirthCashLossAccepted = false -- cash packs: rebirth wipes purchased cash - accepted?
```

**The pass only needs `LiveSalesApproved`.** Cash packs need all three.

Turning a product off **never** stops its outstanding receipts being fulfilled. That separation is the
whole point of the design — see §6.

---

## 3. Creating the products on the Creator Dashboard

Passes and developer products are created in two different places. Do not mix them up: a Pass ID used as a
Product ID (or the reverse) will not resolve, and the code deliberately refuses rather than guessing.

### The pass (2× Combat Cash)

1. Go to <https://create.roblox.com> → select **Dimensions**.
2. Left sidebar → **Monetization → Passes**.
3. **Create a Pass** → upload a 512×512 PNG icon, set the name and description.
4. Save, then open the pass and **set its price** (passes are created unpriced; it is a separate step).
5. Copy the **Pass ID** from the URL or the pass's page.
6. Paste it into `MonetizationConfig.Passes.Pass2xCombatCash.Id`.

### The three cash packs

1. Same experience → **Monetization → Developer Products**.
2. **Create a Developer Product** for each pack — name, description, icon, price.
3. Copy each **Product ID**.
4. Paste them into `MonetizationConfig.Products.CashSmall / CashMedium / CashLarge` → `.Id`.

### Suggested names and descriptions

| Key | Name | Description |
|---|---|---|
| `Pass2xCombatCash` | 2x Combat Cash | Permanently doubles the Cash you earn from killing mobs. Does not affect daily rewards, playtime rewards or cash packs. |
| `CashSmall` | Small Cash Pack | 25,000 Cash. |
| `CashMedium` | Medium Cash Pack | 100,000 Cash. |
| `CashLarge` | Large Cash Pack | 350,000 Cash. |

If a rebirth still resets cash when you launch, the pack descriptions **must** say so (see §5).

---

## 4. Still needs your decision

| Decision | Status |
|---|---|
| Robux prices for all four items | **Not decided.** Proposed: 249 / 99 / 349 / 999 R$ |
| Cash amounts per pack | **Proposed**, not approved: 25,000 / 100,000 / 350,000 |
| All four Roblox IDs | **Not created.** Nothing is configured |
| Accept that rebirth destroys purchased Cash | **Not answered** (see §5) |
| Pass scope: kills only | **Needs confirming** — there is no wave-completion cash reward in the game |

Nothing here has been guessed into the catalog. Every `Id` is `nil`, which the code treats as
*unconfigured → unavailable*, and the store renders those rows as **NOT SET UP YET** with no price.

---

## 5. The rebirth problem (blocks cash packs)

`RebirthConfig.CashPolicy = "Reset"` — a rebirth **zeroes the entire Cash balance**. Purchased Cash is
not special-cased anywhere, so:

> A player buys the 350,000 pack, rebirths, and the cash is gone.

Three ways forward. Pick one before enabling packs:

1. **Accept it.** Set `RebirthCashLossAccepted = true` and state it plainly in both the pack descriptions
   and the rebirth confirmation UI.
2. **Change the policy** to `"Consume"` — rebirth deducts only the 100,000 requirement and the player
   keeps the surplus. This is a game-design change and affects all players, not just buyers.
3. **A separate purchased-cash balance.** Not recommended and not built: it doubles every economy code
   path and the spec explicitly warns against inventing a second currency.

---

## 6. Turning sales off in an emergency

```lua
-- In MonetizationConfig.luau
MonetizationConfig.LiveSalesApproved = false
```

That is the whole procedure. It takes effect on the next server start.

**What it does:** the store shows every offer as unavailable and `PurchaseService:Prompt` refuses, so no
new purchase prompt can open.

**What it deliberately does NOT do:** stop fulfilment. `ProcessReceipt` resolves through
`MonetizationConfig.GrantForProductId`, which has no sales gate at all. Anyone who already paid still gets
their cash, including purchases that were in flight when you flipped the switch.

To retire a single product instead, set its `Offered = false` **and keep its `Id`**. Deleting a sold
`ProductId` would leave legitimate receipts permanently unresolvable — Roblox would retry them forever and
the player would never be paid.

---

## 7. Testing

### Mocks (free, Studio, safe)

```lua
require(game.ServerScriptService.Monetization.MonetizationTest).Run()
```

Command bar, **Server** context, during a playtest. Covers: unknown product is not acknowledged, a valid
receipt grants exactly the configured amount, a replayed `PurchaseId` does not pay twice, a distinct
`PurchaseId` does, spending the cash does not reopen the receipt, an unofferable product still fulfils,
and an unowned pass multiplies by 1.

These never touch `MarketplaceService` and cannot interfere with a real purchase.

### Real purchases (cost Robux — needs your approval)

Mocks prove the logic, **not** that billing works. Still required before launch:

- Buy the pass on a real account; confirm the benefit applies and does not stack on rejoin.
- Buy each cash pack once; confirm the exact amount lands and survives a rejoin.
- Cancel a prompt; confirm nothing is granted.
- Two clients trading, if trading stays on.

Use a **separate test place** for anything destructive: Studio shares DataStores with the live experience.

---

## 8. Before you can call this launch-ready

- [ ] Four Roblox IDs created and pasted in
- [ ] Prices and pack amounts approved
- [ ] Rebirth cash behaviour decided and disclosed
- [ ] `GachaPaidPathResolved` — requires per-outcome odds disclosure and an
      `ArePaidRandomItemsRestricted` check in `GachaService`, because buying Cash turns the scrap machine
      into a paid random item generator
- [ ] `TradeConfig.PaidItemsExist = true` once any Robux path exists
- [ ] Real purchase tests passed
- [ ] `LiveSalesApproved = true`
