---
tags: [roblox, ui, localization, image, audio]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/localization/localize-with-scripting
  - https://create.roblox.com/docs/reference/engine/classes/LocalizationService
  - https://create.roblox.com/docs/reference/engine/classes/Translator
---
# Roblox Localized Images and Sounds

Use localized assets when an image or sound itself depends on language or cultural context. Keep words out of image files when the UI can display translated text separately. Add the source and localized asset IDs to the localization table and give each asset row a unique key; script lookups use that key. [Localize with scripting](https://create.roblox.com/docs/production/localization/localize-with-scripting)

Load a player translator with `LocalizationService:GetTranslatorForPlayerAsync(player)` inside `pcall()`. Use `Translator:FormatByKey(key)` to get the locale-specific asset ID, then build the correct content reference for the property. If lookup or loading fails, retain the source asset rather than leaving a blank image or missing sound. [LocalizationService](https://create.roblox.com/docs/reference/engine/classes/LocalizationService) · [Translator](https://create.roblox.com/docs/reference/engine/classes/Translator)

The translator can change when the player changes language in the in-game settings. Listen for `GetPropertyChangedSignal("LocaleId")` on the translator and refresh any scripted image or sound. Automatic text replacement updates ordinary localized text, but Roblox warns that already-rendered scripted assets may not update themselves. [Localize with scripting](https://create.roblox.com/docs/production/localization/localize-with-scripting)

Treat the table as asset configuration: preserve stable keys, verify every locale has an intended asset or an explicit source fallback, and keep image alt meaning available through separate translated UI labels where it matters. No specific icon, translation, or asset ID is supplied by this guide.

See [[Roblox Localization Pipeline]], [[Roblox Dynamic Localization]], and [[Icons and UI Image Assets]].

**Back:** [[UI Index]]
