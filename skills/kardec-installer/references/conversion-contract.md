# Roforge conversion API

Base path: /api/v1/capabilities.

- GET /platforms returns platform IDs, official docs, verification date, artifact types and project/user roots.
- POST /detect accepts { "evidence": ["VS Code", ".github/skills"] } and returns detected platform, confidence and candidates. Unknown/ambiguous requires clarification.
- POST /audit accepts a list of {path,content} files and returns static findings. No code executes.
- POST /convert accepts name, description, artifactType (skill|agent|plugin; plugin is currently unsupported), targetPlatform, scope (project|user), files and optional approveReviewFindings and approveMetadataLoss. Returns converted files, destination and audit. Critical findings return 422; unresolved suspicious findings return 409.
- POST /install-plan accepts identity/scope and exact source files, re-audits and returns the exact directory/file write list, permissions, network calls, commands, execution and rollback. It never writes to a local IDE.

Limits: 80 files, 250 KB/file, 1.5 MB total. Paths must be relative and cannot traverse parent directories. Inputs are Zod-validated. The rate limiter is in-memory and is only a basic single-instance guard; production multi-instance deployments require shared storage.

The API does not fetch arbitrary URLs, clone repositories, extract archives or install plugins. The local agent separately fetches and inspects sources with approved tools.
