---
name: studio-beta-features
description: "Studio beta features the developer enabled 2026-10-16 (Upgraded UIShadows/UIGradients, Solid Modeling on Meshes, etc.) and the rule that beta-only APIs must not ship"
metadata:
  node_type: memory
  type: project
  originSessionId: 6f86ea1b-75c1-443a-802b-90d5f4776364
  modified: 2026-10-16T14:40:14.005Z
---

On 2026-10-16 the developer enabled these Studio betas: Upgraded UIShadows, Upgraded UIGradients, Solid Modeling On Meshes, Party Simulator, Playtest Agent, Remote Breakpoints, Scene Analysis.

Upgraded UIShadow (devforum.roblox.com/t/studio-beta-upgraded-uishadow-capabilities/4934553): `Mode = Text` (shadow from text glyphs on TextLabel/TextButton/TextBox), `Inset = true` (inner shadow; Offset sets direction, positive Spread grows inward), `ShowBehindParent = false` (no darkening behind transparent elements), a child `UIGradient` tints the shadow; `BlurRadius`, `Color`, `Transparency`. Spread/Inset/ShowBehindParent do nothing in Text mode. Known bug: rich text + text shadow ignores Color/Transparency. Keep < 100 UIShadows on screen.

**Why:** "You cannot publish live experiences with these capabilities during the Studio beta" — they only reach players once released to the client.

**How to apply:** Don't build shipped UI/VFX on beta-only properties (UIShadow Mode/Inset/ShowBehindParent/gradients, UIGradient radial/conic/tile, mesh CSG) unless it degrades gracefully without them, and tell the developer when a change depends on a beta. Prototyping in Studio is fine.
