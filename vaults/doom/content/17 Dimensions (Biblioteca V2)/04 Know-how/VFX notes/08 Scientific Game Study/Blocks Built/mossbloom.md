---
tags: [roblox, blocks, built]
map: overworld
rarity: 1/5K
place: block rate 99 (PiotrHaka's Place 11072026_2)
built: 2026-11-08
---
> [!info] Copied from the user's main vault (`Desktop/claude vault/claude/Roblox/Scientific Game/Blocks Built/mossbloom.md`) on 2026-11-24. The synthesized, up-to-date rules live in [[00 Home]]; this is the original study.

# mossbloom (overworld only, 1/5K)

Template: `ReplicatedStorage.Assets.Blocks.mossbloom`. Recipes come from `ServerStorage.OverworldRecipes`. Motion is a Client `Motion` Script that uses `Shared.BlockMotion`.

**Concept:** an old moss-covered stone (a 6-stud dark Neon core inside a ForceField shell) with a lotus of beam petals on its crown. On the music's climax the lotus opens, breathes out pollen and releases butterflies, then closes again.

| Part | Pro source | Scale |
|---|---|---|
| Moss faces (×6) | peace Top/Front… tendril (LE 0), Stripe, debbris spirit, specks | 1.48 |
| Aura fog | peace fog ×3, dot, petals (hue 330) | 1.5 |
| Grass skirt | peace grass ×2, leaf, sparkle | 1.33 |
| Haze, comets, curls, sparkles | life fog / swirl / comet / curl / sparkle | 0.64 |
| Petals (6 outer + 5 inner) | evergreen leaf beam `17671381935` as the vein fill. **Edges** are crossed pairs of life `13712010449` + `15811402156`, hue 330/345. | – |
| Bloom burst | evergreen glint, life sparkle, life butterflies (Emit) | – |

- Music: APM "Mother And Children D" **1847560008** (acoustic guitar underscore).
- **Feedback:**
  - Petals made only from leaf-outline beams were "barely visible". The fix was bright curved edges as crossed pairs.
  - "Make the flower bigger": the open radius is now 5.6.
  - Hard beam cut-offs → see [[Beam Work]], "fade out where beams connect".
  - Too many overlapping additive petals turn into a white blob. Fewer petals, roots spread on a small circle, and narrower veins fixed it.
