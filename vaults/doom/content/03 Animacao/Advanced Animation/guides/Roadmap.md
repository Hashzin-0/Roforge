---
title: Roadmap
date: 2026-10-13
tags: [guide, planning]
---

# Roadmap

User decision (2026-10-13): start with weapons: bow, straight sword, greatsword and magic staff. The straight sword comes first, as a model only. See [[Weapons-Longsword|Weapons: longsword]].

Still to do (user, 2026-10-13): a big map (Elden Ring-like, smaller but still big), GUI, armor, weapons, combat system, enemy system, settings and more.

## Recommended order (Claude, 2026-10-13; user deciding)

1. **Combat core (vertical slice).** One weapon, a greatsword (the user already has slash / sheathed walk / sprint references):
   - draw/sheathe, light attack chain, heavy attack;
   - stamina costs, hit detection, damage;
   - i-frames (already there), hit reactions and poise on the training dummies.
   Everything else depends on this, and dodge, lock-on, stamina and dummies are already in place.
2. **Enemy system.** One basic melee enemy: patrol, aggro, attack telegraphs, stagger, death, respawn at grace. It reuses the combat core, lock-on tags and animation pipeline.
3. **Weapons and armor framework.** Data-driven stats (damage, scaling, weight, poise), equip, attach models, and the armor chain sound by armor weight.
4. **One small map area (a legacy-dungeon-sized test zone)** to tune combat in real spaces, before the big open map. Movement metrics define level design: jump 7.3 studs, dodge 10, walk 13, sprint 26, lock range 80.
5. **GUI as each system needs it:** equipment/inventory, boss bar, item pickup, death screen. Then **settings** (sensitivity, flick threshold, volume, keybinds) near the end.
6. **Big map,** built in regions with performance budgets (StreamingEnabled), then surface-specific footsteps.

Why not the map first: it is the largest piece of work, and its scale depends on mechanics that are still changing. Building it later avoids rework.
