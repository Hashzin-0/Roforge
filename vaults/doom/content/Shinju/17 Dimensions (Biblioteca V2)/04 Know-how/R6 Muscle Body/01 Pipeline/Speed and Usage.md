---
tags: [pipeline, performance]
---
# Speed and usage

The user's PC usually has only about 2.7–4 GB of RAM free (Studio, browser, ChatGPT open).

- `fast_build.py` is memory-aware (a job reserves its RAM share; crashes retry alone). With so little RAM it runs nearly one job at a time.
- Timings: full build about 15–19 min; fix rounds (`--only`) about 3.5–7 min.
- **Same results guaranteed:** `compare_tex.py` showed the fast pipeline pixel-identical to the old one (Zoro, 16 textures, max diff 0).
- **The real usage saving:**
  - one command per round;
  - ONE review sheet per round instead of many renders;
  - background runs while doing other work;
  - `--only` fix rounds.
- Paint painted part by part (all 5 skin parts in one run crashed).

## Low RAM (Kars, 2026-12-02: 1.4-3 GB free)
- Two Blender jobs at once crashed (EXCEPTION_ACCESS_VIOLATION / numpy ArrayMemoryError). Run `MEM_BUDGET_GB=1.0 python fast_build.py ... --jobs 1` so only one job runs at a time; even then a bake can crash, and rerunning it by hand worked.
- `fast_build.py` now swaps in only the chain outputs that exist and KEEPS the painted high of a chain whose bake failed. Before this, one missing file made the swap step swap nothing, so a whole fix round silently didn't apply. Read the log for `!! chain ... produced no baked file`.
