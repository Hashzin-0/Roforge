# Animation master prompt (the user's, 2026-10-20)

Apply this to **every** animation task (skill `soulslike-anim-pipeline` reads it first). Saved verbatim in meaning:

**Goal:** polished AAA-style animations, using AI usage efficiently.

**Workflow:** Inspect → Fix → Test → Improve → Report.
- Don't waste usage explaining plans, rescanning unchanged files, taking unnecessary screenshots, or asking whether to continue.

**Biggest problems first:** foot sliding · stiff movement · animation snapping · bad transitions · broken IK · incorrect hand/weapon placement · awkward jumping/landing · bad turning/stopping · unnatural melee · poor hit reactions · clipping.

**Rules**
- Test animations in actual gameplay, not only in the animation editor.
- Movement should feel: **Responsive • Smooth • Weighted • Natural • Satisfying**.
- Preserve momentum between animations; keep controls responsive.
- Before making a new animation, check whether an existing one can be improved through blending, retargeting, IK, Motion Matching, Motion Warping or Control Rig.
- Batch related work (e.g. walk + run + sprint + stops + turns together), then test once.
- Don't report after every tiny change.
- Fix root causes, not temporary workarounds.
- Interrupt the user only for a missing file, an important creative decision, or permission for a destructive change.
- Make simply moving around the game feel impressive.
- Spend usage improving the game, not explaining what you're about to do.

**Final report only:** FIXED • IMPROVED • TESTED • FOUND • NEXT

Related: [[Sword-Animation-Principles|Sword animation principles]], [[Attack-Animation-Study|Attack animation study]], [[Heavy-Attack-References|Heavy attack references]], [[Animation-References|Animation references]]
