---
tags: [index, roblox, vfx]
updated: 2026-11-01
sources: []
---
# VFX Index

Roblox particles, beams, trails, textures, effect recipes, timing, layering, and performance.

See the [[Dimensions/04 Know-how/VFX notes/00 START HERE|Dimensions combat VFX guide]], [[Dimensions/04 Know-how/VFX notes/02 Craft/Layer Cookbook|layer recipes]], and [[Dimensions/04 Know-how/VFX notes/06 Pack Effects/Pack Effects Index|effect catalog with Lua data]].

## Building blocks
- [[Roblox ParticleEmitters Beams and Trails]] — ordered setup recipe for the exact official textured-sparkle Beam sample, plus particle and Trail guidance
- [[ParticleEmitter White Ring Pulse Recipe]] — exact Creator Hub ring sample values using an `rbxassetid://` image; it is separate from the built-in catalog and remains untested
- [[VFX Texture Creation for Roblox Effects]]
- [[Runtime-Generated Contact Star Particle Recipe]] — proposed 128×128 four-point RGBA formula and one-particle contact setup; the image and generated TextureContent assignment remain untested
- [[Runtime-Generated Directional Streak Particle Recipe]] — proposed 128×128 tapered RGBA mask and three-particle motion-aligned burst; image and TextureContent assignment remain untested
- [[Roblox Built-In Texture and Alpha Probe Record Template]] — reusable record for `ParticleEmitter.TextureContent` assignment, guarded decoded-alpha attempt, and separate light/dark renders; captures target OS and exact Studio/client build because `rbxasset://` points to device content; no Studio test has been run
- [[Runtime-Generated Soft Smoke Particle Recipe]] — exact proposed 128×128 overlapping-puff alpha mask and low-rate smoke emitter; API assignment and visual result are untested
- [[Roblox Fire and Smoke Class Torch Recipe]] — Creator Hub Fire/Smoke class values with no texture path and non-replicated-property limits explicit
- [[Roblox Sparkles Class Aura Recipe]] — no-upload character aura from the Sparkles class sample, separate from the packaged sparkle Beam texture; exact look remains untested
- [[Roblox ForceField Character Shield Recipe]] — native character shield effect with the official 15-second sample and its gameplay protection behavior explicit; appearance remains untested
- [[Particle Flipbooks and Sheet Animation]]
- [[Reference Breakdown - TikTok Roblox Dev Clips (Nov 2026)]] — VFX clips: grayscale-until-hit, 3-stage colour escalation, blackout cut, radial impact frame, glitch cube
- Test 006 - Sky Dive Ultimate VFX: **our first accepted ultimate**, a red sky-dive slam (launch → sky star → dive → impact frame → crater → fade) with sound. It has 3 rounds of before and after and 10 lessons. The code, 10 toon textures, Codex prompts and rock FBX are in [[Sky Dive Ultimate - Build Files]]. Start here for any big move.
- [[Reference Breakdown - Flipbook and Texture Sheets]] — ~140 studied sheets (incl. ring texture sets and a black-ink toon flipbook library): greyscale two-value art, burst timing baked into frames, ink twins, black-bg = additive only, 1024 / 4×4 / 8×8 fixes
- [[VFX Preview Stage and Capture Recipes]] — fixed stage/camera, static-versus-motion capture, and evidence labels

