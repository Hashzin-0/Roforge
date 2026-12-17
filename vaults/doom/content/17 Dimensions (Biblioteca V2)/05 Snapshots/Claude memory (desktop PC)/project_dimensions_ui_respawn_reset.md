---
name: project-dimensions-ui-respawn-reset
description: Dimensions' UI lives in StarterGui.UI folders, so every one of its ScreenGuis is deleted and re-cloned on each respawn; controllers must clone to PlayerGui or re-attach
metadata:
  type: project
---

Dimensions keeps its UI at `StarterGui.UI/<Section>/<Name>Gui`, which means every one of those ScreenGuis is deleted and re-cloned on each respawn: `ResetOnSpawn = false` only protects a ScreenGui that is a **direct child** of StarterGui (official `LayerCollector.ResetOnSpawn` docs; a nested one "will delete itself when the player's character respawns again"). Any controller that captures its GUI, or a HUD button, once at startup goes dead after the player's first death.

**Why:** this is what silently broke the hotbar, and (found 2026-09-15) the MAPS / Inventory / Rebirth / Talent buttons plus the gacha machine's HUD hiding. It is invisible in a single-life playtest, so it will keep recurring in new UI unless one of the two patterns below is used.

**How to apply:** two proven patterns exist in the repo. (1) Re-attach per copy: HUDController, HUDButtonFX, WaveHUDController and HotbarController watch `playerGui.DescendantAdded` for their GUI's name and rebuild/rebind. (2) Persistent window: ShopController, RebirthController, TalentController and InventoryController clone their template ScreenGui into a copy parented straight to PlayerGui (`ShopWindow`, `RebirthWindow`, `TalentWindow`, `InventoryWindow`) and bind HUD buttons on every copy that appears. Anything that reads a HUD/Wave GUI must resolve it at use time, never capture it. See [[Dimensions/05 Snapshots/Claude memory (desktop PC)/project_dimensions_ui_style|project-dimensions-ui-style]].
