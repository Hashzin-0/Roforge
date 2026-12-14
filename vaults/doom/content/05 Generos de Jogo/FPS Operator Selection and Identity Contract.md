---
tags: [roblox, fps, operators, loadout, server-authority]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/projects/client-server
  - https://create.roblox.com/docs/scripting/security/client-server-boundary
  - https://create.roblox.com/docs/cloud-services/data-stores
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/input/gamepad
  - https://create.roblox.com/docs/players/tools
---
# FPS Operator Selection and Identity Contract

The target brief asks for an operator screen, but it does not define the operator roster, ownership rules, abilities, or whether operators change gameplay. Keep those as explicit project decisions in [[FPS Port Target Decision Register]]. This note describes the data and authority boundary so the screen can be built without assuming that operator choice means a combat class.

## Decide what an operator changes

| Option | Operator selection changes | Extra systems required | Target status |
|---|---|---|---|
| Cosmetic identity | Portrait, character appearance, animation set, or other presentation-only identity | Catalog, ownership/eligibility, asset resolution, server-accepted selection | Not confirmed |
| Ability-bearing role | Presentation plus a defined set of gameplay abilities or constraints | Ability IDs, server validation, cooldown/resources, balance and regression tests | Not confirmed |

The research phase does not select either policy. Cosmetic-only selection reduces combat balancing and ability-validation work, while ability-bearing operators add role strategy and require explicit server rules, counterplay, and balance checks. Preserve both as options in [[FPS Port Target Decision Register]] until Vanta chooses the game's design. If ability-bearing roles are selected, use [[Tools, Abilities, and Cooldowns]] and add role-specific server and balance cases before calling the roster ready.

## Keep catalog, profile, and live character separate

