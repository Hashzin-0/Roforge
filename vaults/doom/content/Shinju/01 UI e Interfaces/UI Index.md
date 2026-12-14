---
tags: [index, roblox, ui]
updated: 2026-11-02
sources: []
---
# UI Index

UI architecture, visual recipes, input-aware layout, reusable components, motion, and full game screens.

See [[00 Start Here/Images and R6 Characters|Images and R6 Characters]] for the game art workflow. The [[Dimensions/02 Retro UI/Retro UI|Dimensions retro HUD case study]] shows how icons, textures, and effects were used in-game.

## Foundations and components
- [[UI Foundations and Responsive Layout]]
- [[UI Component Kit]]
- [[UI Motion and Tween Recipes]]
- [[CanvasGroup Clipping Fades and Cost]] — rounded clipping, group-wide fades, interaction state, and documented texture-memory limits
- [[Icons and UI Image Assets]]
- Workflow - Improve an Existing Shop (Friend's Prompt) — use when a shop works but its presentation needs attention: fix layout, readability and feedback; reference = copy 1:1, or the BUILT-IN recipe; no invented discounts; simulated vs live purchase checks kept apart
- [[Reference Breakdown - Christmas Shop With Cookie Tap Reveal]] — a Christmas event shop screen recording (`dx7zy.mov`): sectioned window, sleigh entrance, counted "tap the cookie" mini-game, gift and reindeer reveals, swirl exit; prices not readable
- [[Reference Breakdown - X Posts (Nov 2026) - UI|Reference Breakdown - X Posts (Nov 2026)]] — three Vanta-picked shop clips, exact visible card/odds/price labels, full-frame motion and sound limits, plus the linked practice screenshot
- [[UI Textures]] — Vanta's own UI textures, saved unchanged in `UI/Textures/` with measured values (first entry: 16-ray sunburst, 768 px, alpha fade)
- [[UI Resources Download Index|UI Resources collection and local asset catalog]] — 910 small media files plus source links and hashes; individual reuse terms still need checking.
- [[Code-Only Cartoon Shop and Pet Icon Kit]] — exact no-upload ViewportFrame coin/egg and layered UI gem/lightning/clover/paw recipes
- [[Roblox UI Icon Production from Blender Renders]] — family-specific orthographic catalog camera/light rigs, alpha output and dark-fringe comparisons, import, stable IDs, and UI loading
- [[Reference Breakdown - Glossy and Studded Icon Styles]] — measured 4-layer glossy icon recipe, 15 palettes, cartoon and studded icon outline specs
- For the four tower-specific silhouettes and color-safe card/board checks, see [[Toy Room TD Tower Silhouettes and Catalog Art Briefs]] and [[Workflow - Build and Verify Toy Room TD Tower Icons]].

## Style recipes
- [[Cartoon Simulator UI Style Recipe]] — dated screenshot scan, full panel/ribbon, responsive shop layout, card states, rarity, shine, buttons, patterns
- [[Dark Playful Simulator Shop and Index Recipe]] — Test 005-derived charcoal shop, pet index, settings, HUD, entrance motion, banner shimmer proposal, and ViewportFrame camera recovery
- [[Dark Minimal FPS UI Style Recipe]]
- [[Anime and Horror UI Style Recipes]]
- [[Reference Breakdown - Full Store UI]] — studied store pack: ScaledSize strokes, lip buttons, exact gradients
- [[Reference Breakdown - Alpine Interactive Menu]] — studied intro/team-select pack: data-driven menu, spr springs, server-checked passes
- [[Reference Breakdown - Figma Button and Menu Files]] — .fig decoded without Figma: lip + stud-tile glossy buttons per colour, glass anime-RPG HUD layout in Scale values
- [[Reference Breakdown - Stud GUI Pack (10K Robux GUI Pack)]] — leaked bike-game client: brick buttons, spin wheel, cash fly, jelly window spring; secrets left in ReplicatedStorage
- [[Reference Breakdown - Loading Screens, Intros and Transitions]] — 11 loading/intro/reward screens ranked, real vs fake loading, cinematic menu recipe, correct-loading checklist; HOOD INTRO is unsafe
- Test 007 - TikTok Shop UI Copy: the shop copy from round 0 to round 6, with before and after images and what each round taught. Read it before any reference copy job.
- Test 008 - TikTok Jet Shop HTML to Roblox Copy: the same shop redone from scratch (HTML+CSS then Roblox), with every blind-test round and its numbers. Covers what failed (flat COPY icons, stretched strips, the painterly art pilot), the measured lattice (30 px on both the header and the cards, by 2D autocorrelation of a flat area; the first 27 px claim was wrong), the header built from clip pixels, and the fair-encode recipe. Read it with Test 007 before a reference copy.
- Test 011 - Christmas Shop UI HTML to Roblox: Christmas Shop copy plus Halloween-layout egg card, HTML spec to Roblox. Exact accepted recipes (3-row stud fade faint-top, gift and NEW tag builds, red/green price buttons, rotating rainbow border, 59.4% width fit, blur) and the 8 lessons from Vanta's corrections. Read it before any shop UI.
- [[Reference Breakdown - TikTok Roblox Dev Clips (Nov 2026)]] — 88 dev clips: UI module split (State/View/Motion/Buttons), anti-slop panel recipe, SurfaceGui radial wheel, battle pass/index/daily layouts
- [[Reference Breakdown - Wasteland Shop UI Kit]] — 6 survival shop screens: baked art + live text, invisible hit buttons, pip stat bars, khaki/amber palette

## Localization
- [[Roblox Localization Pipeline]]
- [[Roblox Dynamic Localization]]
- [[Roblox Localized Images and Sounds]]
- [[Workflow - Localize and Verify a Roblox UI]]

## Screens
- [[HUD Layout Recipes]]
- [[Toy Room TD HUD and Tower Panel Layout]]
- [[Toy Room TD Objective Health Meter and Leak Counter Recipe]] — exact objective chip, fill/low-health alternatives, revision-safe leak delta, and reduced-motion behavior
- [[Toy Room TD Result Screen Visual Recipes]] — proposed outcome emblems, final-state summary tiles, responsive card, action states, and grayscale/reduced-motion review
- [[Toy Room TD Tower Card State Visual Recipes]] — exact proposed available/selected/focused/unaffordable/locked/pending/rejected/max-level card states
- [[Toy Room TD Selected Tower Inspector Visual Recipes]] — current/next stat comparison, responsive side-dock/sheet options, Train variant, and revision-bound pending/rejection states
- [[Toy Room TD Targeting Mode Selector Visual Recipe]] — proposed list/grid layouts, accepted/focused/pending/rejected/no-target states, and cross-input behavior
- [[Toy Room TD Selected Target Indicator Visual Recipes]] — Highlight, Beam, and BillboardGui options tied to the latest server target revision
- [[Toy Room TD Enemy Health Bar Recipes]] — exact proposed ordinary/boss BillboardGui sizes, Humanoid/custom options, and visibility tradeoffs
- [[Toy Room TD Enemy Health Bar Damage Motion Recipe]] — revision-safe current fill, delayed damage trail, tween ownership, and reduced-motion options
- [[Toy Room TD Tower Upgrade Progression and Data Contract]] — exact proposed current/next-level data for the selected tower inspector
- [[Toy Room TD Targeting Mode and Priority Contract]] — proposed target choices, selected-enemy indicator, and server-confirmed UI state
- [[Toy Room TD Toy Train Aura Membership and Feedback]] — proposed Train member list, radius ring, and affected-tower feedback state
- [[Toy Room TD Leak and Objective Damage Feedback]] — objective health revisions and accepted leak HUD response
- [[Toy Room TD Objective Failure and Result Ordering]] — final result fields, round identity, and objective-failure presentation
- [[Toy Room TD Lobby, Ready, and Session Lifecycle]] — start, intermission, pending/rejection, and post-result controls
- [[FPS Reticle and Shot Feedback]] — server-confirmed hits and provisional local feedback
- [[FPS Incoming Damage Direction Cue Recipes]] — center-sector, edge-chevron, and health-only options bound to an authorized incoming-damage direction
- [[FPS Ammo Reload and Weapon State HUD Recipes]] — lower-right ammo, low/empty, pending/accepted/rejected reload, prediction, and life/weapon reconciliation
- [[FPS Health and Damage HUD Visual Recipes]] — exact proposed lower-left health/optional armor layouts, warning-band alternatives, revision-safe damage motion, and reduced-motion treatment
- [[FPS Death and Match Result Screen Visual Recipes]] — proposed death/result cards, server-bound details/actions, and responsive state options
- [[FPS Match Score Timer and Objective HUD Recipe]] — proposed top status strip, phase states, low-time alternatives, and score/timer revision rules
- [[FPS Loadout Card State Visual Recipes]] — composable accepted/preview/focus/lock/pending/rejected states for weapon/operator cards
- [[FPS Port Deploy Action Visual States]] — ready/blocked/pending/accepted/rejected/stale deploy button states and direct/confirm options
- [[FPS Shot Acknowledgments and Feedback Reconciliation]] — response correlation across weapon and life changes
- [[FPS Minimap Layout and Presentation]]
- [[FPS Minimap Marker Visual Recipes]] — exact proposed player, teammate, objective, authorized reveal, heading, and floor marker sizes and states
- [[Menu, Lobby, Loadout, and Deploy Screens]]
- [[FPS Operator Selection and Identity Contract]]
- [[Shop, Pet Index, and Settings Screens]]
- [[Personalized Robux Shop Product Cards]] — current per-user price hierarchy, loading/errors, and touch/controller card states
- [[Robux Shop Price Display Test Matrix]] — planned pricing, prompt, receipt-state, and responsive-card checks; all 26 unrun
- [[Roblox Subscription Offer Cards and Entitlement State]] — localized subscription price/period, renewal status, and recurring benefit UI
- [[Roblox Subscription Offer Card Test Matrix]] — planned localized pricing, prompt, entitlement, and cross-device cases; all 24 unrun
- [[Reference-Guided Shop Pet Index Settings Build]]
- [[Shop Pet Index Settings Test Matrix]]
- [[UI Reference Evidence and Layout Measurement]]
- [[Gamepad and Console UI Navigation]]

## Target input maps
- [[Target Input Mapping for FPS TD and Collection UI]]
- [[Toy Room TD Camera and Placement Input]] — target-specific camera controls, safe-area rays, and pad interaction
- [[Toy Room TD UI and Wave Feedback Audio]] — target placement, upgrade, countdown, reward, result, and controller-focus sound contract

## Related workflows
- [[Workflow - Reconstruct UI from a Reference Video]] (now with the lattice, header and fair blind-test recipes from Test 008)
- [[Workflow - Codex UI Image Generation]] (now with the COPY-mode, strip and `match.py` colour-match lessons from Test 008)
- [[Workflow - Build Code-Only Cartoon UI Icons]]
- [[Workflow - Use CanvasGroup for Rounded UI Clipping and Fades]]
- [[Workflow - Build a Cartoon Simulator Shop Visual System]]
- [[Workflow - Build the Reference-Guided Shop Pet Index and Settings UI]]
- [[Workflow - Build a Personalized Robux Shop Product Card]]
- [[Workflow - Build and Verify a Roblox Subscription Offer Card]]
- [[Workflow - Verify Gamepad UI Navigation]]
- [[Workflow - Check UI on Small Screens]] — phone/tablet sizes: overlap, clipping, small text, unreachable controls; skill /ui-screen-check
- [[Workflow - Implement and Verify the Toy Room TD Camera]]
- [[Workflow - Build and Verify Toy Room TD HUD]]
- [[Workflow - Build and Verify FPS and Toy Room TD HUD Visual Systems]]
- [[Workflow - Build and Verify Toy Room TD Leak Feedback]]
- [[Workflow - Build and Verify Toy Room TD Objective Failure and Results]]
- [[Workflow - Build and Verify Toy Room TD Session Lifecycle]]

Target-specific UI recipes, data contracts, and input maps are now available. Functional target builds remain deferred; the exact shop/index/settings visual match still requires the user-provided click-through clip. See Backlog.

**Back:** Home
