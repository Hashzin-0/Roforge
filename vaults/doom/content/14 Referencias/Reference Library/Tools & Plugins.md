---
tags: [research, tools, blender, roblox, plugins]
updated: 2026-10-25
---
# Tools & plugins

Back to [[Reference Library]] · [[Community Skills]]

## Installed on 2026-10-25
**Blender 5.2 extensions.** All are from the official extensions.blender.org catalogue, GPL-3, SHA-256 checked, installed headless into the `user_default` repo and enabled. Open Blender to see them. Each one shows up in the sidebar (N panel) or in the Dope Sheet/Graph Editor.

| Extension | Version | Use it for |
|---|---|---|
| **B Onion Skin** | 1.1.0 | See the poses before and after while blocking combat keys. Built for 5.2 |
| **QuickPath RKNZ** | 2.2.0 | One-click motion paths on bones. Check the **arcs** of a sword tip or fist |
| **Wiggle Bones** | 1.1.2 | Wiggle 2 rebuilt for Blender 5. Spring physics on capes, coat tails, hair ([[Hair Pack]]) and ponytails, then bake to keys |
| **Easeit** | 2.0.3 | Easing presets on keys: fast in, abrupt stop, slow recovery ([[Pro Animation Technique]]) |
| **Stop Motion Style Animator** | 0.3.2 | Turns smooth animation into stepped "on twos/threes" for the anime snap. Bake before export |
| **Anim Reviewer** | 1.1.3 | Better playblasts for reviewing clips before sending to Studio |

**Checked headless after install:** they register `onion_skin.*`, `wiggle.bake`, `anim.stop_motion_apply`, `render.anim_review`, and the QuickPath and Easeit panels.

Already installed: **eclipse_blender** (the Eclipse ↔ Blender bridge), **BlenderMCP**, **Roblox Starter Rigs**.
⚠️ Roblox Starter Rigs logs a `register_class ... AppendRobloxianOperator already registered` error on every Blender start. It was there before this install. It still loads, but reinstall it if its menu goes missing.

Not changed: Blender's **Online Access** setting is still off. Extensions were installed from verified files instead.