The server catalog defines operator identity and its permitted behavior. The persistent profile stores stable IDs only, such as `UnlockedOperatorIds` and `EquippedOperatorId`; it should not copy the full definition or asset metadata. Runtime character models and active ability state belong to the server's match/life systems. This separation matches the vault's client-server and versioned-profile contracts. [Client-server model](https://create.roblox.com/docs/projects/client-server) · [Data stores](https://create.roblox.com/docs/cloud-services/data-stores)

Store one configured `DefaultOperatorId` for each scope where the roster differs, such as game mode or team. The default must be a valid, selectable starter choice for a new profile. On load, preserve a saved ID only if it still exists and the player is eligible; otherwise use the configured default only if it is valid for that player and mode. If the configured default is invalid, stop deploy and report a configuration error instead of silently granting a locked operator. A migration updates the saved ID and schema version once, then saves through the profile system's normal retry/lock rules.

Suggested catalog fields:

| Field | Purpose |
|---|---|
| `OperatorId` | Stable internal key; not a display name or Roblox asset ID |
| `DisplayNameKey`, `DescriptionKey` | Localization-table keys for complete strings |
| `PresentationMode` | Explicit `CosmeticOnly` or `AbilityBearing` project value |
| `PortraitAssetId`, optional `CharacterModelAssetId` | Presentation assets resolved from the approved catalog/manifest |
| `AllowedModeIds`, optional `TeamIds` | Server-side eligibility constraints for the active match |
| `AbilityIds` | Empty for cosmetic-only; server-resolved list for ability-bearing roles |
| `UnlockRuleId` | Reference to a server-owned unlock/ownership rule; never trust a client-supplied rule |
| `DefinitionVersion` | Supports catalog review and compatibility handling |

Keep a catalog-level `CatalogVersion` separate from each definition version. Include the expected catalog version in a selection request so the server can return a stale-catalog response and refresh the list before applying a choice. Store a profile schema version with saved operator IDs; migrate IDs deliberately when catalog entries are retired or renamed. An `OperatorId` is an internal key and should not be recycled for a different identity.

The client's selection request should contain a stable operator ID and the relevant menu/match request version, not a model instance, owned flag, price, ability list, or damage value. Remote input must be validated server-side for type, catalog membership, player eligibility, current phase, mode/team compatibility, and rate/duplicate state. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

## Selection flow

1. The server sends a presentation-safe list of operators currently selectable for the player's mode, team, and ownership state.
2. The UI highlights the accepted selection. Preview changes are local cosmetics and do not equip or grant anything.
3. On confirm, the client requests an `OperatorId`. The server rechecks the current match phase, catalog version, ownership/unlock rule, roster restrictions, and any weapon compatibility.
4. The server commits `EquippedOperatorId` only in an allowed lobby/loadout state and returns the accepted ID plus a request/version token.
5. The UI reconciles to that response. If the server rejects an unknown, stale, unowned, or phase-locked selection, the old accepted choice stays active and the reason is visible.
6. Deploy freezes the chosen operator for that round. A mid-round change is rejected unless a later ruleset explicitly allows it.

Roblox's client-server guidance requires the server to validate state-changing requests; the server, not the UI preview, owns the accepted choice. [Client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary)

For ability-bearing roles, the server resolves `AbilityId` from the chosen operator's catalog entry. It checks phase, life state, cooldown, charges/resources, request rate, duplicate token, and any target or range rule before applying an effect. The client may ask to use an ability, but it cannot provide the authoritative cooldown, resource cost, target result, or effect. Cosmetic-only mode has no operator ability request path.

## Screen and accessibility rules

Render selection as explicit states that can combine where appropriate (for example, the default can also be selected):

| State | UI behavior |
|---|---|
| Available | Choice can be previewed; confirm is enabled only when the player is eligible. |
| Selected | Show the server-accepted operator and distinguish it from a local preview. |
| Locked/unowned | Show the unavailable state and a reason/action only if the unlock path is known; do not imply ownership from a client flag. |
| Default | Mark the configured starter choice and use it during new-profile resolution. |
| Loading | Disable confirm and show that the accepted profile/catalog state is still resolving. |
| Rejected | Keep the prior accepted choice, show a useful reason, and refresh stale catalog data when needed. |
| Deploy-ready | Confirm that the server-accepted operator is eligible for this mode and frozen for the coming round. |

Show the operator's name, portrait/model preview, availability, and selected state. Show role/ability details only when the operator catalog actually defines gameplay abilities. Keep text separate from image assets. Exact card count, copy, category names, and visual style are not confirmed by the target brief. Use the existing [[Menu, Lobby, Loadout, and Deploy Screens]] and [[Target Input Mapping for FPS TD and Collection UI]] recipes for layout and controller focus. Roblox's adaptive design guidance covers directional focus across input types. [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design) · [Gamepad input](https://create.roblox.com/docs/input/gamepad)

For the visual treatment of available, selected, focused, pending, rejected, unavailable, and invalid-saved-ID states, see [[FPS Loadout Card State Visual Recipes]].

## Planned regression cases

These cases are **Not run** because the target FPS has not been built.

| ID | Setup/action | Expected result | Status |
|---|---|---|---|
| FPS-OP-01 | Load a new profile with the documented default selection. | The server resolves the same default operator in catalog, loadout UI, and deploy state. | Not run |
| FPS-OP-02 | Select an eligible operator in the loadout phase and confirm. | Server returns one accepted stable ID; profile and UI agree. | Not run |
| FPS-OP-03 | Submit an unknown, stale, unowned, or forged operator ID. | Request is rejected without changing ownership, profile, or active appearance. | Not run |
| FPS-OP-04 | Attempt to change operator after deploy or during combat. | Server rejects the phase-locked request and preserves the round's chosen identity. | Not run |
| FPS-OP-05 | Load a profile containing a retired or invalid operator ID. | The documented migration/default/error path runs; no undefined asset or accidental unlock appears. | Not run |
| FPS-OP-06 | If ability-bearing operators are selected, request an ability as the wrong operator and repeat a valid ability request. | Server resolves ability from its catalog and selected operator; wrong-role and cooldown/duplicate requests do not apply. | Not run |
| FPS-OP-07 | Deploy, die/respawn or return to menu, then loadout again. | Runtime operator assets and ability state follow the chosen life/round cleanup rules; UI shows the next accepted selection. | Not run |
| FPS-OP-08 | Navigate operator cards with keyboard, touch, and gamepad, including locked and disabled cards. | Focus remains visible and predictable; locked state is not communicated by color alone. | Not run |
| FPS-OP-09 | Configure a missing, retired, or ineligible `DefaultOperatorId`, then load a new profile. | Deploy is blocked with a configuration diagnostic; no locked operator is granted as a silent fallback. | Not run |

See [[FPS Port Match Vertical Slice]], [[FPS Port Asset Cutlist]], [[FPS Port Test Matrix]], and [[FPS and Tower Defense Data Contracts]].

**Back:** [[Genres Index]]
