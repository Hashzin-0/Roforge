# RoClicks (roclicks.gg)

You called it "very important... it has every single sauce". On 2026-11-15 the whole site was downloaded and read in
full: 167 pages, 53 code files, 6 skill kits, the MeshLab kit and 3 VFX texture packs.

**Where it is:** `.ai/roclicks/` in the project. Start with `README.md`. `pages/` has every page as text (the AI prompts
verbatim), `code/` the raw snippets and tools, and `digest/` one full digest per topic (thumbnails, UI, building x2,
VFX/sound, game design, scripting). Each digest ends with what applies to Dimensions and where the site disagrees.

**What it is:** a free guide for making Roblox games with AI agents, from real projects (mostly a kids' strategy
tycoon). Its six skills are the ones already installed in `.claude/skills/`. The new material is the lessons, prompts
and code.

**Your rules win where it disagrees:**
- Noto icons, retrofied (not one icon pack, never emojis).
- Round shapes with studs everywhere (not square shapes with studs on top faces only).
- Options built in the game (not HTML first).
- The VFX kit (not particles only).
- Playtests on the real save (not memory-only saves).

**Don't ship the VFX packs:** the three texture packs (`Downloads\roclicks-downloads`) have no licence and contain Genshin
and Demon Slayer rips. They're for reference only.

**The 12 lessons the site ranks highest:**
1. Never let a Robux prompt open by itself. Show "Delivering…" so nobody pays twice.
2. Saves need a session lock and a BindToClose that waits.
3. `input.Position` is GUI space; use `ScreenPointToRay`.
4. The tutorial is the core loop only: about 6 steps of 8 words or fewer each, and the first fight can't be lost.
5. Simulate progression over hundreds of seeds.
6. Studio is the source of truth when someone edits live.
7. One owner per file when several agents work at once.
8. Less on screen for kids.
9. Update UI in place.
10. Effects are layered particles.
11. Every upgrade must be visible.
12. Upload audio and assets under the owner, and probe every id.

What the readers found in Dimensions (17 bugs and risks, tools worth building, design calls for you) is listed in
[[Open items]] under "RoClicks study".
