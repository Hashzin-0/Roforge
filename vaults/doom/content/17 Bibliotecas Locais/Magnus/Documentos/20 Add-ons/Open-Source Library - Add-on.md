---
area: "20 Add-ons"
title: "Open-Source Library - Add-on"
tags: [add-on, open-source, roblox, luau]
cssclasses: [magnus-a20]
---
# Open-Source Library

> [!magnus-addon] Optional add-on: separate download coming to the website
> Magnus links to these projects on GitHub instead of copying their code. The offline pack (every repo snapshotted, sorted by shelf, with each LICENSE and README kept) is a separate download, coming to the [AI Maxing website](https://aimaxing.netlify.app).

**194 open-source Roblox and Luau projects**, checked for a license that allows reuse and sorted into 12 shelves. Each name links to its official repository.

**Licenses:** MIT 150 · Apache-2.0 18 · MPL-2.0 16 · AGPL-3.0 4 · CC0-1.0 3 · Unlicense 2 · GPL-3.0 1. MIT, Apache-2.0, Unlicense and CC0 are permissive. MPL-2.0 keeps changed files open. GPL and AGPL code must stay under the same license if you ship it, so read [[Open Source Licensing - Hub]] before you copy from those.

## How to use code from here
1. Prefer installing a library with **Wally** (or the Creator Store) over copying files, so you get updates.
2. Keep the project's LICENSE next to any code you copy.
3. Read the code before you ship it: [[Plugin and Free Model Safety Checklist]].
4. Ask your AI to explain a module before you change it: [[Flow - Prompting AI for Correct Roblox Code - Context Packs, API Names and Acceptance Tests]].

## Starter picks per blueprint
| Blueprint | Look at |
|---|---|
| [[Blueprint - Obby]] | Coding-Roblox-Games-Made-Easy, ProfileStore |
| [[Blueprint - Simulator]] | TS-Halloween-Simulator, bocchi-upgrade-tree, Knit |
| [[Blueprint - Tycoon]] | Industry-Tycoon, factorial-defence-rbx |
| [[Blueprint - Tower Defense]] | slime-defense, jecs, Squash |
| [[Blueprint - Horror]] | Character-Realism, raycastHitboxRbxl, Workshop |
| [[Blueprint - Battlegrounds]] | raycastHitboxRbxl, QuickZone |
| [[Blueprint - Racing]] | A-Chassis, OpenChassis |
| [[Blueprint - RPG and Adventure]] | vesteria |
| [[Blueprint - Shooter]] | Nexus-Battles, Roblox-Battle-Royale-Template |

## Shelves
- [[#Toolchain - Rojo Wally and Linters]]
- [[#Luau Language]]
- [[#Data Saving]]
- [[#Frameworks and Utility Libraries]]
- [[#Networking]]
- [[#UI Libraries]]
- [[#Testing]]
- [[#Gameplay Modules]]
- [[#Open Source Games and Kits]]
- [[#AI and Studio Automation]]
- [[#Curated Resource Lists]]
- [[#Roblox Official Open Source]]

## Toolchain - Rojo Wally and Linters

Pro tooling: sync files into Studio, install packages, lint, format, type-check and deploy.

> [!tip] Where to start
> Start with Rojo + Rokit + Wally + StyLua + selene + luau-lsp. That is the modern Roblox pro setup.

| Project | Author | What it is | License |
|---|---|---|---|
| [aftman](https://github.com/LPGhatguy/aftman) | LPGhatguy | Aftman is a toolchain manager. It enables installing project-specific command line tools and switching between them seamlessly. | MIT |
| [argon](https://github.com/argon-rbx/argon) | argon-rbx | Argon: a full-featured two-way sync CLI for Roblox (Rojo alternative). | Apache-2.0 |
| [asphalt](https://github.com/jackTabsCode/asphalt) | jackTabsCode | An assets-as-files tool for Roblox | MIT |
| [darklua](https://github.com/seaofvoices/darklua) | seaofvoices | A command line tool that transforms Lua code | MIT |
| [foreman](https://github.com/Roblox/foreman) | Roblox | Toolchain manager for Roblox projects | MIT |
| [luau-lsp](https://github.com/JohnnyMorganz/luau-lsp) | JohnnyMorganz | Language Server Implementation for Luau | MIT |
| [lune](https://github.com/lune-org/lune) | lune-org | A standalone Luau runtime | MPL-2.0 |
| [mantle](https://github.com/blake-mealey/mantle) | blake-mealey | An infrastructure-as-code and deployment tool for Roblox. | MIT |
| [modern-roblox-ts-template](https://github.com/howmanysmall/modern-roblox-ts-template) | howmanysmall | A template repository for creating a Roblox game using roblox-ts and Flamework. | Unlicense |
| [moonwave](https://github.com/evaera/moonwave) | evaera | Moonwave is a command line tool for generating documentation from comments in Lua source code. | MPL-2.0 |
| [pesde](https://github.com/pesde-pkg/pesde) | pesde-pkg | A package manager for the Luau programming language, supporting multiple runtimes… | MIT |
| [place-ci-cd-demo](https://github.com/Roblox/place-ci-cd-demo) | Roblox | Official demo of a place CI/CD flow with Rojo and the Open Cloud Luau execution API. | MIT |
| [rbx-dom](https://github.com/rojo-rbx/rbx-dom) | rojo-rbx | Roblox DOM and (de)serialization implementation in Rust | MIT |
| [rbxcloud](https://github.com/Sleitnick/rbxcloud) | Sleitnick | CLI and library for Roblox Open Cloud API | MIT |
| [rbxlx-to-rojo](https://github.com/rojo-rbx/rbxlx-to-rojo) | rojo-rbx | Tool to one time convert Roblox places to Rojo projects | MPL-2.0 |
| [rbxmk](https://github.com/Anaminus/rbxmk) | Anaminus | A tool for processing Roblox files. | MIT |
| [remodel](https://github.com/rojo-rbx/remodel) | rojo-rbx | Scriptable Roblox multitool: Manipulate instances, model files, places, and assets on… | MIT |
| [Roblox-File-Format](https://github.com/MaximumADHD/Roblox-File-Format) | MaximumADHD | A C# library designed to make it easy to create and manipulate files in Roblox's… | MIT |
| [roblox-game-boilerplate](https://github.com/frrazer/roblox-game-boilerplate) | frrazer | Roblox game boilerplate for AI agents: Rojo, Wally, typed Packet networking… | Unlicense |
| [roblox-project-template](https://github.com/BrookenRecord/roblox-project-template) | BrookenRecord | A comprehensive starting point for Roblox projects. Implements Rojo, Darklua, Wally… | MIT |
| [roblox-ts](https://github.com/roblox-ts/roblox-ts) | roblox-ts | A TypeScript-to-Luau Compiler for Roblox | MIT |
| [rojo](https://github.com/rojo-rbx/rojo) | rojo-rbx | Rojo enables Roblox developers to use professional-grade software engineering tools | MPL-2.0 |
| [rojo.space](https://github.com/rojo-rbx/rojo.space) | rojo-rbx | Rojo website | MIT |
| [rokit](https://github.com/rojo-rbx/rokit) | rojo-rbx | Next-generation toolchain manager for Roblox projects. | MIT |
| [run-in-roblox](https://github.com/rojo-rbx/run-in-roblox) | rojo-rbx | run-in-roblox is a tool to run a place, a model, or an individual script inside Roblox Studio. | MIT |
| [selene](https://github.com/Kampfkarren/selene) | Kampfkarren | selene is a blazing-fast modern Lua linter written in Rust. | MPL-2.0 |
| [setup-rokit](https://github.com/CompeyDev/setup-rokit) | CompeyDev | GitHub action to install and run rokit; a toolchain manager. | MIT |
| [studio-wally](https://github.com/fewkz/studio-wally) | fewkz | Roblox plugin for installing and updating wally packages directly from studio. | MIT |
| [StyLua](https://github.com/JohnnyMorganz/StyLua) | JohnnyMorganz | A Lua code formatter | MPL-2.0 |
| [stylua-action](https://github.com/JohnnyMorganz/stylua-action) | JohnnyMorganz | GitHub Action to run StyLua, a Lua code formatter. | MIT |
| [tarmac](https://github.com/Roblox/tarmac) | Roblox | Command line tool to manage Roblox assets | MIT |
| [types](https://github.com/roblox-ts/types) | roblox-ts | TypeScript typings for the Roblox platform. Partially handwritten and partially… | MIT |
| [vscode-rojo](https://github.com/rojo-rbx/vscode-rojo) | rojo-rbx | Visual Studio Code plugin for Rojo | MPL-2.0 |
| [wally](https://github.com/UpliftGames/wally) | UpliftGames | Wally: the package manager for Roblox projects (install Luau libraries with one command). | MPL-2.0 |

## Luau Language

The language itself: compiler and VM source, the official docs site, the Lute runtime and the playground.

> [!tip] Where to start
> Read the docs site folder first; open the compiler source only when you want to know exactly how something works.

| Project | Author | What it is | License |
|---|---|---|---|
| [luau](https://github.com/luau-lang/luau) | luau-lang | Luau (lowercase u, /ˈlu.aʊ/) is a fast, small, safe, gradually typed embeddable scripting language derived from Lua. | MIT |
| [lute](https://github.com/luau-lang/lute) | luau-lang | A standalone Luau runtime for general-purpose programming | MIT |
| [mandolin](https://github.com/luau-lang/mandolin) | luau-lang | Mandolin is designed to consume developer tooling related features of Lute, the Roblox-independent Luau runtime. | MIT |
| [playground](https://github.com/luau-lang/playground) | luau-lang | A browser-based Luau code playground with execution and IDE features. | MIT |
| [site](https://github.com/luau-lang/site) | luau-lang | The official Luau website and language documentation (luau.org). | MIT |

## Data Saving

Saving player data without losing it: session locking, retries, migrations, offline testing.

> [!tip] Where to start
> New project? Use ProfileStore. Testing offline? MockDataStoreService.

| Project | Author | What it is | License |
|---|---|---|---|
| [data-stores-batch-processor-cli](https://github.com/Roblox/data-stores-batch-processor-cli) | Roblox | Official Roblox CLI for batch processing DataStore entries through Open Cloud (use with care). | MIT |
| [DataDelve](https://github.com/pinehappi/DataDelve) | pinehappi | Graphical interface for Roblox's DataStore API. | AGPL-3.0 |
| [lapis](https://github.com/nezuo/lapis) | nezuo | Lapis: a DataStore abstraction with session locking, retries, migrations and validation. | MIT |
| [lyra](https://github.com/paradoxum-games/lyra) | paradoxum-games | Advanced player data management with a simple API | MIT |
| [MockDataStoreService](https://github.com/buildthomas/MockDataStoreService) | buildthomas | Emulation of Roblox's DataStoreService for seamless offline development & testing | Apache-2.0 |
| [ProfileService](https://github.com/MadStudioRoblox/ProfileService) | MadStudioRoblox | ProfileService: the classic session-locked DataStore wrapper (use ProfileStore for new projects). | Apache-2.0 |
| [ProfileStore](https://github.com/MadStudioRoblox/ProfileStore) | MadStudioRoblox | ProfileStore is a Roblox DataStore wrapper that streamlines auto-saving, session locking and a few other features for the game developer. ProfileStore's… | Apache-2.0 |
| [ReplicaService](https://github.com/MadStudioRoblox/ReplicaService) | MadStudioRoblox | Roblox state replication system | Apache-2.0 |

## Frameworks and Utility Libraries

Game structure and everyday helpers: frameworks, promises, signals, cleanup, ECS, serialization.

> [!tip] Where to start
> Most games only need: a cleanup helper (Janitor or Trove), Promise, a Signal and maybe Knit or an ECS.

| Project | Author | What it is | License |
|---|---|---|---|
| [AeroGameFramework](https://github.com/Sleitnick/AeroGameFramework) | Sleitnick | AeroGameFramework is a Roblox game framework that makes development easy and fun. The… | MIT |
| [Base64](https://github.com/Reselim/Base64) | Reselim | A pretty fast Luau Base64 encoder/decoder | MIT |
| [bitbuffer](https://github.com/Dekkonot/bitbuffer) | Dekkonot | A binary stream module for packing binary data in pure Lua | MIT |
| [centurion](https://github.com/paradoxuum/centurion) | paradoxuum | A flexible and extensible command framework for roblox-ts | MIT |
| [charm](https://github.com/littensy/charm) | littensy | Atomic state management for Roblox | MIT |
| [Cmdr](https://github.com/evaera/Cmdr) | evaera | Extensible command console for Roblox developers | MIT |
| [core](https://github.com/rbxts-flamework/core) | rbxts-flamework | Flamework is an extensible game framework. It requires typescript and offers many useful… | MIT |
| [ecr](https://github.com/centau/ecr) | centau | A sparse-set based ECS library for Luau. | MIT |
| [framework](https://github.com/axiom-co/framework) | axiom-co | A feather light game framework for Luau | MIT |
| [goodsignal](https://github.com/stravant/goodsignal) | stravant | A Roblox Lua Signal implementation that has full API and behavioral parity with Roblox'… | MIT |
| [Janitor](https://github.com/howmanysmall/Janitor) | howmanysmall | Janitor library. | MIT |
| [jecs](https://github.com/Ukendio/jecs) | Ukendio | A fast, portable Entity Component System for Luau | MIT |
| [Knit](https://github.com/Sleitnick/Knit) | Sleitnick | Lightweight game framework for Roblox | MIT |
| [lemur](https://github.com/LPGhatguy/lemur) | LPGhatguy | Partial implementation of Roblox API in Lua | MIT |
| [LuaEncode](https://github.com/chadhyatt/LuaEncode) | chadhyatt | Fast table serialization library for pure Luau/Lua 5.1+ | MIT |
| [matter](https://github.com/matter-ecs/matter) | matter-ecs | A modern ECS library for Roblox | MIT |
| [msgpack-luau](https://github.com/cipharius/msgpack-luau) | cipharius | A pure MessagePack binary serialization format implementation in Luau | MIT |
| [NevermoreEngine](https://github.com/Quenty/NevermoreEngine) | Quenty | ModuleScript loader with reusable and easy unified server-client modules for faster game… | MIT |
| [planck](https://github.com/YetAnotherClown/planck) | YetAnotherClown | An Agnostic Scheduler for ECS | MIT |
| [QueryAuth](https://github.com/PossiblePanda/QueryAuth) | PossiblePanda | QueryAuth is a type-safe permissions module for Roblox that allows for complicated… | MIT |
| [QuickZone](https://github.com/LDGerrits/QuickZone) | LDGerrits | A high-performance, physics-free spatial query library for Roblox. Maintain 60 FPS with… | MIT |
| [RbxCameraShaker](https://github.com/Sleitnick/RbxCameraShaker) | Sleitnick | Camera shake effects for Roblox games | MIT |
| [RbxUtil](https://github.com/Sleitnick/RbxUtil) | Sleitnick | RbxUtil: Sleitnick's collection of small, tested Roblox modules (Signal, Trove, Comm, Timer, Input and more). | MIT |
| [reflex](https://github.com/littensy/reflex) | littensy | ️ An all-in-one state container for Roblox | MIT |
| [replecs](https://github.com/PepeElToro41/replecs) | PepeElToro41 | Replecs is a feature rich, fast, flexible, powerful, and runtime/library agnostic replication library for ECS. | MIT |
| [roblox-lua-promise](https://github.com/evaera/roblox-lua-promise) | evaera | Promise implementation for Roblox | MIT |
| [rodux](https://github.com/Roblox/rodux) | Roblox | A state management library for Roblox Lua inspired by Redux | Apache-2.0 |
| [rogen](https://github.com/LDGerrits/rogen) | LDGerrits | A CLI tool that enables feature-based architecture for Roblox | MIT |
| [sift](https://github.com/cxmeel/sift) | cxmeel | Immutable data library for Luau. | MIT |
| [Squash](https://github.com/Data-Oriented-House/Squash) | Data-Oriented-House | Roblox SerDes Library | MIT |
| [t](https://github.com/osyrisrblx/t) | osyrisrblx | A Runtime Typechecker for Roblox | MIT |
| [typeforge](https://github.com/typeforge-luau/typeforge) | typeforge-luau | A Type Function utility library for Luau. | MIT |
| [ZonePlus](https://github.com/1ForeverHD/ZonePlus) | 1ForeverHD | Construct dynamic zones that utilise region checking, raycasting and the new… | MIT |

## Networking

Faster, safer remotes: typed packets, batching, buffer serialization and packet profiling.

> [!tip] Where to start
> Start with plain RemoteEvents + validation; reach for Zap or ByteNet when bandwidth shows up in the profiler.

| Project | Author | What it is | License |
|---|---|---|---|
| [BridgeNet2](https://github.com/ffrostfall/BridgeNet2) | ffrostfall | BridgeNet2 is a networking library for Roblox with a focus on performance. It cuts out header data from RemoteEvent calls by 7 bytes, which is beneficial… | MIT |
| [ByteNet](https://github.com/ffrostfall/ByteNet) | ffrostfall | An advanced, modern networking library for Luau/Roblox | MIT |
| [luau-requests](https://github.com/jsdotlua/luau-requests) | jsdotlua | Roblox Requests brings user-friendly HTTP to Roblox with no need for the manual labor of HttpService. | MIT |
| [PacketProfiler](https://github.com/Pyseph/PacketProfiler) | Pyseph | Remote packet analyzer tool for Roblox | MIT |
| [rbx-net](https://github.com/roblox-aurora/rbx-net) | roblox-aurora | Advanced multi-language networking framework for Roblox | MIT |
| [YetAnotherNet](https://github.com/YetAnotherClown/YetAnotherNet) | YetAnotherClown | [Deprecated] A Data-Driven Networking Library, inspired by Bevy_Renet & BridgeNet2, made… | MIT |
| [zap](https://github.com/red-blox/zap) | red-blox | Zap is a blazingly fast networking solution for Roblox. | MIT |

## UI Libraries

UI in code: React Lua, Fusion, Vide, Iris debug panels, storybooks, springs and UI particles.

> [!tip] Where to start
> Pick ONE of React Lua / Fusion / Vide and stick to it. Iris is for debug tools, not player UI.

| Project | Author | What it is | License |
|---|---|---|---|
| [colour-utils](https://github.com/cxmeel/colour-utils) | cxmeel | Colour manipulation library for Roblox | MIT |
| [flipbook](https://github.com/flipbook-labs/flipbook) | flipbook-labs | Storybook plugin for Roblox UI | MIT |
| [Flipper](https://github.com/Reselim/Flipper) | Reselim | A motion library for Roblox | MIT |
| [Fusion](https://github.com/dphfox/Fusion) | dphfox | Futuristic Luau for every universe. | MIT |
| [GlassmorphicUI](https://github.com/boatbeaker/GlassmorphicUI) | boatbeaker | Glassmorphic UI in Roblox | MPL-2.0 |
| [hoarcekat](https://github.com/Kampfkarren/hoarcekat) | Kampfkarren | Hoarcekat is a Storybook-like plugin that makes it easy to preview individual UI elements. | MPL-2.0 |
| [Iris](https://github.com/SirMallard/Iris) | SirMallard | Iris is an Immediate-Mode GUI Library for Roblox for creating debug and visualisation UI… | MIT |
| [Particle-UI-Module](https://github.com/themwsama/Particle-UI-Module) | themwsama | ParticleUI is a Roblox Lua module that generates customizable particle effects directly inside UI elements. It’s designed to bring dynamic visuals to menus… | MIT |
| [PluginEssentials](https://github.com/mvyasu/PluginEssentials) | mvyasu | A repository of Fusion v0.2 components meant to speed up the development of plugins. | MIT |
| [pretty-react-hooks](https://github.com/littensy/pretty-react-hooks) | littensy | A collection of useful hooks for roblox-ts and React | MIT |
| [Rbx-Gui-Library](https://github.com/EgoMoose/Rbx-Gui-Library) | EgoMoose | A library of common UI components for Roblox UI | MIT |
| [rbxts-react](https://github.com/littensy/rbxts-react) | littensy | ️ TypeScript definitions for React Lua. | MIT |
| [react-lua](https://github.com/jsdotlua/react-lua) | jsdotlua | React Lua is a comprehensive translation of upstream ReactJS from JavaScript into Lua, and is highly-turned for both performance and correctness. | MIT |
| [roact](https://github.com/Roblox/roact) | Roblox | A view management library for Roblox Lua similar to React | Apache-2.0 |
| [roact-rodux](https://github.com/Roblox/roact-rodux) | Roblox | A connector between Roact and Rodux, similar to react-redux | Apache-2.0 |
| [satchel](https://github.com/ryanlua/satchel) | ryanlua | A modern alternative to Roblox's default backpack | MPL-2.0 |
| [spr](https://github.com/fraktality/spr) | fraktality | Small and fast motion library | MIT |
| [StudioComponents](https://github.com/sircfenner/StudioComponents) | sircfenner | React implementations of Roblox Studio components. | MIT |
| [StudioWidgets](https://github.com/Roblox/StudioWidgets) | Roblox | Official Roblox library of Studio-styled widgets for building plugin UI (archived reference). | Apache-2.0 |
| [TopbarPlus](https://github.com/1ForeverHD/TopbarPlus) | 1ForeverHD | Construct dynamic and intuitive topbar icons. Enhance the appearance and behaviour of… | MPL-2.0 |
| [ui-labs](https://github.com/PepeElToro41/ui-labs) | PepeElToro41 | UI Labs is a Storybook-like plugin for roblox that allows you to visualize stories in real-time without needing to run your… | AGPL-3.0 |
| [UIParticle](https://github.com/Novaly-Studios/UIParticle) | Novaly-Studios | A particle emitter system for Roblox UIs. | MIT |
| [vide](https://github.com/centau/vide) | centau | A reactive Luau library for creating UI. | MIT |
| [ViewportStencil](https://github.com/sebasvcx/ViewportStencil) | sebasvcx | Render models inside surfaces with ViewportFrames: ground cracks, holes and portals… | MIT |
| [virtualized-list-lua](https://github.com/jsdotlua/virtualized-list-lua) | jsdotlua | Virtualized (recycling) scrolling lists for React Lua: thousands of rows at 60 FPS. | MIT |

## Testing

Unit tests for Luau: Jest Lua and TestEZ, plus a full roblox-ts game with tests.

> [!tip] Where to start
> Jest Lua is the modern choice; TestEZ appears in older codebases.

| Project | Author | What it is | License |
|---|---|---|---|
| [jest-lua](https://github.com/jsdotlua/jest-lua) | jsdotlua | Jest Lua: the Jest testing framework ported to Luau. | MIT |
| [sentinel-core](https://github.com/LastTalon/sentinel-core) | LastTalon | Sentinel: a wave horde survival game written in roblox-ts with Matter ECS. | MIT |
| [testez](https://github.com/Roblox/testez) | Roblox | BDD-style test and assertion library for Roblox Lua | Apache-2.0 |

## Gameplay Modules

Systems to study or use: vehicles, hitboxes, VFX tools, gravity, VR, admin panels and analytics.

> [!tip] Where to start
> Read the code before you ship it: these are great references, but every game needs its own rules.

| Project | Author | What it is | License |
|---|---|---|---|
| [A-Chassis](https://github.com/lisphm/A-Chassis) | lisphm | This is the official page for A-Chassis. Find documentation and release history here. | MPL-2.0 |
| [Adonis](https://github.com/Epix-Incorporated/Adonis) | Epix-Incorporated | Roblox Server Administration System | MIT |
| [Character-Realism](https://github.com/MaximumADHD/Character-Realism) | MaximumADHD | A flexible character enhancement system for Roblox. | MPL-2.0 |
| [chickynoid](https://github.com/easy-games/chickynoid) | easy-games | A server-authoritative networking character controller for Roblox. | MIT |
| [crunchyroll](https://github.com/ffrostfall/crunchyroll) | ffrostfall | A custom animation solver for Roblox | MIT |
| [Effect-Design-Suite](https://github.com/MiaGobble/Effect-Design-Suite) | MiaGobble | Effect Design Suite: tools for designing and previewing visual effects in Roblox. | GPL-3.0 |
| [Emergency-Vehicle-Creator](https://github.com/Redon-Tech/Emergency-Vehicle-Creator) | Redon-Tech | Emergency Vehicle Creator is a plugin that allows you to easily create emergency vehicles in Roblox Studio. | MIT |
| [GA-SDK-ROBLOX](https://github.com/GameAnalytics/GA-SDK-ROBLOX) | GameAnalytics | Repository for GameAnalytics Roblox SDK | MIT |
| [kohls-admin](https://github.com/kohls-admin/kohls-admin) | kohls-admin | Comprehensive experience management for Roblox Luau. | MIT |
| [Lightning-Beams](https://github.com/SamyBlue/Lightning-Beams) | SamyBlue | Optimised, Lightweight, and highly customisable Lightning Effects for use in Roblox.… | MIT |
| [Lumina](https://github.com/Mqxsyy/Lumina) | Mqxsyy | Lumina: a node-based VFX creation tool for Roblox, beyond beams and particle emitters. | MIT |
| [mineblox](https://github.com/real2nix/mineblox) | real2nix | A highly extensible voxel engine written in Luau for Roblox. | MIT |
| [Nature2D](https://github.com/jaipack17/Nature2D) | jaipack17 | A 2D physics engine for Roblox. Create versatile physics simulations and mechanics with… | MIT |
| [Nexus-VR-Character-Model](https://github.com/TheNexusAvenger/Nexus-VR-Character-Model) | TheNexusAvenger | Nexus VR Character Model: replaces the default VR character with full-body tracking. | MIT |
| [OpenChassis](https://github.com/OpenChassis/OpenChassis) | OpenChassis | OpenChassis: an open vehicle chassis system for Roblox (early stage). | MIT |
| [raycastHitboxRbxl](https://github.com/Swordphin/raycastHitboxRbxl) | Swordphin | Requires Roblox Studio and knowledge of its API - Free to use for everybody | MIT |
| [Rbx-Gravity-Controller](https://github.com/EgoMoose/Rbx-Gravity-Controller) | EgoMoose | A Roblox module for allowing characters to defy gravity | MIT |
| [Roblox-Entity-RA](https://github.com/totallyahuman445/Roblox-Entity-RA) | totallyahuman445 | Entity: a community vehicle chassis system for land vehicles. | AGPL-3.0 |
| [RocketSys](https://github.com/anthony0br/RocketSys) | anthony0br | RocketSys is a simple object-orientated API for launching rockets in Roblox featuring real world physics equations. Don't worry if you're not a coder though … | MIT |
| [Server-Authoritive-Vehicle](https://github.com/VanillaEdge/Server-Authoritive-Vehicle) | VanillaEdge | Server-authoritative vehicle example: the client owns nothing. | MIT |
| [vfx-editor](https://github.com/VirtualButFake/vfx-editor) | VirtualButFake | An all-in-one tool for creating visual effects on Roblox. | MIT |

## Open Source Games and Kits

Complete games and templates with full source: tycoons, tower defense, simulators, shooters, sandbox.

> [!tip] Where to start
> Open one game that matches your blueprint and trace a single feature end to end (button, remote, server, save).

| Project | Author | What it is | License |
|---|---|---|---|
| [bocchi-upgrade-tree](https://github.com/evilbocchi/bocchi-upgrade-tree) | evilbocchi | bocchi-upgrade-tree is an open-source, inactive Roblox game project released for educational purposes. The project demonstrates the structure and… | MIT |
| [charm-example](https://github.com/littensy/charm-example) | littensy | Use Charm to build a Roblox game | MIT |
| [Coding-Roblox-Games-Made-Easy](https://github.com/PacktPublishing/Coding-Roblox-Games-Made-Easy) | PacktPublishing | Coding Roblox Games Made Easy, published by Packt | MIT |
| [Coding-Roblox-Games-Made-Easy-2nd-Edition](https://github.com/PacktPublishing/Coding-Roblox-Games-Made-Easy-2nd-Edition) | PacktPublishing | Coding Roblox Games Made Easy - 2nd Edition, Published by Packt | MIT |
| [desert-bus-2077](https://github.com/rojo-rbx/desert-bus-2077) | rojo-rbx | It is the year 2077. Drive a hoverbus in real time from Los Angeles to Sacramento. | MIT |
| [factorial-defence-rbx](https://github.com/homomorphist/factorial-defence-rbx) | homomorphist | A tycoon game inspired by Miner's Haven. | MIT |
| [Imperium](https://github.com/Skekdog/Imperium) | Skekdog | Imperium: an open-sourced Roblox strategy game. | MPL-2.0 |
| [Industry-Tycoon](https://github.com/EnigmaDevelopmentGroup/Industry-Tycoon) | EnigmaDevelopmentGroup | An open-source tycoon game for Roblox, built on roblox-ts. | MIT |
| [maze-world](https://github.com/MayGo/maze-world) | MayGo | Roblox game where player can solve mazes | MIT |
| [Nexus-Battles](https://github.com/TheNexusAvenger/Nexus-Battles) | TheNexusAvenger | Nexus Battles: a remaster of the classic round-based Roblox Battle game. | MIT |
| [overengineered](https://github.com/anywaymachines/overengineered) | anywaymachines | Overengineered: a physics sandbox game about building mechanical and logic machines. | Apache-2.0 |
| [rbxts-react-example](https://github.com/littensy/rbxts-react-example) | littensy | ️ Example project for React in Roblox TypeScript | MIT |
| [rdc-project](https://github.com/LPGhatguy/rdc-project) | LPGhatguy | This project is an example of some experimental ways to take advantage of Roact and Rodux in a game besides just UI. | CC0-1.0 |
| [Roblox-Battle-Royale-Template](https://github.com/Ericthestein/Roblox-Battle-Royale-Template) | Ericthestein | A template for creating a game of the popular battle royale genre. Games made with this template can be easily published to Roblox.com and/or be used to… | MIT |
| [RobloxGames](https://github.com/dwmk/RobloxGames) | dwmk | A backup of several released Roblox games, open-sourced for learning. | MIT |
| [slime-defense](https://github.com/dig1t/slime-defense) | dig1t | Slime Defense: the full source of a released Roblox tower defense game. | Apache-2.0 |
| [slither](https://github.com/littensy/slither) | littensy | A casual game with a soothing Catppuccin color palette | MIT |
| [TS-Halloween-Simulator](https://github.com/MonzterDev/TS-Halloween-Simulator) | MonzterDev | The first game I've created using Roblox TypeScript! | CC0-1.0 |
| [UpsideEngine](https://github.com/notreux/UpsideEngine) | notreux | A 2d roblox game engine | Apache-2.0 |
| [vesteria](https://github.com/berezaa/vesteria) | berezaa | Vesteria is a fantasy MMORPG on Roblox- originally founded by berezaa, sk3let0n and… | Apache-2.0 |
| [Workshop](https://github.com/ReRand/Workshop) | ReRand | Workshop: ReRand's open game template project. | Apache-2.0 |
| [zombie-strike](https://github.com/Kampfkarren/zombie-strike) | Kampfkarren | Zombie Strike: the full source of a released co-op zombie shooter by Kampfkarren. | MPL-2.0 |

## AI and Studio Automation

AI meets Roblox: Studio MCP servers, agent skill packs, an AI eval set and the MCP spec.

> [!tip] Where to start
> Start with the official Roblox Studio MCP server, then read the MCP spec docs to understand what it can do.

| Project | Author | What it is | License |
|---|---|---|---|
| [blender-skills](https://github.com/EL4CTEO/blender-skills) | EL4CTEO | Professional Blender 5.2 workflows as Agent Skills for Claude Code, Codex, Gemini CLI… | MIT |
| [claude-cookbooks](https://github.com/anthropics/claude-cookbooks) | anthropics | The Claude Cookbooks provide code and guides designed to help developers build with Claude, offering copy-able code snippets that you can easily integrate… | MIT |
| [modelcontextprotocol](https://github.com/modelcontextprotocol/modelcontextprotocol) | modelcontextprotocol | The Model Context Protocol (MCP) specification, schema and documentation: how AI tools talk to apps like Roblox Studio. | Apache-2.0 |
| [open-game-eval](https://github.com/Roblox/open-game-eval) | Roblox | Roblox open benchmark for evaluating AI coding assistants on real Roblox game-development tasks. | MIT |
| [roblox-blender-plugin](https://github.com/Roblox/roblox-blender-plugin) | Roblox | A Blender plugin to upload selected assets in Blender to Roblox using Roblox's Open Cloud API. | MIT |
| [roblox-brain](https://github.com/TabooHarmony/roblox-brain) | TabooHarmony | The Roblox Studio knowledge your coding agent is missing. Skill library for Roblox… | MIT |
| [roblox-dev-skill](https://github.com/MSayib/roblox-dev-skill) | MSayib | An agent skill that turns AI coding assistants into Roblox development experts: Luau… | MIT |
| [roblox-skills](https://github.com/EL4CTEO/roblox-skills) | EL4CTEO | Open source list of roblox skills for AI agents | MIT |
| [roblox-skills](https://github.com/AshExplained/roblox-skills) | AshExplained | 34 Claude Code AI skills for Roblox game development: ideas, Luau architecture, gameplay… | MIT |
| [robloxstudio-mcp](https://github.com/boshyxd/robloxstudio-mcp) | boshyxd | Create agentic AI workflows in ROBLOX Studio | MIT |
| [robloxstudio-mcp](https://github.com/Chrrxs/robloxstudio-mcp) | Chrrxs | MCP server for Roblox Studio runtime debugging, playtest control, screenshots/input… | MIT |
| [Roqer](https://github.com/S4US/Roqer) | S4US | An open-source AI agent for Roblox Studio. Builds, scripts, and playtests in your place… | AGPL-3.0 |
| [studio-rust-mcp-server](https://github.com/Roblox/studio-rust-mcp-server) | Roblox | Standalone Roblox Studio MCP Server | MIT |

## Curated Resource Lists

Community-curated link lists for finding even more open-source Roblox work.

> [!tip] Where to start
> Use these to discover libraries; always check each project's own license before copying code.

| Project | Author | What it is | License |
|---|---|---|---|
| [awesome-react-lua](https://github.com/YetAnotherClown/awesome-react-lua) | YetAnotherClown | Awesome things for React-lua | MIT |
| [awesome-roblox](https://github.com/awesome-roblox/awesome-roblox) | awesome-roblox | A curated list of awesome things related to Roblox OSS. | CC0-1.0 |

## Roblox Official Open Source

Code published by Roblox itself: React Luau, Jest Roblox, utility libraries and Studio plugins.

> [!tip] Where to start
> Great for reading production-quality Luau written by Roblox engineers.

| Project | Author | What it is | License |
|---|---|---|---|
| [Core-Scripts](https://github.com/Roblox/Core-Scripts) | Roblox | All of ROBLOX's core client scripts. | Apache-2.0 |
| [cryo](https://github.com/Roblox/cryo) | Roblox | A collection of methods for working with immutable data in a functional way for Roblox Lua. | MIT |
| [dash](https://github.com/Roblox/dash) | Roblox | A collection of core utilities expanding the capabilities of Luau in Roblox. | MIT |
| [data-tools](https://github.com/Roblox/data-tools) | Roblox | Reference source for Roblox's distributed data tools (source available, not maintained). | MIT |
| [focus-navigation](https://github.com/Roblox/focus-navigation) | Roblox | Focus Navigation is a collection of libraries used to build UI that can be navigated using directional input, like a gamepad or keyboard, in a more… | MIT |
| [graphql-lua](https://github.com/Roblox/graphql-lua) | Roblox | The Roblox Lua reference implementation for GraphQL, a query language for APIs created by Facebook. | MIT |
| [jest-roblox](https://github.com/Roblox/jest-roblox) | Roblox | Jest Roblox is a Roblox port of Jest v27.4.7, the open source JavaScript testing framework. | MIT |
| [js-to-lua](https://github.com/Roblox/js-to-lua) | Roblox | Conversion tool for migrating JS/TS code into Luau. | MIT |
| [luau-polyfill](https://github.com/Roblox/luau-polyfill) | Roblox | A set of utilities to mimic common JS polyfills needed for translating projects from JS to… | MIT |
| [luau-regexp](https://github.com/Roblox/luau-regexp) | Roblox | A regular expression library for Luau. Adapted from a regex implementation by github user Blockzez (https://github.com/Blockzez). | MIT |
| [luau-tag-utils](https://github.com/Roblox/luau-tag-utils) | Roblox | A module that provides utility functions to query Instances from tags attached using… | MIT |
| [Old-Open-Source-Levels](https://github.com/Roblox/Old-Open-Source-Levels) | Roblox | Roblox's preserved collection of classic uncopylocked levels, free to study and remix. | MIT |
| [open-cloud-execution-binary-payloads-example](https://github.com/Roblox/open-cloud-execution-binary-payloads-example) | Roblox | Official Open Cloud Luau execution sample using binary input and output. | MIT |
| [otter](https://github.com/Roblox/otter) | Roblox | Declarative animation library for Roblox Lua built around (but not limited to) springs. | MIT |
| [rbx-test-files](https://github.com/Roblox/rbx-test-files) | Roblox | Roblox's corpus of small model and place files for testing file-format tools. | MIT |
| [rbxasset](https://github.com/Roblox/rbxasset) | Roblox | Deploy rbxm files from GitHub to the Creator Store. | MIT |
| [react-luau](https://github.com/Roblox/react-luau) | Roblox | Roblox's official React 17 translation into Luau. | MIT |
| [roact-navigation](https://github.com/Roblox/roact-navigation) | Roblox | Roact Navigation provides a declarative navigation system for App UI, built on top of Roact. Slack channel #roact-navigation. | MIT |
| [setup-foreman](https://github.com/Roblox/setup-foreman) | Roblox | GitHub Action to install Foreman, a toolchain manager primarily intended for Roblox projects. | MIT |
| [signal-lua](https://github.com/Roblox/signal-lua) | Roblox | A simple Signal implementation for Luau, approximating the functionality of RBXScriptSignal, but with an API adjusted for additional flexibility. | MIT |
| [Studio-Tools](https://github.com/Roblox/Studio-Tools) | Roblox | Built-in Roblox Studio plugins, open-sourced by Roblox (archived reference). | Apache-2.0 |

---
Credits, commits and license details: [[CREDITS]] · Back to [[Add-ons - Area Hub]]
