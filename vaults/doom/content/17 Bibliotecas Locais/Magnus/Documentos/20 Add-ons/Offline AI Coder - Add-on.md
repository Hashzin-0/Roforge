---
area: "20 Add-ons"
title: "Offline AI Coder - Add-on"
tags: [add-on, ai, local-llm, ollama, lm-studio]
cssclasses: [magnus-a20]
---
# Offline AI Coder

> [!magnus-addon] Optional add-on: separate download coming to the website
> The add-on bundles the model file and a ready-made setup. You do not need to wait for it: the steps below download the same free model straight from Ollama or LM Studio.

A free coding assistant that runs **on your own PC**: no account, no subscription, no internet once installed, and your unreleased game code never leaves your machine.

| | |
|---|---|
| Model | **Qwen2.5-Coder 7B Instruct**, 4-bit (about 4.7 GB) |
| Made by | Qwen team, Alibaba Cloud ([model page](https://huggingface.co/Qwen/Qwen2.5-Coder-7B-Instruct-GGUF)) |
| License | Apache-2.0: free to use, also commercially |
| Good at | Small Luau modules, refactors, explaining code, data tables, UI layout code, reviewing one function |
| Weak at | Exact Roblox API names, long multi-file features, design judgement. Check its code against [[Official Roblox Docs - Add-on|the official docs]] |

## Will it run on my PC
| Your PC | What to expect |
|---|---|
| NVIDIA GPU with 8 GB+ VRAM | Best. Whole model on the GPU, fast answers |
| Apple Silicon Mac with 16 GB+ | Very good, runs on unified memory |
| 6 GB GPU | Works. Use a 4K context or let a few layers run on the CPU |
| AMD GPU with 8 GB+ | Works in LM Studio (Vulkan or ROCm) and Ollama (ROCm on supported cards) |
| No usable GPU, 16 GB RAM | Works on the CPU, slowly. Fine for short questions |
| 8 GB RAM total, no GPU | Not recommended. Use a cloud assistant instead |

Keep about 10 GB of disk free, and close Studio play sessions while generating: they share GPU memory.

## Option A - Ollama
Light, runs in the background, and the most common choice for editor plugins. Install it from **ollama.com**, then:
```text
ollama pull qwen2.5-coder:7b
ollama run qwen2.5-coder:7b "Write a Luau function that formats 1234567 as 1.2M"
```
To bake in the Luau rules, create a file named `Modelfile` (no extension):
```text
FROM qwen2.5-coder:7b
PARAMETER num_ctx 8192
PARAMETER temperature 0.2
SYSTEM """You are a senior Roblox Luau engineer. Write --!strict Luau, use the task library, never deprecated APIs. The server is the authority. If you are not sure an API exists, say so."""
```
```text
ollama create qwen-luau -f Modelfile
ollama run qwen-luau
```
Ollama serves an API at `http://localhost:11434`.

## Option B - LM Studio
A free desktop app with a chat window. Easiest for most people.
1. Install it from **lmstudio.ai**.
2. Open the **Discover** (search) tab, search for **Qwen2.5-Coder-7B-Instruct**, and download a **Q4_K_M** GGUF build.
3. Load it with **GPU offload = max** (if you have the VRAM) and **context length = 8192**. Use temperature 0.2-0.3 for code.
4. For editor plugins: **Developer** tab, **Start server**. It serves an OpenAI-compatible API at `http://localhost:1234/v1`.

## Connect it to your editor
Works best with a **Rojo** project, so your scripts are real files (see [[Open-Source Library - Add-on#Toolchain - Rojo Wally and Linters|the toolchain shelf]]).
- **VS Code + Continue** (fully local): install the Continue extension, open its `config.yaml` and add a model with `provider: ollama` and `model: qwen-luau` (or `provider: lmstudio`). Highlight code, then **Ctrl+L** to ask and **Ctrl+I** to edit in place. Field names change between versions; check docs.continue.dev if you see a config error.
- **Any OpenAI-compatible tool:** base URL `http://localhost:11434/v1` (Ollama) or `http://localhost:1234/v1` (LM Studio); any text works as the API key.
- **Cursor** sends custom-model requests through its own servers, so it cannot reach `localhost`. For a fully local setup use VS Code + Continue.

## Prompts that work locally
A 7B model is smart but small. Give it **one small job, clear names and the exact APIs you want**, ask for a usage example, and check every API against the docs.

System prompt (paste once per chat):
```text
You are a senior Roblox Luau engineer. Write --!strict Luau. Use the task library (task.wait,
task.spawn, task.delay), never wait/spawn/delay or :connect. The server is the authority:
validate every RemoteEvent argument and never trust the client. Prefer ModuleScripts that
return a table. Keep answers short: code first, then at most 5 bullet points.
If you are not sure an API exists, say "check the docs" instead of guessing.
```
Good first prompts: *explain this code line by line and list 3 bugs* · *write one ModuleScript with this exact signature* · *rewrite this to modern Luau, same behaviour* · *review this RemoteEvent handler for exploits, most severe first*.

## Local or cloud?
- **Local:** quick questions, boilerplate, explaining code, offline work, private code.
- **Cloud (Claude and similar):** big features across many files, architecture, hard bugs.
- Read [[Flow - Local vs Cloud AI - Keeping Unreleased Game Code Private]] and [[Starter - Using AI Assistants Safely for Roblox Code]].

---
Back to [[Add-ons - Area Hub]]
