---
tags: [reference, breakdown, ui, x, shop, study-only]
updated: 2026-11-02
sources:
  - https://x.com/jackdoesui/status/2116887723164537067
  - https://x.com/jackdoesui/status/2117052582619394405
  - https://x.com/jackdoesui/status/2116836032230641758
  - https://x.com/jackdoesui/status/2116480800678166532
---
# Reference Breakdown - X Posts (Nov 2026)

**Study material only.** These are Vanta's six hand-picked seed references, plus one linked static Christmas-shop post. UI features are recorded from public X videos or screenshots; no source assets were copied into a game. No media was saved in the vault.

## 2026-11-02 — Flight-themed shop and moving jet cards

- **Creator / source:** [@jackdoesui](https://x.com/jackdoesui/status/2116887723164537067) — **Vanta's pick**.
- **What the clip shows:** a cloud-edged blue `Shop` panel over a sky scene, with an `Exclusives` group, a `Passes` divider, and a `STARTER PACK! / BEST DEAL!` strip. Two visible cards are `FIGHTER JET LONG` and `HALLOWEEN JET LONG`, both marked `LIMITED TIME ONLY` and showing `1,000` in a green purchase button. A plane display animation passes across the card art; a white circular sweep and small cloud puffs accompany the pass. In the reviewed frames the aircraft crosses into some label/price space, so the motion can reduce legibility.
- **What was measured:** the downloaded clip is 56.81 s. `frames.sh` found the busy window at 22.0–26.8 s; all 300 frames in that 60 fps window were reviewed in 10 numbered sheets. Two additional 60 fps crops covered the jet pass and shop panel; all crop sheets were reviewed. The `1,000` value and the two card titles are directly readable. No pixel dimensions or UI properties were exposed.
- **What it teaches:** keep each offer's title and purchase value attached to the same card; preserve a quiet text/price band when animating art through a shop. The observed plane pass, white ring and puffs are a visual sequence only; their implementation is unknown.
- **What was only seen at 5 fps:** the rest of the clip was reviewed in the `frames.sh` overview and busy-window 5 fps sheet. Those samples are not enough to claim exact timing or frame behavior outside 22.0–26.8 s.
- **Sound:** the source has an audio stream; the sound pass found peaks around −91 to −94 dBFS and the classifier's leading label was Silence. Onsets through 22.0–26.8 s align with the reviewed frames but are at noise-floor level; no audible shop or jet effect is supported by this file.
- **Not studied:** shop code, actual purchase behavior, item availability, input states, screen-size scaling, art provenance/licensing, and detailed motion outside the busy window.
- **Flags:** the values may be game currency or a pass price; the icon is not clear enough to identify reliably. No revenue, scarcity, conversion, or live-catalog claim is inferred.

## 2026-11-02 — Egg Shop featured card reveal

- **Creator / source:** [@jackdoesui](https://x.com/jackdoesui/status/2117052582619394405) — **Vanta's pick**.
- **What the clip shows:** a spy-faced egg and bomb approach a circular vault; red warning light and a flash/smoke/money-particle beat leads into an `Egg Shop` panel. `Egg`, `Thief Tools`, `Gamepass`, and `Cash` category labels are visible in the clip. The featured card resolves to `Golden Egg` / `Hatches a Legendary`, with five displayed outcomes at `50%`, `30%`, `15%`, `4%`, and `1%`. In the 5.80 s crop frame, the header counter reads `$125k`; the two buttons read `Buy 1 $135,860` and `Buy 3 $127,302`. These are the displayed values at that frame; the unusual price ordering was not verified as stable.
- **What was measured:** clip length 27.18 s; busy window 1.0–5.8 s; all 300 frames at 60 fps reviewed in 10 numbered sheets. Separate 60 fps crops covered the vault action (1.0–3.8 s) and shop panel (3.0–5.8 s); all crop sheets were reviewed. Featured-card reveal begins at about 4.45 s. The odds and final-frame button text were read from the crop; no pixel sizes were measured.
- **What it teaches:** when showing hatch odds, keep each percentage next to its outcome icon; put the buy action and amount on the same featured card. A short vault-to-shop sequence can make the interface entrance part of the scene, but the timing and effect stack here are not exposed.
- **What was only seen at 5 fps:** frames outside 1.0–5.8 s were reviewed only through the overview and 5 fps sheet; exact behavior there is unstudied.
- **Sound:** the downloaded file has no audio track (confirmed with `ffprobe`); sound was not available to analyze.
- **Not studied:** product configuration, whether odds are live, purchase prompts, input states, price calculations, and whether the values correspond to any actual sale.
- **Flags:** visible currency appears to be in-game money; no Robux conversion or monetization result is claimed.

## 2026-11-02 — Christmas Shop and seasonal offer grid

- **Creator / source:** [@jackdoesui](https://x.com/jackdoesui/status/2116836032230641758) — **Vanta's pick**. The creator's related [static practice-shop post](https://x.com/jackdoesui/status/2116480800678166532) is linked below as a separate, non-live mockup reference.
- **What the video shows:** a `Christmas Shop` panel with a snowy top edge, a `FEATURED` label, and a large `SNOWY ICE EGG` card. Visible currency offers are `1 Egg` for `500`, `5 Eggs` for `2,250`, and `10 Eggs` for `4,000`; the header counter reads `13,500` in the sampled frames. A `GAMEPASSES` row shows `Santa VIP` at `499` with `20% candy and extra daily present`, and `Lucky Star` at `299` with `+50% luck on every egg` (the button icon appears to be Robux). A later seasonal grid shows `MEGA GIFT` (`Limited time only`) at `5,000`, `x2 Candy` at `1,000`, `Lucky Tree` at `2,500`, `Snow Boost` at `750`, and `Golden Bell` at `1,500`. These are visible UI values, not verified live product configuration.
- **Motion observed in the full-frame crops:** snow continues behind the card; blocky ice pieces clear around the large egg; a separate outlined star icon grows and then breaks into small fragments; the shop panel later scales down toward the center and disappears. The exact effect implementation is unknown.
- **What was measured:** clip length 26.624 s; busy window 21.0–25.8 s; all 300 frames at 60 fps reviewed in 10 numbered sheets. Two 60 fps crops covered the egg/card and the panel; all crop sheets were reviewed. The header count changes from `13,498` at 25.30 s to `13,500` at 25.33 s in the crop. Text values were read from frames; pixel dimensions and Roblox UI properties were not measured.
- **What it teaches:** put quantity and price together for each currency pack; distinguish currency offers from pass offers with a clear section header and separate price icon. Keep the seasonal theme in the frame border, offer art and background particles while preserving readable offer labels.
- **What was only seen at 5 fps:** the remainder of the 26.624 s video was reviewed at 5 fps only; exact motion and transitions outside 21.0–25.8 s were not studied frame by frame.
- **Sound:** the full sound output was analyzed and classified at the noise floor (about −90 to −96 dBFS, leading label Silence); no meaningful sound hit aligned with the reviewed animation.
- **Not studied:** live catalog IDs, purchase or receipt flow, actual odds, client/server behavior, mobile scaling, and whether the visible shop is currently published.
- **Flags:** this clip presents a developer-made shop interface; visible price text alone is not evidence of purchases or earnings. The related static post below is explicitly titled `Practice Christmas Shop UI` and is not treated as an in-game result.

### Supporting still — Practice Christmas Shop UI

- **Creator / source:** [@jackdoesui](https://x.com/jackdoesui/status/2116480800678166532).
- **By eye:** one static screenshot shows an `Exclusive Shop` / `SNOWY ICE EGG` layout with three buttons reading `250`, labelled `1 Egg`, `5 Eggs`, and `10 Eggs`; `Luck Boost` and `Magnet` each read `1,000`. The quantities, prices and colorful cards are legible, but the identical `250` values are not inferred to be a live price schedule.
- **What it teaches:** pair each pack size with its own price label, and keep boosts visually distinct from egg packs.
- **Limits:** the author calls this a practice UI. No dimensions, purchase behavior, live product configuration or revenue were studied.

## Seed-author follow-up, 2026-11-02

- **@jackdoesui:** the public profile also showed a four-image shop portfolio and an ad offering full-game UI commissions at `30% off`, with `3 slots opened` and animation discussion. The copy is recorded in [[Reference Breakdown - X Monetization Talk (Nov 2026)]] as an unverified service offer, not game earnings. Replies visible on the three seeds were praise or non-technical; one reply to the static practice screenshot called it AI slop. Further replies were login-gated.
- **@ZakeeDev:** a related Halloween Dungeon post showed a ritual-circle scene and a second decorated scene. The creator replied that it took “Arround 2h with the lighting.” This is a self-reported time claim without settings or a reproducible method; it remains a maybe in the scan log.
- **@boukaa237340:** a related path screenshot received praise but no technique details.
- **@0ffw1r3:** an Airport Security portfolio post exposed only part of its image carousel while logged out; X opened a login prompt when advancing. The rest of that carousel was not accessed. Its follow-up “Also, how the game is performing!” image showed a Roblox game page with `92%` and about `1.9K` beside player-style icons, not revenue or earnings.

**Media and rights:** no local crops were saved. These notes describe visible UI only; they do not copy artwork or establish ownership or permission to reuse it.

**Back:** [[UI Index]]
