---
tags: [roblox, game-systems, pets, eggs, collection]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/production/monetization/paid-random-items
  - https://create.roblox.com/docs/players/tools
---
# Pets, Eggs, and Collection Indexes

Treat a pet as an owned collection item with a catalog definition, not as a free-form client-created model. Keep display name, icon, rarity label, base stats, and model reference in server-controlled catalog data. Keep each owned pet's unique ID, definition ID, variant, level, and equipped state in the player's saved profile. See [[Inventory Data Model and Equip Flow]].

## Hatch flow

1. Client asks to hatch a known egg ID and quantity.
2. Server validates the egg is available, the player can afford it, inventory capacity allows the result, and policy allows the transaction if it involves paid random rewards.
3. Server deducts the cost, selects outcome(s) from the server-owned table, and records the resulting pet IDs durably.
4. Server returns the actual results; client plays the reveal animation and updates the index.

The client may preview odds and play a hatch animation, but it must not choose the pet or report a successful payment. A player's inventory is persistent data and remote-driven state changes need server checks. [Data stores](https://create.roblox.com/docs/cloud-services/data-stores) · [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

## Collection index behavior

- Show discovered and undiscovered entries without revealing hidden details the design intends to keep secret.
- For each owned duplicate, define whether copies stack or have separate instance IDs.
- Make equip slots, active pet limits, bonuses, and the source of each bonus clear in the UI.
- Keep collection completion rewards and event exclusives in server-controlled definitions.
- Ensure pet follow visuals are cosmetic and do not decide damage, currency, or collision outcomes.

An egg is a randomized item generator. If Robux or Robux-purchasable currency can buy or influence it, follow [[Paid Random Items and RNG Policy]] before designing the shop. Roblox specifically includes paid egg hatches and purchased luck modifiers in its paid-random-item examples. [Paid random items policy](https://create.roblox.com/docs/production/monetization/paid-random-items)

**Back:** [[Game Systems Index]]
