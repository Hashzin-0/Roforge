# R6 Muscle Body skill (2026-12-02)

The user's own Claude skill for making anime characters as low-tri R6 bodies with real sculpted muscle and painted
textures. Installed 2026-12-02 from `Downloads/r6-muscle-body_R6-E9A89152.zip` (the original zip is still there).

## Where it is
- **Skill files:** `C:\Users\<you>\.claude\skills\r6-muscle-body` (about 570 MB, most of it the rig `.blend` files).
  Claude loads it as `r6-muscle-body`. Start at its `SKILL.md`.
- **Its notes:** in this vault, [[R6 Muscle Body — start here]] (folder `04 Know-how/R6 Muscle Body`: `01 Pipeline`,
  `02 Characters`, `03 Reference`, `04 Log`). They came with the skill as a separate Obsidian vault. On 2026-12-02 they
  moved here and the separate vault came off Obsidian's list, so Forge stays the only vault. `SKILL.md` points here
  now. In the notes, `<skill>/` means the skill folder above.
- The separate vault's Obsidian settings (galaxy theme snippet) are kept in the skill folder as `_old vault settings`.

## Licence removed (2026-12-02)
The user had a licence key added with ChatGPT and decided it was a bad idea. These were all removed:
- `license.key`, `LICENSE.md`, `tools/_licence.py`, and the check at the top of `tools/fast_build.py` (it stopped the
  build without a valid key);
- the Licence section of `SKILL.md` and the key line in `INSTALL.md`;
- the hidden fingerprints: 98 zero-width characters at the end of every `.md`, a line of tabs and spaces at the end of
  every script, config and CSS file, and 12 ID bytes stuck after the end of every `.png` and `.blend`.

Checked afterwards: no marks left in any file, every `.py` parses, every `.json` loads, `fast_build.py --help` runs, and
`base_body_low_textured.blend` opens in Blender 5.2.

## Members' zip (2026-12-03)
`Downloads/r6-muscle-body (members).zip` (151 MB, 137 files) is the copy to hand out. It's standalone: the notes are
back inside the skill as `vault/` (with the galaxy theme), `SKILL.md` and the notes point at `vault/` and `../`
again, and `INSTALL.md` says how to set it up. Personal names became "the user", and the Windows user folder saved inside
the `.blend` files became `user_`. No licence or hidden marks. Your installed copy and these notes are unchanged. To
make a fresh one after changes, copy the skill and this folder the same way.

## Before first use
- Needs Blender 5.2 (installed), Python 3 with Pillow and numpy (installed), and Studio with its MCP for hair and import.
- The notes say "the user" for whoever made those builds. Our own rules still win: images only via /codex, character
  builds start with a /codex concept image, animations made in Blender as KeyframeSequences.
