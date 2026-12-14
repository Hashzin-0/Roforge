---
tags: [roblox, game-systems, inventory, tools]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/players
  - https://create.roblox.com/docs/players/tools
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
---
# Inventory Data Model and Equip Flow

Separate the saved inventory model from the instances used to show or equip items. A saved record should contain stable item IDs and only the fields needed to restore ownership and state; catalog definitions hold shared display and balance data. Keep ownership and equip decisions on the server, then replicate a safe inventory view to the client. Data stores can persist inventories, and remote requests must be validated server-side. [Data stores](https://create.roblox.com/docs/cloud-services/data-stores) · [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

## Suggested record shape

```lua
type OwnedItem = {
	instanceId: string,
	definitionId: string,
	level: number?,
	variant: string?,
}

type Inventory = {
	items: {OwnedItem},
	equippedBySlot: {[string]: string}, -- slot -> instanceId
}
```

This is an example schema, not a platform standard. Use unique `instanceId` values when duplicates can have different levels, rolls, or trade history. Store a definition ID when items share a catalog entry rather than copying the entire catalog into each profile.

## Equip flow

1. Client asks to equip an owned `instanceId` into a known slot.
2. Server checks that the ID belongs to the player, is usable, fits the slot, and does not violate loadout limits.
3. Server updates authoritative equipped state and creates any runtime Tool/model required for play.
4. Server replicates the accepted state; client renders selection and stats.
5. On respawn, restore runtime objects from saved equipped IDs, not from client-provided Instances.

Roblox `Tool` objects move between `Backpack` and `Character` when equipped. That built-in hotbar is useful for action tools, but a custom collection or loadout UI should still use a server-owned saved inventory. [Players](https://create.roblox.com/docs/players) · [In-game tools](https://create.roblox.com/docs/players/tools)

Define capacity, sorting, duplicate behavior, deletion confirmation, and recovery before implementing trading. See [[Player Data Persistence Basics]], [[Secure Client-Server Actions]], and [[Pets, Eggs, and Collection Indexes]].

**Back:** [[Game Systems Index]]
