---
name: sfx-keep-what-works
description: "How to pick game sounds without hearing them; replace only what was called out, use a game's real files first, measure metal vs flesh, keep old ids"
metadata:
  node_type: memory
  type: feedback
  originSessionId: f7638e34-24a1-438c-8849-7bdeb7d773b9
  modified: 2026-11-04T03:37:51.420Z
---

A request to redo sounds across weapons does not mean replacing every sound. On 2026-11-03 "all so ass" for the ten new weapons led me to swap the SYRINGE-GUN's too, and the developer objected: "that gun already sound good". My cork-pop clip for its vial read as a "fooping noise".

**Why:** I can't hear audio; picks come from names and measurements, so every swap risks making a good sound worse. A clip's title says little about how it plays in context, and stacking layers made things worse: 17 library sounds on the Ray Gun's reload read as "botched", and a metal impact on a wrench caught by hand read as clanging ("clanging noise is made by metal hitting metal").

**How to apply:**
- Before a bulk sound pass, replace only what was called out, and keep the old id beside the new one so a swap can be undone exactly. Flag related problems instead of fixing them unasked.
- Look for the source game's own files first: search the exact in-game names ("Ray Gun Open", "Ray Gun Close"), then the uploader's other uploads. homermafia1 had all four CoD Ray Gun reload pieces.
- For a weapon's pull-out, search "<weapon> equip / deploy / draw" before library foley: uploads made for that moment are short and already timed, and were 9 of the 12 melee picks on 2026-11-03. Level them to the sound they replace (RMS, not peak); AudioPlayer measuring and SearchAudioAsync both work in Edit mode.
- Think about what physically makes the sound. Check what else plays at that moment (log every new Sound); the Wrench's return also played a pistol's slide from the Effects folder's shared Draw.
- Measure metal vs flesh: over the spectrum above 600 Hz through the decay, the share in the 6 strongest bins was 0.73 for a clang, 0.2-0.3 for bites, 0 for hand smacks. Also compare layer levels: a -24 dB palm under a -8 dB impact is inaudible.
