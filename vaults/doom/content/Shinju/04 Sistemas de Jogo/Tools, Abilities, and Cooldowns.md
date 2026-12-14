---
tags: [roblox, game-systems, tools, abilities]
updated: 2026-12-04
sources:
  - https://create.roblox.com/docs/players/tools
  - https://create.roblox.com/docs/scripting/events/remote
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://www.youtube.com/watch?v=c6XeKgQFqik
---
# Tools, Abilities, and Cooldowns

Roblox `Tool` events such as `Equipped`, `Unequipped`, and `Activated` detect player input on the client. Most tools use a LocalScript for input/aim and a server Script for world effects, connected through a RemoteEvent. [In-game tools](https://create.roblox.com/docs/players/tools)

## Ability request pattern

The client sends an ability ID and minimal aim/target data. The server resolves the ID from its own loadout, verifies the player owns and equipped it, checks alive/action state, cooldown, resource cost, range, and target validity, then applies the effect. The server sends an accepted result for UI and other clients. [Remote events](https://create.roblox.com/docs/scripting/events/remote) · [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

Store cooldown end times and charges on the server. Display a local countdown for responsiveness, but reconcile from the server's accepted state. Key cooldowns by player and ability; clear transient state on death/round end. Use server time consistently when comparing expiry values.

## Tool lifecycle checks

- Disable or reject activation while unequipped, reloading, stunned, dead, or in a non-combat round state.
- Stop charge-up actions when input releases or the Tool is unequipped.
- Prevent duplicate activation requests with server cooldowns and per-action tokens.
- Use animation markers for presentation timing, but do not let a client marker apply damage.
- For mobile/console, expose the same action through platform-appropriate input bindings.

Roblox's tool guide explicitly splits local input from server effects and uses remotes for the boundary. See [[Combat, Hitboxes, and Guns]].

## Ability practice reference

In Shinsei, an ability list shows input hints. The Earth Wall practice HUD shows the selected move, its input sequence, and a point total. The narrator says either mouse button can finish the move. [Input explanation at 0:09](https://www.youtube.com/watch?v=c6XeKgQFqik&t=9s) · [Ability list at 0:15](https://www.youtube.com/watch?v=c6XeKgQFqik&t=15s) · [Practice HUD at 0:22](https://www.youtube.com/watch?v=c6XeKgQFqik&t=22s)

For an original training mode, keep the selected ability, the input hint, and progress feedback visible during practice. If a move needs a separate confirmation action, show the control for the player's current input device.

**Back:** [[Game Systems Index]]
