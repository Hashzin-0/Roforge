---
name: dimensions_progression_sim
description: "2026-11-10 30-day kid simulator from the real configs (scratchpad progression_sim/sim.js); findings: fun is days 1-3, 16/27 dead days; ten switches tested; unreleased machines strongest; awaiting the user's choice"
metadata:
  node_type: memory
  type: project
  originSessionId: f0813ac6-9976-4110-9255-2ce221f5ceb6
  modified: 2026-11-10T07:52:27.940Z
---

Asked 2026-11-10: "simulate a kid who has played my roblox game everyday for 30 days find what still excites them and what has become repetitive and then improve the progression".

- Simulator (Node, no installs) + config.json with every number's file:line, timeline, kid_diary.md, improvements.md: session scratchpad `progression_sim/` (temporary; findings also in the report https://claude.ai/artifact/JZv7CRAxd9jaPFbM8FHRqE and the vault's Open items). Cash numbers come from code; survival/wave reach are assumptions.
- Baseline findings: novelty median 93/17/13 on days 1-3, then <=2 from day 11; 16 of days 4-30 dead. Waves 1-10 identical each run (seeded by wave number, WaveConfig.luau:358-360); CONTINUE = lowest checkpoint in server and a fresh run overwrites (WaveManager.luau:374-387, 576-596); spins 96-100% dupes from week 2; flat $100k rebirth -> 21 rebirths by day 30, R10 gives an owned SPAS-12; health caps at level 21; all bestiary rewards day 1; Volcano (wave 30)/The End (40) never reached; wave 6 plans ~21 mobs vs ~35 in hand-made 4-5. GachaService: Tactical/Mayhem/Experimental/Anomaly not out; their 41 guns have no Weapon_Data rows.
- Switch results (300 kids): ALL on 16 -> 6 dead days (content-only 19 -> 12). Strongest: machine roll-out (P3). P4 rebirth x1.2 fixes cash runaway (21 -> 9 rebirths). P9 map gates must pair with P4 (else Volcano +25% cash restarts the runaway). P2 own-checkpoint creates a wall loop unless it resumes a few waves early. P8 (30 dailies) pads novelty without content.
- Status: recommendations given; nothing built — waiting for the user's pick.
