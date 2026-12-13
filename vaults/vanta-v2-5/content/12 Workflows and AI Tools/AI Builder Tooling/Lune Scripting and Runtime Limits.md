---
tags: [roblox, lune, luau, tooling, offline-analysis]
updated: 2026-11-01
sources:
  - https://github.com/lune-org/lune
  - https://github.com/lune-org/lune/releases
  - https://github.com/lune-org/lune/blob/main/CHANGELOG.md
  - https://lune-org.github.io/docs/getting-started/2-command-line-usage/
  - https://lune-org.github.io/docs/getting-started/4-security/
  - https://lune-org.github.io/docs/roblox/1-introduction/
  - https://lune-org.github.io/docs/roblox/4-api-status/
  - https://lune-org.github.io/docs/api-reference/roblox/
  - https://lune-org.github.io/docs/api-reference/fs/
  - https://lune-org.github.io/docs/api-reference/process/
  - https://lune-org.github.io/docs/api-reference/task/
---
# Lune Scripting and Runtime Limits

Lune is a standalone Luau runtime with extra libraries for local files, processes, networking, and Roblox place/model data. Its Roblox API can deserialize and serialize place or model files and provide a limited set of Instance methods and datatypes. It does not run a complete Roblox experience or emulate the engine. [Lune project](https://github.com/lune-org/lune) · [Roblox library](https://lune-org.github.io/docs/roblox/1-introduction/) · [API status](https://lune-org.github.io/docs/roblox/4-api-status/)

## Good uses

- Run focused Luau scripts outside Studio with the documented command lune run script-name; Lune searches for a matching .luau file. [Command-line usage](https://lune-org.github.io/docs/getting-started/2-command-line-usage/)
- Inspect a copied place or model hierarchy, names, classes, tags, attributes, or supported properties with the @lune/roblox library. Verify every method or datatype against the current API status.
- Automate local reports or safely transform a copied file where the needed Roblox APIs are supported. Read and write using @lune/fs, and keep a separate original. [Roblox API](https://lune-org.github.io/docs/api-reference/roblox/) · [Filesystem API](https://lune-org.github.io/docs/api-reference/fs/)

## Limits

Lune's Roblox library is deliberately smaller than the Roblox engine. Missing APIs may be out of scope, and API status can change by release. Check the installed runtime's version, changelog, examples, and current API page before relying on a function. The API status page is a starting point, not proof that every engine behavior is present. [API status](https://lune-org.github.io/docs/roblox/4-api-status/) · [Changelog](https://github.com/lune-org/lune/blob/main/CHANGELOG.md)

Lune cannot verify Roblox physics, rendering, GUI layout, replication, RemoteEvents, client/server authority, live services, avatar behavior, device input, or an actual play loop. Its task scheduler is a local runtime scheduler whose timing depends partly on the host operating system; it is not Roblox's scheduler. [Task API](https://lune-org.github.io/docs/api-reference/task/)

## Safety and versioning

Lune scripts can access files and programs on the machine. Inspect scripts before running them, use a narrow working folder, and operate on copies. Treat network and child-process features as external side effects; do not call them during an offline asset audit. Never place secrets in scripts or logs. [Lune security](https://lune-org.github.io/docs/getting-started/4-security/) · [Process API](https://lune-org.github.io/docs/api-reference/process/)

The releases page listed v0.11.1 as latest when checked on 2026-11-01. Pin the version used for a project and review the official releases and changelog before upgrades; do not assume a guide written for another release matches the installed runtime. [Lune releases](https://github.com/lune-org/lune/releases)

Use [[Workflow - Analyze Roblox Files Offline with Lune]] for a read-only first pass. Follow it with [[Workflow - Inspect and Verify a Roblox Studio Build Through MCP]] when engine behavior must be checked.

**Back:** [[AI Builder Tooling Index]]