## Roblox Studio plugins (Vanta installs these in Studio)
| Plugin | Get it | Why |
|---|---|---|
| **Eclipse Animator** ($19.99, v1.098) | [Creator Store](https://create.roblox.com/store/asset/86116556258301/Eclipse-Animator) | Main animator (already in use). Its **Module Exporter** turns cutscenes into scriptable files |
| **VFX Forge** ($14.99) | [itch.io](https://zilibobi.itch.io/vfx-forge) (newest) · [Creator Store](https://create.roblox.com/store/asset/133927382668067/VFX-Forge) (frozen at v2.1.0; buying there still unlocks updates on Discord) | Mesh, flipbook, Bézier and lightning VFX plus camera shakes. See [[Eclipse Animator & VFX Forge]] |
| Moon Animator 2 | Creator Store | Only for older clips made in Moon |

## Open-source Roblox modules for combat (GitHub)
| Module | Stars | Use |
|---|---|---|
| [zilibobi/forge-vfx](https://github.com/zilibobi/forge-vfx) | 19 | **Emit module** for VFX Forge effects in game. `init()`, then emit from an instance |
| [Sleitnick/RbxCameraShaker](https://github.com/Sleitnick/RbxCameraShaker) | 128 | Proven camera shake (EZ Camera Shake port). Heavies and ultimates only |
| [x-up/ShapecastHitbox](https://github.com/x-up/ShapecastHitbox) | — | Shapecast hitboxes that follow the swing and don't miss fast attacks |
| [RedTrioVirus/HitboxClass](https://github.com/RedTrioVirus/HitboxClass) | 28 | Simpler box hitboxes |
| [PostoFisso/Roblox-Ability-Combat-Framework](https://github.com/PostoFisso/Roblox-Ability-Combat-Framework) | — | Reference layout: abilities as modules, cooldowns, hitboxes, damage pipeline |
| [Brawldude2/RagdollService](https://github.com/Brawldude2/RagdollService) | 7 | Ragdoll for all rig types. The battlegrounds "hard state" (TSB) |
| [bstummer/CutsceneService](https://github.com/bstummer/CutsceneService) | 11 | Multi-point Bézier camera cutscenes for ultimates and wall-combo cinematics |
| [netslashh/EasyCutscene2](https://github.com/netslashh/EasyCutscene2) | — | Lighter cinematic camera sequences |
| [Planderpn/Roblox-Combat-Framework](https://github.com/Planderpn/Roblox-Combat-Framework) | — | Reference for an open battlegrounds combat loop: M1 combos, hitboxes, blocking, dashing, stun |
| [Cautioned/Blender-Animations-Plugin](https://github.com/Cautioned/Blender-Animations-Plugin) | 111 | Alternative Blender ↔ Roblox animation import/export, if the Eclipse bridge fails |
| [iBrushC/animextras](https://github.com/iBrushC/animextras) | 192 | More onion skinning and animation extras (not installed, because B Onion Skin covers it) |

## Roblox Animation Graphs (full release 15 Jul 2026)
A built-in visual motion-tree editor (Avatar tab → select a rig with an Animator → Create Graph). It runs in live games and **replicates automatically**. It's optional: old `LoadAnimation` scripts still work.
- **Nodes:** Clip, Sequence, Random Sequence · Blend1D / Blend2D (with phase sync) · Select / Priority Select (switch by parameter) · **Mask** (restrict to joints, e.g. upper body) · **Over / Add / Subtract** (layers with weight sliders). State machines and Luau expressions are in a separate beta.
- **Scripting:** typed parameters (Number, String, Boolean, Enum), set with `track:SetParameter("WalkSpeed", 16)`. Works with custom rigs and AnimationController targets.
- **For battlegrounds:** **Mask + Over** plays attacks over walk and run (moving M1s). **Add** with a weight slider gives additive flinches ([[Pro Animation Technique]] hit-reaction tiers). Random Sequence varies idles and hit reactions.
- **Gaps:** no marker-driven logic, no clip-end event and no IK nodes yet, so **combo timing and hitstop stay in script** (markers on the clips, `AdjustSpeed(0)` for hitstop). Huge graphs get slow to edit. A Blend2D negative-Y bug was reported.
- **State machines and Luau expressions** ([Studio beta, Oct 2026](https://devforum.roblox.com/t/studio-beta-introducing-state-machines-and-luau-expressions-for-animation-graphs/4921939)): animation states and transitions inside the graph, with one-line Luau conditions (math, comparisons, if/else, Vector3; no loops, tables or DataModel access) and priorities for simultaneous transitions. **Studio only, not live games yet.** They handle animation states, not gameplay states (pass Humanoid states in as parameters). Good later for idle → combat-stance → attack flows, once they ship to live games.
- Source: [DevForum full release](https://devforum.roblox.com/t/full-release-animation-graphs-create-complex-character-motion-visually/4739840) · [IKControl docs](https://create.roblox.com/docs/en-us/animation/inverse-kinematics) (procedural IK, e.g. foot planting and look-at, outside the editor).

## Roblox Character Controller Library (movement)
- **Full release April 2026:** a Luau character controller that replaces the Humanoid's built-in movement. An AbilityManager evaluates abilities every frame using Sensors, Labels and Rules. Physics runs through the ControllerManager. Defaults: Humanoid-state equivalents plus crouch, strafe and sprint.
- **Oct 8, 2026 Studio beta:** new default Sprint and Crouch, plus a **Custom Abilities API**, the natural home for battlegrounds dashes, double jumps and wall-runs (Talonix). There's no built-in dash.
- Check it against the [[movement-system]] skill before switching. Sources: [beta (Mar 2026)](https://devforum.roblox.com/t/studio-beta-avatarabilities-library-for-a-luau-based-character-controller/4403904) · [full release](https://devforum.roblox.com/t/full-release-the-future-of-character-movement-character-controller-library/4565267) · [custom abilities beta](https://devforum.roblox.com/t/studio-beta-expanding-the-character-controller-library-new-default-abilities-custom-abilities-api/4863739).

## Coming on the Roblox roadmap ([Fall 2026 update](https://devforum.roblox.com/t/creator-roadmap-2026-fall-update/4880208))
| Feature | When | Why it matters |
|---|---|---|
| **2D particles** (screen-space sparks, smoke, fireworks on UI) | Late 2026 | Real particles on impact frames and ultimate overlays |
| **Animated image containers** (frames grouped into named clips) | Late 2026 | Native 2D impact-frame sequences without scripts |
| **Direct sprite sheet import** (with loops and metadata) | Late 2026 | Flipbook pipeline from Blender or Photopea gets simpler |
| **Collision summaries** (per-frame contact data) | Early 2027 | Hit sparks and impact sounds exactly where parts touch |
| **Motion matching for Animation Graphs** | Early 2027 | Smoother locomotion transitions |
| Fluid dynamics improvements | Slipped to Early 2027 | — |

Already available: **particle flipbooks** are a full release, at any square power-of-two size from 8×8 to 1024×1024 ([release post](https://devforum.roblox.com/t/particles%E2%80%99-flipbook-release/2029388)). Render Blender flipbooks at 1024² maximum.

## Blender ↔ Roblox animation routes
| Route | How | Notes |
|---|---|---|
| **R6 IK + FK Blender Rig** ([DevForum, v2.22](https://devforum.roblox.com/t/r6-ik-fk-blender-rig-v222/3586405)) | A free community R6 rig with IK legs and FK/IK arms | The standard rig Roblox animators use in Blender. Tools need a special rig, with the tool welded to an AnchorPoint |
| **Clipboard route** (Cautioned plugin) | Blender → copy to clipboard → Studio "Blender Animations ultimate edition" → Import Animation → paste | If nothing happens, re-export (the clipboard was overwritten) |
| **FBX route** | Bake Animation ON, Add Leaf Bones OFF, Apply Scalings = FBX Unit Scale, apply rotation and scale first, axes set for Roblox | The default FBX settings give frozen or broken clips. Roblox ignores constraints and modifiers, so bake them. The Aug 2026 Animation Clip Editor importer has import-time fixes for scale and rig type (not verified) |
| **Eclipse bridge** (eclipse_blender, installed) | Blender armature ↔ Eclipse both ways | Vanta's current route for the Samurai clips |

Server-authoritative rule ([[Vanta Studio Methods|Vanta Studio Methods]]): hitboxes run on the server, or are validated there. Client hitboxes only for feel.

## Also installed this session
- **Agent Reach** (CLI + Claude skill): YouTube search and subtitles, GitHub, web reading. YouTube rate-limits after about 15 fast searches, then pauses for an hour.
