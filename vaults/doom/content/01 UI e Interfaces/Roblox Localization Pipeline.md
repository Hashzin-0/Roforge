---
tags: [roblox, ui, localization, translation]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/localization
  - https://create.roblox.com/docs/production/localization/add-source-content
  - https://create.roblox.com/docs/production/localization/automatic-translations
  - https://create.roblox.com/docs/production/localization/manual-translations
---
# Roblox Localization Pipeline

Roblox localization begins with a source language and one or more supported languages. Set them in Creator Dashboard → Experience → Audience → Localization before collecting translations. Roblox currently allows one source language per experience. [Localization](https://create.roblox.com/docs/production/localization)

## Collect source strings

- Use Automatic Text Capture (ATC) for text players encounter in GUI objects. It captures only text objects with `AutoLocalize` enabled. A `TextBox` contributes its `PlaceholderText`; player-entered `Text` is treated as user content, not a source string. [Automatic translation](https://create.roblox.com/docs/production/localization/automatic-translations)
- ATC may take a few days to add strings seen in a live experience. Studio's Localization Tools can capture strings during a playtest and usually adds them in 1–2 minutes. Add rare or hidden strings manually so an ordinary playthrough does not need to discover them. [Add source content](https://create.roblox.com/docs/production/localization/add-source-content)
- Automatic capture excludes some content, including default leaderboard/chat text, text embedded in images, and platform-owned pass/badge descriptions. Use separate text or the supported scripting path for content that needs localization. [Automatic translation](https://create.roblox.com/docs/production/localization/automatic-translations)

## Keep the table unambiguous

The cloud table stores a source string, optional context and example, optional unique key, location information, and translations. Source text matching is case-sensitive. Repeated source phrases that mean different things should use a context or a distinct key; keys must be unique. ATC records a location but does not populate the Context field. [Manual translations](https://create.roblox.com/docs/production/localization/manual-translations) · [Add source content](https://create.roblox.com/docs/production/localization/add-source-content)

Use ATC as a collection aid, then review source entries and translations. Automatic translations fill blank translation cells and do not overwrite an existing manual translation. A player may also enable Roblox's account-level Automatic Translations preference, so untranslated UI can be translated even when the experience has not enabled its own automatic translations. Set `AutoLocalize` off only for strings that should intentionally remain unchanged, such as a proper name. [Automatic translation](https://create.roblox.com/docs/production/localization/automatic-translations) · [Localization](https://create.roblox.com/docs/production/localization)

## Apply it to a UI build

Keep UI copy in text objects rather than baking words into icons. Write whole messages as translatable strings; do not assemble a sentence by joining translated fragments. Keep the source text and intended meaning together, then use parameterized entries for counts or player names. See [[Roblox Dynamic Localization]] and [[Roblox Localized Images and Sounds]].

**Back:** [[UI Index]]