## Effect recipes and budgets
- [[Reference Breakdown - Event VFX, Auras and Slash Packs]] — measured from studied packs: LightInfluence 0, glow + dark twin, negative LightEmission, map-scale emitter boxes, event templates, trail stacks
- [[Reference Breakdown - Admin Abuse Event Pack]] — UNSAFE pack (hidden require backdoor + hard-coded admin): black hole vortex, galaxy beam dome, cosmic stars, clock, glitch, concert stage, weather template, sky/atmosphere per event, admin panel UI
- [[Reference Breakdown - SoulGaia Weapon Showcase]] — equipped-weapon idle auras measured layer by layer (17 PE / 5 beams and 29 PE / 17 beams), Neon-sheet blade core, breathing glares, S-wave beam chain; compared with the slash-kit bar
- [[Reference Breakdown - Love Skill, Beam, Aura and Anime Character Packs]] — LoveSkill charge-then-blast timeline (292 attribute-driven emitters), negative-LE ink aura, lucky block reveal tweens, Cyber map-skin event, anime rig animation stats
- [[Hit Slash and Melee Impact Recipes]]
- [[Explosion and Projectile Effect Recipes]]
- [[Slow Landmark Flare Recipe]] — official low-rate flare scalar values with separately labeled proposed Size/Transparency keypoints; uses an `rbxassetid://` texture and remains untested
- [[Layered Lava Splash Flipbook Recipe]] — three exact Creator Hub particle layers with 64-frame OneShot flipbooks; uploaded asset IDs and one source Rate/interval conflict remain explicit
- [[Layered Lava Flow Beam Recipe]] — exact three-layer Beam settings for a lava flow; asset-ID crust texture and unspecified TextureMode remain explicit
- [[Volcano Smoke Plume Recipe]] — exact Creator Hub color, size, motion, and light settings with malformed transparency endpoint and capped lifetime treated as proposals
- [[Lava Surface Ripple Recipe]] — exact five-point Size and Color settings over a dark Foil surface; caption/Texture IDs, invalid Transparency endpoint, and Speed mismatch are disclosed
- [[Volcanic Ember Particle Recipe]] — documented motion, Color, Size, and Squash curves plus proposed exact Rate and Transparency values, all untested
- [[Waterfall Edge Outflow Beam Recipe]] — exact Creator Hub width, texture, Wrap, Color, and Transparency values; six-/five-keypoint curves need at least five Beam segments
- [[Waterfall Impact Splash Particle Recipe]] — exact dense-splash and droplet particle curves and rates; Rotation/RotSpeed prose mismatches and uploaded image limits are explicit
- [[Waterfall White Water Particle Recipe]] — exact paired gentle/turbulent settings with source unit and number/prose mismatches called out; target geometry remains untested
- [[Waterfall Foam Ripple Particle Recipe]] — exact slow, low-surface ripple settings and expanding Size curve; uploaded texture and impact geometry remain unverified
- [[Waterfall Mist and Rainbow Particle Recipe]] — exact three-layer plume values with lifetime, size, and hierarchy mismatches kept explicit; assets and geometry are unverified
- [[Waterfall Main Cascade Beam Recipe]] — exact FastDrop and SlowDrop Beam layers; six-/five-keypoint curves need at least five Beam segments, with other source gaps explicit
- [[FPS Port Shot and Impact VFX]]
- [[Toy Room Block Lobber Projectile and Splash Readability]]
- [[Toy Room TD Toy Train Aura Membership and Feedback]] — visual-only range ring and affected-tower state for the target Train aura
- [[Toy Room TD Leak and Objective Damage Feedback]] — restrained pillow-fort response driven by accepted server leak events
- [[Aura and Magic Effect Recipes]]
- [[VFX Performance Budgets and Cleanup]]

## Workflow
- [[Workflow - Build a Layered Roblox VFX Asset]]
- [[Workflow - Generate a No-Upload Roblox VFX Texture]] — step-by-step workflow for glow, ring, crescent, and proposed soft-puff smoke textures
- [[Workflow - Build and Verify a Roblox Projectile Visual]]
- [[Workflow - Build and Verify Toy Room TD Toy Train Aura Feedback]]
- [[Workflow - Build and Verify Toy Room TD Leak Feedback]]

The baseline building blocks, effect recipes, and cleanup guidance are indexed above. The FPS port shot/impact visuals and toy-room projectile visuals are target-specific proposals; target-specific effects and performance still need validation in the deferred builds. See the backlog.

**Back:** Home
