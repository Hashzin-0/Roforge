# Launch checklist

What has to happen before Dimensions sells anything. Everything is built, and nothing is switched on. The full
procedure is in [[Monetization setup]], a copy of the project's `MONETIZATION_SETUP.md`.

## Sales (all off today)
- **The three switches** in `ReplicatedStorage/Monetization/MonetizationConfig.luau` are all `false`:
  `LiveSalesApproved` (the master switch), `GachaPaidPathResolved` and `RebirthCashLossAccepted`. The pass needs only
  the first; cash packs need all three.
- **Create the products** on the Creator Dashboard (create.roblox.com → Dimensions → Monetization):
  - under Passes: **2x Combat Cash**
  - under Developer Products: the **Small, Medium and Large Cash Packs**

  Paste each id into MonetizationConfig. Every id is `nil` today, and the store shows those rows as "NOT SET UP YET".
- **Decide the prices.** Proposed, not approved: 249 R$ for the pass, and 99 / 349 / 999 R$ for the packs. Cash
  amounts are also only proposed: 25,000 / 100,000 / 350,000.
- **Decide the rebirth problem** (it blocks the cash packs). A rebirth resets all cash
  (`RebirthConfig.CashPolicy = "Reset"`), so cash someone bought would vanish. Either accept it and say so in the
  packs' descriptions, or change the policy to `"Consume"`, which changes the game for everyone.
- **Self-Revive:** two products in `MonetizationConfig.Products`, ids `nil`. They grant `ReviveTokens` through
  receipts.
- **Emergency off:** set `LiveSalesApproved = false`. Receipts that were already paid still get fulfilled.

## Other ids
- **Badges:** the `BadgeConfig` ids are `nil`. Milestone toasts still show, but no badge is awarded until the ids are
  set.

## Before publishing
- Nothing live may depend on Studio betas (UIShadow text/inset, radial and conic gradients). Check the live look with
  `DevNoBetaUI` ([[Dev commands]]).
- The `Dev*` switches are for Studio only. Make sure none is set in the published place.
- The offers on the right side stay hidden until sales go live. Turn them on together with sales.
- Test on a phone. The touch layout is still to do ([[Dimensions/03 Roadmap/Dimensions Roadmap|Roadmap]]).
- Save and publish the place.

## Credits owed (before premium weapons go live)
- The KARAMBIT's model is CC BY 4.0: commercial use is fine, the author must be credited. Paste this into the game's description (there's no in-game credits screen yet):
  "Karambit" by Diamonddogkz (https://sketchfab.com/3d-models/karambit-dfd7606f189a413681305a39b8841ce8), licensed under CC BY 4.0 (http://creativecommons.org/licenses/by/4.0/). Resized and re-posed for first-person use.
- The MINI TURRET (WRENCH ability) model is CC BY 4.0 too (added 2026-11-14). Credit line:
  "Sci-Fi Turret" by JonasDelnaye (https://sketchfab.com/3d-models/sci-fi-turret-fe59a306020d4492b50eea6ec47226a3), licensed under CC BY 4.0 (http://creativecommons.org/licenses/by/4.0/). Rescaled, split, recoloured and given a Roblox stud surface.

## Update 2026-11-22: the store is created (all off sale)
The game now belongs to the **Heal CCU** group. All 35 passes and products exist on Roblox **off sale**, their ids are in
`MonetizationConfig`, and the place was saved as version 3980. Details: `Dimensions_handoff/monetization_2026-11-21/`
(`created.json` ids, `plan.json` prices and text, `audit.md` findings).

> [!warning] Before selling anything
> - **Licences:** the TESLA-GUN is Activision's model. RAY-GUN, GRAVITY-GUN, FISHBONES, RETRO-RAY and GUN-FISH use sounds
>   from CoD, Half-Life 2, MWII, Fallout and Isaac. Ten premium models have no recorded licence (notes on the laptop).
> - **Cash packs and 2X Run Cash:** decide the rebirth cash reset first.
> - **X2 Luck:** odds must show before purchase.
> - **Credit lines:** paste them into the game description (they're listed in `audit.md`).

**Clean to sell first:** 2X Combat Cash, VIP, Volcano, Glow Skins, Avatar Arms, Karambit, Butterfly-Knife, Nail-Gun,
Flamethrower, Workshop Bundle, Self Revive, X2 Coin.

**Go live:**
1. Set `LiveSalesApproved = true`.
2. Put the chosen items on sale (Creator Hub, or ask Claude).
3. Publish.
