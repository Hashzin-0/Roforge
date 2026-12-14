---
tags: [tools, rag, claude]
updated: 2026-10-25
---
# Vault Search (RAG)

Back to Home · [[Dev Team]]

Claude Code can now search this whole vault by meaning, not just by exact words. Ask about any project, method or reference, and Claude pulls the matching notes first.

- **Tool:** `search_vault` in Claude Code (MCP server `vault-rag`), available in every new session.
- **Runs locally:** a free embedding model on this PC (BGE-small). No notes are uploaded anywhere.
- **Stays current:** each search re-reads only the notes changed since the last one.
- **Covers:** every `.md` note (959 notes, 6,031 sections on 2026-10-25). Images, Blender files and code aren't included.
- **Files:** the program and index are in `~\vault-rag\`, outside the vault.

Rebuild by hand (rarely needed): `cd ~\vault-rag` then `uv run --script vault_rag.py index`.
