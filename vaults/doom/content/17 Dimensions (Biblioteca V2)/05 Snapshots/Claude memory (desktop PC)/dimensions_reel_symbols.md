---
name: dimensions-reel-symbols
description: Slot-machine reel symbols colour = rolled rarity (gold always Legendary); per-machine ReelRecolor in GachaData repaints symbols client-side for Epic/Mythic; Neon-tuned ReelColors
metadata:
  node_type: memory
  type: project
  originSessionId: 97596c4a-1874-4245-ba72-a806fc989b6f
  modified: 2026-10-14T19:41:03.059Z
---

User (2026-10-14): on slot machines 2 and 3 (Scrap Mk II/Mk III) they rolled an Epic from a yellow symbol and wanted rarities to match the symbol colours. Cause: the cabinets only have gray/green/blue/gold symbols (scorpion/spas12/m16/ak47; Melee: bat/cleaver/axe/katana), 8 slots per reel, and Epic/Mythic fell back to the gold slot. The same bug was on the Mk I and Melee too, so all four were fixed.

How it's built:
- **GachaData:** each machine's `Presentation.ReelRecolor` is a list of `{From = gun, To = rarity}` steps. On every reel, each step takes the first unused slot of that gun, in order round the drum.
  - Mk I, Mk II and Melee: one m16 (or axe) becomes Epic.
  - Mk III (no Commons): the scorpion becomes Epic, and of its three ak47s, one becomes Mythic and one Epic.
- **Colours:** `GachaData.ReelColors` holds Neon-tuned colours, Epic (118,38,255) and Mythic (255,34,58). The UI RarityColors lavender and pink both washed out to pink under Neon; checked on the Mk II and Mk III cabinets in Studio. Other rarities use RarityColors.
- **MachineController:** `paintSymbols(model)` runs in `parkMachine` (after RequestStreamAroundAsync) and at the start of `ensureReels`. It recolours the `sym_*_body` MeshParts and sets a `ReelRarity` attribute on the slot. On the Mk I, slots are bare marker Parts and the body mesh is found within 1.5 studs. `ensureReels` prefers `ReelRarity` over RARITY_BY_SYMBOL.
- **Scope:** the paint happens client-side at runtime only, so the place file is unchanged.

Compiled and synced. Not yet spun in Play.
