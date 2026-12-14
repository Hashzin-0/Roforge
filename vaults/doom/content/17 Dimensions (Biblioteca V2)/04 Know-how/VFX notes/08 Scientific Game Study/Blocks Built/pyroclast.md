---
tags: [roblox, blocks, built]
map: lava
rarity: 1/50K
place: vfx (122713004485072)
built: 2026-11-07
---
> [!info] Copied from the user's main vault (`Desktop/claude vault/claude/Roblox/Scientific Game/Blocks Built/pyroclast.md`) on 2026-11-24. The synthesized, up-to-date rules live in [[00 Home]]; this is the original study.

# pyroclast (lava, 1/50K)

Location: vfx place, `workspace.pyroclast` at (1700, 50, 300). Recipes stored in `ServerStorage.PyroclastRecipes`.

**Concept:** a 6-stud ember cube that bleeds lava. Molten patches churn on its dark faces, glowing seams trace its edges, magma drips off its underside into a glow pool, and smoke and embers rise around it. It floats with a slow bob and spin.
- **Music link:** beats brighten the seams and the light and push out extra drips and sparks. Energy raises the drip and heat rates and warms the core colour.
- **Climax ("boil-over"):** fires when energy holds high. Magma gushes from the underside and a tall spark fountain shoots off the top for about 3.5 s.
- Nothing shrinks or grows with the music.
- Test hook: set the `TestClimax` attribute on the model.

## Recipe sources (exact pro settings)
| Part of pyroclast | Pro source | Scale |
|---|---|---|
| Core | Neon #4a1608; scorched's #bf5e3e blew out into a flat slab | – |
| Molten faces (6 × 6 emitters) | scorched `em1top` stack | 1.2 |
| Glow pool (3 studs below the cube) | scorched `em1floor` + `Bottom.m1` radial burst. The tornado ring and crescent were dropped (no-ring rule). | 1.2 |
| Smoke, embers, ash | scorched `em1fog` | 1.2 |
| Corner fire licks | scorched `SideBottom` | 1.2 |
| Magma drips (5) | ignityx `lava falls` | 1 |
| Heat smoke and sparks | ignityx `core` (smoke ×2 + rising fire) + `vfx` sparks | 0.75 |
| Boil-over burst (rate 0, Emit) | ignityx `Big FF Cube` sparks (tall) + sparks (2) | 1 |
| Edge seams | ignityx `line` 79859337113979 as crossed quad pairs (FaceCamera off) + 446111271 hairline | 0.3 |

Total: 92 emitters and 36 beams. About 137 FPS in Studio.

## Music
APM "Hell's Canyon (Perc)" **1837850904**: a percussion stem (instrumental), 80 s.
