---
tags: [roblox, workflow, publishing, content-maturity, compliance]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/promotion/content-maturity
  - https://create.roblox.com/docs/production/publishing/publish-games-and-places
  - https://create.roblox.com/docs/production/publishing/kids-and-select
---
# Workflow - Review Roblox Content Maturity and Release Eligibility

## Goal
Prepare an accurate, evidence-based Maturity & Compliance Questionnaire review and identify the current release requirements for the intended audience. This is a research workflow; it does not submit a questionnaire, change access, or publish an experience.

## Tools
- The current Roblox Creator Hub content-maturity, publishing, and Kids/Select guidance
- A complete build/content inventory, including creator-made assets and optional routes
- The intended audience and region checklist from the game owner
- [[Roblox Target Decision Register Template]]
- [[Workflow - Release and Roll Back a Roblox Place]] for place deployment and server migration

## Steps
1. **Confirm the target audience.** Record whether the release is intended for 16+ and Trusted Friends, Roblox Kids, Roblox Select, or another currently supported access scope. Check current creator and evaluation requirements in Creator Hub. **Done when:** the audience choice and current eligibility checklist are dated and tied to the correct experience. [Publishing requirements](https://create.roblox.com/docs/production/publishing/publish-games-and-places)
2. **Inventory player-visible content.** Review creator-made assets and gameplay across the full experience: core loop, optional routes, VFX, audio, text, titles, social features, UGC, paid RNG/trading, media, and AI interactions. **Done when:** each questionnaire category has an evidence-backed Yes/No/level entry or a named question for the owner. [Questionnaire categories](https://create.roblox.com/docs/production/promotion/content-maturity)
3. **Classify maximum exposure.** For each applicable category, record the most mature or intense content a player can encounter and how often; do not infer a rating from genre or a typical session. **Done when:** the inventory includes the highest-severity case and its exact asset, scene, text, interaction, or offer. [Content maturity guidance](https://create.roblox.com/docs/production/promotion/content-maturity)
4. **Choose questionnaire depth.** If targeting only age-checked 16+ players in most regions, confirm the current first-question route. If targeting Kids/Select, specific regions, or including age-restricted content, plan a complete questionnaire; do not add age-restricted content before its required label. **Done when:** the release plan names the required questionnaire path before content freeze. [Content maturity](https://create.roblox.com/docs/production/promotion/content-maturity)
5. **Review the questionnaire preview.** In Creator Dashboard, open the current Content rating questionnaire, compare every answer with the inventory, then inspect the generated label, descriptors, and regional compliance results before submission. **Done when:** the owner can point to evidence for each answer and has resolved all previewed region issues. [Generate labels](https://create.roblox.com/docs/production/promotion/content-maturity)
6. **Check account and evaluation gates.** For the intended audience, verify current account standing/age-check requirements, creator verification, 2FA, fee or subscription terms, content label, and any Kids/Select evaluation status. Avoid entering or requesting credentials or making a payment as part of this review. **Done when:** each requirement has a current dashboard status or a named owner/action. [Publishing requirements](https://create.roblox.com/docs/production/publishing/publish-games-and-places) · [Kids and Select](https://create.roblox.com/docs/production/publishing/kids-and-select)
7. **Check player-specific features.** For paid random items and paid-item trading, verify the relevant server-side PolicyService behavior separately from the overall maturity label. **Done when:** each restricted feature has a per-player policy check and a defined hide/replace/block response, or is explicitly absent. [[Paid Random Items and RNG Policy]]
8. **Record and monitor the release state.** Save the questionnaire review date, intended audience, label, descriptors, regions, and open issues in the decision register. Re-run this review when an update changes an answer. **Done when:** the release record can be compared with the next build and a specific owner is assigned to any change-triggered resubmission. [[Roblox Target Decision Register Template]]

## Quality checks
- Answers describe actual possible content and are based on evidence from the full experience.
- The game genre is not used as a shortcut for questionnaire answers.
- Label, creator eligibility, audience setting, region result, and game evaluation are checked separately.
- Uploaded assets and prohibited content are not treated as automatically allowed by the maturity label.
- The current Creator Hub version and review date are recorded.

## Pitfalls
- Completing only the first questionnaire question when the target audience or content requires the full survey.
- Rating typical play instead of the most extreme possible content.
- Leaving out optional rooms, assets, offers, or interactions.
- Treating an overall experience label as a replacement for PolicyService checks on player-specific features.
- Using an old fee, subscription, age-check, or evaluation rule without checking the current dashboard.
- Assuming a submitted questionnaire or passing eligibility gate authorizes a public release without a separate release plan.

## Lessons from tests

**Back:** [[Workflow Index]]
