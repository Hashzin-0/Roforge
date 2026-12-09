# Changelog

## 1.1.0 — 2026-12-09
- Replaced platform inference with an explicit `ide` parameter supplied by the calling LLM.
- Unified audit and optional native conversion behind POST `/api/v1/capabilities/install`.
- Preserved original file paths and contents when no IDE is supplied.
- Removed the standalone detect and install-plan routes.
- Clarified that the API returns prepared files and does not write to the local IDE filesystem.

## 1.0.0 — 2026-12-09
- Added platform-aware Skill and supported custom-agent conversion.
- Added read-only static audit, least-privilege defaults and non-destructive installation planning.
- Documented unsupported MCP/plugin and IDE adapters instead of guessing native formats.
