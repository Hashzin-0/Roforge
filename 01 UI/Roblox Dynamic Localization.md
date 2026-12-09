---
tags: [roblox, ui, localization, dynamic-text]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/localization/translate-dynamic-content
  - https://create.roblox.com/docs/production/localization/localize-with-scripting
  - https://create.roblox.com/docs/reference/engine/classes/LocalizationService
  - https://create.roblox.com/docs/reference/engine/classes/Translator
---
# Roblox Dynamic Localization

Use complete source sentences with named parameters for changing values. A table entry like `You found {amount:int} coins!` lets each translation move the number to the correct place. Avoid concatenating a translated label with a number or a second translated fragment. Roblox supports format specifiers such as `int`, `fixed`, `num`, `shortdate`, and `shorttime`; use `translate` when a parameter itself should match another source entry in the localization table. [Translate dynamic content](https://create.roblox.com/docs/production/localization/translate-dynamic-content)

## When to use a Translator

Automatic text replacement handles normal GUI strings. Use `LocalizationService` and a `Translator` when code must localize a string or asset explicitly, including a string assembled at runtime. `LocalizationService:GetTranslatorForPlayerAsync(player)` yields while it loads the player's locale and can fail; wrap it in `pcall()` and keep the source-language string as a fallback. `Translator:Translate(context, sourceText)` looks up a source string with its UI/object context. The older `GetTranslatorForPlayer()` method is deprecated. [LocalizationService](https://create.roblox.com/docs/reference/engine/classes/LocalizationService) · [Localize with scripting](https://create.roblox.com/docs/production/localization/localize-with-scripting)

```lua
local LocalizationService = game:GetService("LocalizationService")
local Players = game:GetService("Players")
local label = script.Parent
local source = "Play"

local ok, translator = pcall(function()
	return LocalizationService:GetTranslatorForPlayerAsync(Players.LocalPlayer)
end)

label.Text = if ok then translator:Translate(label, source) else source
```

## Data and translation rules

- Store complete source strings and examples in the localization table. A `Source` match is case-sensitive; use a distinct `Context` when one word has different meanings. [Manual translations](https://create.roblox.com/docs/production/localization/manual-translations)
- Prefer named placeholders such as `{player_name}` for values. Ensure each translated entry preserves the placeholders required by the game.
- For numbers, choose the format from the meaning: `int` has no separators; `num` includes locale-aware separators and two decimals; `fixed` uses two decimals without thousands separators. Use date/time formats rather than hard-coded English date punctuation. [Translate dynamic content](https://create.roblox.com/docs/production/localization/translate-dynamic-content)
- If a player changes their language while the experience is running, scripted translations that already rendered may not refresh. Listen to the returned translator's `LocaleId` property change and rerender scripted text/assets. [Localize with scripting](https://create.roblox.com/docs/production/localization/localize-with-scripting)

See [[Roblox Localization Pipeline]] and [[Workflow - Localize and Verify a Roblox UI]].

**Back:** [[UI Index]]
