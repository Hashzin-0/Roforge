---
tags: [roblox, ui, shop, pets, settings]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/production/monetization/shop
  - https://create.roblox.com/docs/production/publishing/adaptive-design
  - https://create.roblox.com/docs/production/publishing/accessibility
  - https://create.roblox.com/docs/cloud-services/data-stores
---
# Shop, Pet Index, and Settings Screens

These screens share cards and tabs, but each answers a different player question. Build them from the same UI component kit and change the data/state model per screen. See [[UI Component Kit]], [[Shops and Purchase Handling]], and [[Pets, Eggs, and Collection Indexes]].

## Shop

- Header: currency totals and one clear store title.
- Category tabs: featured, currency, upgrades, cosmetics, or game-specific categories.
- Offer card: icon, name, exact price, contents/effect, owned/limited status, and action.
- Detail view: full contents, restrictions, and confirmation for valuable actions.
- Pending state: disable duplicate clicks while a platform prompt or server transaction is active.

Roblox's Creator Hub shop manages product visibility/discovery, while your in-game purchase flow still needs correct server grant logic. [Shop](https://create.roblox.com/docs/production/monetization/shop)

## Pet index

Use filters for owned/undiscovered, rarity, equipped, and event sets. Each card shows a clear silhouette or image, name/rarity, owned count, and discovered state. Detail view shows stats and equip/unequip action. Reveal animation is presentation; server confirms the hatch result. See [[Pets, Eggs, and Collection Indexes]].

## Settings

Group audio, controls, camera, accessibility, and graphics preferences. Show current values and make sliders/toggles respond immediately with a reset/default action. Respect platform reduced-motion and preferred-transparency preferences. If a setting should follow the player across sessions, save a small versioned preference record through the server data layer; don't assume a client-only value is persistent. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility) · [Data stores](https://create.roblox.com/docs/cloud-services/data-stores)

## Responsive behavior

On phones, use a full-screen page with a clear close/back target and fewer visible tabs. On wider screens, use a side navigation plus grid. Ensure all actions work with touch, keyboard, and focus-based gamepad navigation. [Adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design)

**Back:** [[UI Index]]
