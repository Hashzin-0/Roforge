---
tags: [roblox, business, publishing, content-maturity, compliance]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/promotion/content-maturity
  - https://create.roblox.com/docs/production/publishing/publish-games-and-places
  - https://create.roblox.com/docs/production/publishing/kids-and-select
  - https://create.roblox.com/docs/safety
---
# Content Maturity and Release Eligibility

The Maturity & Compliance Questionnaire describes content players can encounter. It is separate from the game's genre and target-audience access setting. Roblox uses it for content labels, account access, discovery recommendations, and regional policy checks. A missing rating can restrict playability; an inaccurate answer can lead to moderation. This note was checked against Creator Hub on 2026-11-01; verify current requirements in the Creator Dashboard before each release. [Content maturity](https://create.roblox.com/docs/production/promotion/content-maturity) · [Safety](https://create.roblox.com/docs/safety)

## Labels and eligible account types

| Label | Default account eligibility |
|---|---|
| Minimal or Mild | Roblox Kids (ages 5–8) and Roblox Select (ages 9–15), if the creator also meets the publishing requirements for those audiences |
| Moderate | Roblox Select (ages 9–15) and standard Roblox (ages 16+) |
| Content May Vary | Age-checked Roblox users ages 16+ |
| Restricted | Age-verified Roblox users ages 18+; some regions can impose additional limits |

These are platform content-label rules, not a promise that the game will be released to every eligible account. To reach Kids and Select, the creator must also satisfy the current publishing requirements and the game must pass the safety evaluation. [Content maturity](https://create.roblox.com/docs/production/promotion/content-maturity) · [Roblox Kids and Select](https://create.roblox.com/docs/production/publishing/kids-and-select)

## Answer from the experience, not its genre

Review the most mature or extreme content a player can encounter, including content in creator-made images, meshes, sounds, cutscenes, dialogue, effects, and timed or optional routes. The questionnaire covers categories such as violence, fear, crude humor, unplayable gambling, strong language, romantic themes, alcohol, social hangouts/private spaces, free-form user creation, sensitive issues, paid random items, paid-item trading, media sharing, and player interaction with generative AI. Review Roblox's current question wording and examples directly; categories and access rules can change. [Content maturity](https://create.roblox.com/docs/production/promotion/content-maturity)

Answer according to the actual content and its frequency/intensity, using the most mature content players can encounter. Genre does not determine the rating. A first-person shooter should report the violence shown; Roblox's guidance says the presence of guns in an FPS, by itself, does not make the game a sensitive-issues game. Content from a player's own avatar clothing/accessories does not count as creator-made game content for this questionnaire. Uploaded assets still have separate moderation rules regardless of the experience label. [Content maturity](https://create.roblox.com/docs/production/promotion/content-maturity)

For a general release to age-checked 16+ players, Roblox says the first age-restricted-content question may be enough. To reach Kids/Select, comply with specific regional rules, or include age-restricted content, complete the entire questionnaire. Roblox says age-restricted content must not be added before the experience has the required full questionnaire and an appropriate Moderate or Restricted label. The questionnaire preview shows answers, resulting label, descriptors, and regions where the experience is non-compliant; inspect all four before submitting. [Content maturity](https://create.roblox.com/docs/production/promotion/content-maturity)

## Release eligibility changes by audience

As of this check, release to ages 16+ and Trusted Friends requires the creator account to be in good standing and at least two days old, an age check, and an answer to the age-restricted-content question. Answering No results in a Content May Vary label; answering Yes requires the full questionnaire and may restrict access to age-verified 18+ users depending on the result. [Publish games and places](https://create.roblox.com/docs/production/publishing/publish-games-and-places)

Release to all ages, including Kids and Select, adds creator-account verification, two-step verification, an active Roblox Plus or Premium subscription for two consecutive months or a one-time refundable publishing fee, a full questionnaire resulting in an eligible rating, and the Kids/Select evaluation. Creator Hub currently describes the evaluation benchmark as 250 unique plays from highly engaged players in a 60-day window. Exact options and eligibility change; check the current release dashboard. This is a requirements reference, not a recommendation to pay for a fee or subscription. [Publish games and places](https://create.roblox.com/docs/production/publishing/publish-games-and-places) · [Roblox Kids and Select](https://create.roblox.com/docs/production/publishing/kids-and-select)

Content labels and player-specific policy controls solve different problems. A label does not make otherwise prohibited content allowed. If a game needs to adapt a paid-random-item or paid-item-trading feature by player, follow the relevant server-side [PolicyService guidance](https://create.roblox.com/docs/production/monetization/paid-random-items) and [[Paid Random Items and RNG Policy]]; don't infer per-player eligibility from the game's overall rating.

## Keep the questionnaire current

If an update changes an answer, update and resubmit the questionnaire. Review new weapons, violence effects, horror content, user-created media, social features, AI interaction, and monetization whenever they enter the build. Roblox may replace or remove inaccurate maturity information, and experiences without content maturity information can have their playability restricted. [Content maturity](https://create.roblox.com/docs/production/promotion/content-maturity) · [Safety](https://create.roblox.com/docs/safety)

See [[Thumbnails Icons Titles and Store-Page Basics]], [[Update Cadence LiveOps and Event Planning]], and [[Workflow - Review Roblox Content Maturity and Release Eligibility]].

**Back:** [[Business Index]]
