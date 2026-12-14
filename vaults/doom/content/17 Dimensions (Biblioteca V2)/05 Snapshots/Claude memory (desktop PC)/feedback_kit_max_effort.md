---
name: kit-max-effort
description: VFX kit runs always at max effort (all steps); the user is on the Ultra plan (2026-11-08)
metadata:
  type: feedback
---

The user (2026-11-08, after upgrading to Ultra): "up the effort to max i see it says medium" + "whenever making it, it should be max ok?".

**Why:** they want the best possible VFX quality (aim 8-10, not 5-6) and have the usage for it.
**How to apply:** kit `vfx/local.json` has design/code/fix/critic/judge/effort/quick_effort = max and breakdown_effort = xhigh (Codex's top). Check `fx settings` before any run and put any of them back to max if an update or reset dropped it. Related: [[Dimensions/05 Snapshots/Claude memory (desktop PC)/reference_vfx_kit|reference-vfx-kit]], [[Dimensions/05 Snapshots/Claude memory (desktop PC)/reference_vfx_ref_library|vfx-ref-library]].
