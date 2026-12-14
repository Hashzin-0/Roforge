---
tags: [reference, budget]
---
# Tri and texture budget

- Body 8,736 (fixed); clothing 4–8k; head + hair = the catalog asset (check it).
- Whole character ≤ about 20k; every single mesh < 20k (Roblox limit).
  - [[Luffy]] 15,960, [[Ichigo]] 16,795, [[Zoro]] about 18k + hair (all without the head).
- One 1024 texture per part (a shared atlas looked blurry). 1024 is the Roblox max.
- Small parts are cheap shapes with paint: buttons 48 tris (`cuts=1`).
- Save more by deleting skin faces fully hidden under clothes.
