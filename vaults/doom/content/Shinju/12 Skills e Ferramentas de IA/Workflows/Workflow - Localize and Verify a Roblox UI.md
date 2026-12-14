---
tags: [workflow, roblox, localization, ui, accessibility]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/localization
  - https://create.roblox.com/docs/production/localization/add-source-content
  - https://create.roblox.com/docs/production/localization/automatic-translations
  - https://create.roblox.com/docs/studio/testing-modes
---
# Workflow - Localize and Verify a Roblox UI

## Goal

Prepare a Roblox UI for supported languages, then verify translated and expanded text without losing meaning, focus, or interaction.

## Tools

- Creator Dashboard localization settings and cloud localization table
- Studio Localization Tools and Player Emulator
- [[Roblox Localization Pipeline]], [[Roblox Dynamic Localization]], and [[Roblox Localized Images and Sounds]]
- [[UI Foundations and Responsive Layout]], [[UI Component Kit]], and [[Workflow - Self-Check a Roblox Build]]

## Steps

1. **Choose language coverage.** Set one source language and the supported target languages in the experience localization settings. **Done when:** the intended source and supported language set are recorded.
2. **Inventory all player-facing copy.** Walk every screen, state, dialog, error, item card, tutorial, and non-routine flow. Mark proper names, player-entered content, image-baked text, and strings supplied by Roblox. **Done when:** each visible string has a source or a documented reason it is not in the table.
3. **Capture source strings.** Enable Automatic Text Capture for ordinary UI or manually add rare/hidden text, with context and example when a phrase is ambiguous. **Done when:** the cloud table contains the source strings with stable contexts/keys and no unintended duplicates.
4. **Prepare changing content.** Replace concatenated fragments with full sentences and named parameters. Use the supported format specifier for counts, currency-like values, dates, and times. **Done when:** each dynamic UI message has a single translatable source pattern and translated placeholder review.
5. **Localize asset variants.** Add localized image/audio IDs with unique keys and a source-language fallback. Update scripted assets when the player's translator locale changes. **Done when:** each asset key resolves to the intended locale variant or a deliberate fallback.
6. **Review translations.** Use Roblox automatic translations as a first pass, then inspect important shop, purchase, safety, tutorial, and error text with a fluent reviewer. **Done when:** high-impact strings have an approved translation and the review status is recorded.
7. **Test locale and expansion.** In Studio's Player Emulator, enable a target Locale, then use Pseudolocalize and Elongate to find untranslated strings and layout failures. **Done when:** no critical text is clipped, overlap hides an action, or gamepad focus becomes ambiguous. [Player emulation](https://create.roblox.com/docs/studio/testing-modes)
8. **Record the result.** Capture locale, viewport/input mode, build revision, screenshots, and remaining untranslated strings using [[Workflow - Self-Check a Roblox Build]]. **Done when:** every acceptance result is tied to a reproducible test setup.

## Quality checks

- Menu, shop, index, tutorial, empty/error, purchase, and settings states are included.
- Numbers and names appear in the grammar/order required by the translated sentence.
- Long labels wrap or resize without obscuring icons, prices, focus states, or controls.
- UI text is not baked into icons unless the localized asset workflow deliberately supplies a translated image.
- Gamepad and touch still reach every action after text expansion.

## Pitfalls

- Treating ATC as a complete string inventory; it may miss rarely visited screens and special content.
- Assuming identical capitalization or punctuation matches a table entry.
- Joining translated fragments or relying on English word order.
- Assuming scripted images or sounds refresh automatically after a locale change.
- Calling a pseudolocalization pass a native-speaker translation review.

## Lessons from tests


**Back:** [[Workflow Index]]
