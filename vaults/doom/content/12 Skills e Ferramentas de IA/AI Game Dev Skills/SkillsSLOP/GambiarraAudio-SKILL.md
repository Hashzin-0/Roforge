---
name: "GambiarraAudio"
description: "Dedicated Roblox cartoon audio, dopamine SFX, dynamic music, and spatial sound design skill credited to GambiarraApi. Eliminates robotic flat beeps through anti-robotic humanization (pitch/volume jitter, round-robin pools, polyphony caps), C-Major pentatonic dopamine combo ladders, layered rarity/egg-hatch fanfares, tactile dual-stage UI press/hover/whoosh feedback, adaptive zone crossfading with automatic BGM ducking and modal muffling, an organic Python cartoon WAV synthesizer (marimba coins, bubble pops, woody clicks, velvety whooshes, major-9th chimes), verified public Roblox SoundId testing, and a full 5-bus SoundService mixing console."
metadata:
  author: "GambiarraApi"
  version: "1.0"
---

# GambiarraAudio — Organic Cartoon & Dopamine Audio System for Roblox (`GambiarraApi`)

> **Credits:** Created and maintained by **GambiarraApi**. Engineered to give Roblox games warm, juicy, tactile, non-robotic cartoon sound design with the same retention and craft discipline as `GambiarraSlopUI` and `Gambiarra3D`.

---

## MANDATORY LANGUAGE & AUDIO CRAFT LAWS

1. **USER LANGUAGE LAW (NON-NEGOTIABLE):**
   - Although this skill is authored in English for maximum technical precision, **ALWAYS reply to the user in the exact language the user writes in** (if the user writes in Portuguese, reply 100% in natural Brazilian Portuguese!).
   - All visible audio Settings sliders/labels (`Música`, `Efeitos Sonoros`, `Interface`, `Ambiente`, `Mutar Tudo`) MUST be authored in the user's language.
2. **ZERO ROBOTIC AUDIO (THE ANTI-MACHINE-GUN LAW):**
   - **NEVER** play the exact same sound at fixed `PlaybackSpeed = 1.0` and fixed `Volume` on repeated actions! Repeating an unvaried sound turns fun gameplay into irritating robotic noise in under 5 seconds.
   - **EVERY** repeated action (coins, clicks, hits, footsteps, harvests, UI hovers) MUST use **micro-pitch jitter (`±4%..8%`)**, **volume breathing (`±6%`)**, **round-robin variant pools** (never repeating the same variant twice in a row), and **smart polyphony/cooldown limiting** so rapid collection sounds lush and clean instead of distorting the player's speakers!
3. **ZERO SILENT / BROKEN SOUND IDS (MANDATORY PRELOAD AUDIT):**
   - Since Roblox's audio privacy update, guessing random legacy SoundIds from memory produces dead silence (`Failed to load sound`).
   - **ALWAYS** acquire sounds via the **4-Tier Sound Acquisition Pipeline (Section 2)** AND run the **Studio Audio Verification Audit (Section 6)** confirming `sound.IsLoaded == true and sound.TimeLength > 0` before finishing!
4. **AUDIO MUST RELEASE DOPAMINE (MUSICAL & LAYERED, NEVER FLAT):**
   - Coins, XP orbs, streaks, and combo hits MUST climb the **C Major Pentatonic Scale** (`C -> D -> E -> G -> A -> C2 -> D2 -> E2`) — mathematically harmonious, instantly addictive!
   - Big rewards (Day 7, Rare/Legendary drops, Rebirth, Level Up, Egg Hatches) MUST combine **anticipation -> brief silence gap (`0.14s`) -> warm bass thump -> ascending shimmering chord -> automatic BGM ducking & smooth bloom back**!
5. **NEVER SKIP MIXING BUSES:**
   - Every game MUST install the **5-Bus `SoundService` Mixing Console (`Master`, `BGM`, `SFX`, `UI`, `Ambience`)** with a subtle `CompressorSoundEffect` on `Master` (zero clipping!), dynamic `EqualizerSoundEffect` on `BGM` (silky modal muffling & fanfare ducking!), and clean Settings slider hooks.

---

## SECTION 0 — THE 10 LAWS OF ADDICTIVE, NON-ROBOTIC CARTOON AUDIO

1. **Warmth Over Harshness:** Cartoon audio feels expensive when built from **woody taps, marimba/kalimba plucks, water/bubble pops, glassy bells, silky filtered air whooshes, and warm sub-thumps** — NEVER raw harsh square-wave buzzers or piercing high-frequency sirens!
2. **Dual-Stage Tactile UI Buttons:** Play a soft muffled lower-pitched **"thock"** on `MouseButton1Down` (`PlaybackSpeed = 0.86`) and a crisp brighter **"pop"** on `MouseButton1Up` (`PlaybackSpeed = 1.14`). Buttons immediately feel like chunky real plastic toy bricks!
3. **Pentatonic Addiction Loops:** Rapid coin/pearl/XP collection MUST escalate along the **Major Pentatonic Scale** (`{ 1.000, 1.122, 1.260, 1.498, 1.682, 2.000, 2.245, 2.520 }`). At every 8th streak hit, trigger a sparkling octave bonus chime so the player's brain craves keeping the chain alive!
4. **The 140ms Contrast Silence Rule:** Right before revealing a Legendary drop, hatching an egg, or triggering a Rebirth explosion, drop the buildup and leave **`0.12–0.18 seconds` of near-silence** right before the impact chord hits. That tiny breath multiplies the perceived punch by 3x!
5. **3-Layer Hero Sound Architecture:** Never rely on 1 lonely sound for big moments. Layer:
   - **Transient (0ms):** Crisp snap/pop/crack for instant physical response.
   - **Body (15–40ms):** Warm melodic marimba/bell/bass tone carrying emotional value.
   - **Tail (70–220ms):** Sparkling chime arpeggio or airy shimmer fading smoothly out!
6. **Playful Negative Feedback (Zero Angry Buzzers!):** When a player can't afford an item or taps a locked area, play a cute comical **descending 2-note rubbery wood "boop-bonk"** (`1.00 -> 0.78`), NEVER a harsh jarring error alarm!
7. **BGM Modal Muffling & Fanfare Ducking:** When the player opens a Shop/Daily/Quests modal, gently sweep the `BGM` `EqualizerSoundEffect` (`HighGain = -18`, `MidGain = -5`) and nudge volume `-25%` so UI sounds sparkle cleanly in the foreground. During Legendary Fanfares, duck `BGM` to `25%` for `1.8s` then bloom smoothly back!
8. **Zero-Fatigue Hover Etiquette:** UI hover ticks must sit quiet (`Volume = 0.14–0.20`), short (`<= 0.08s`), bright-soft, and rate-limited (`>= 0.045s` cooldown) so sweeping the mouse fast across a 12-item inventory grid sounds like silky wooden dominoes rather than static buzzing!
9. **3D Spatial Grounding Without Clutter:** Attach ambient world emitters (`OceanWaves`, `VolcanoLava`, `CabinFire`, `CrystalHum`, `WindmillCreak`) to world `Attachment`s using `RollOffMode = Enum.RollOffMode.InverseTapered`, `RollOffMinDistance = 10`, `RollOffMaxDistance = 65` so the island feels alive as you walk around without overlapping into mud!
10. **Client-Side Audio Authority:** Play ALL UI sounds, combo ladders, footsteps, and local reward chimes directly on the **Client (`LocalScript`)** for **0ms latency**! Server scripts ONLY fire lightweight `UnreliableRemoteEvent` cues (e.g., `AudioCue:FireClient(player, "Reward", "Legendary")` or `FireAllClients("WorldSFX", "Explosion", pos)`) — never play per-player UI sounds from `ServerScriptService`!

---

## SECTION 1 — 5-BUS `SoundService` MIXING CONSOLE ARCHITECTURE

Every Roblox experience using `GambiarraAudio` initializes this exact bus topology inside `SoundService`:

```
SoundService
├── Master (SoundGroup, Volume = 1.0)
│   └── MasterLimiter (CompressorSoundEffect: Threshold=-6, Ratio=6, Attack=0.01, Release=0.12)
├── BGM (SoundGroup, Volume = 0.42)
│   └── ModalMuffleEQ (EqualizerSoundEffect: HighGain=0, MidGain=0, LowGain=0)
├── SFX (SoundGroup, Volume = 0.85)
│   └── WarmGlue (CompressorSoundEffect: Threshold=-10, Ratio=3, Attack=0.02, Release=0.15)
├── UI (SoundGroup, Volume = 0.80)
│   └── CrispAirEQ (EqualizerSoundEffect: HighGain=2, MidGain=0, LowGain=-4)
└── Ambience (SoundGroup, Volume = 0.48)
    └── SoftSpace (ReverbSoundEffect: WetLevel=-16, DryLevel=0, DecayTime=1.4)
```

### Target Loudness Balance (Prevents Ear Fatigue!)
| Bus | Default Volume | Role | Rule |
|---|---|---|---|
| **BGM** | `0.35 – 0.45` | Zone music loops | Always sits *underneath* gameplay & UI so coins and clicks pop! |
| **Ambience** | `0.30 – 0.48` | Ocean, fire, wind, crystals | Warm background glue; never competes with speech or melody. |
| **SFX** | `0.75 – 0.90` | Coins, hits, jumps, hatches, fans | Hero punch; protected by `WarmGlue` compressor + polyphony limiter. |
| **UI** | `0.70 – 0.85` | Hover ticks, pops, whooshes, toasts | Crisp, immediate, zero low-end mud (`LowGain = -4`). |

---

## SECTION 2 — 4-TIER CARTOON SOUND ACQUISITION PIPELINE (ZERO DEAD IDS!)

Never guess unverified `rbxassetid://` numbers from thin air! Follow this exact priority ladder to guarantee 100% live, crisp, non-robotic cartoon audio:

### Tier 1 — Search Roblox Official Public Creator Audio Library First
Whenever Studio MCP `search_asset` (Audio) is available:
- Query clean cartoon/organic terms (`"cartoon pop"`, `"marimba coin"`, `"bubble click"`, `"sparkle chime"`, `"whoosh ui"`, `"magic fanfare"`, `"wooden tap"`, `"boing cartoon"`, `"tropical marimba loop"`).
- Prefer assets uploaded by **Roblox** (official APM / Roblox SFX accounts — guaranteed public across all places!).
- Record every verified ID in `ReplicatedStorage.GameAudioConfig` and verify via the **Section 6 Preload Audit**.

### Tier 2 — Generate Organic Cartoon `.wav` Files Locally (AI Audio Gen OR Pure-Python Organic Foley Synthesizer!)
Whenever you need bespoke, guaranteed non-robotic cartoon sounds (and can upload via Roblox Open Cloud `assetType = "Audio"` or `Asset Manager -> Import Audio`):
1. If an AI SFX generator is available, generate short crisp cartoon foley (`< 2.5s`, clean silence tail, normalized to `-1dB`).
2. **Zero-Dependency Pure-Python Organic Cartoon Synthesizer (`gambiarra_sfx_synth.py`):**
   Unlike ugly robotic 8-bit square beeps, this script builds **real acoustic-inspired organic cartoon sounds** using **exponentially-damped FM marimba/kalimba resonance, liquid pitch-swept bubble pops, band-pass silky air whooshes, soft woody clicks, rubbery cartoon boings, and warm shimmer Major-9th chords** with soft analog saturation (`math.tanh`)! Run it directly via Python (`py gambiarra_sfx_synth.py C:/RobloxExports/<GameName>/Audio`):

```python
# gambiarra_sfx_synth.py — Zero-dependency Organic Cartoon & Dopamine SFX Generator (GambiarraApi)
# Generates warm, woody, bubbly, musical cartoon .wav files (ZERO harsh robotic square beeps!)
import math, os, random, struct, sys, wave

SR = 44100

def save_wav(path, samples):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    peak = max((abs(s) for s in samples), default=1.0)
    scale = (0.88 / peak) if peak > 1e-6 else 1.0
    with wave.open(path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        frames = bytearray()
        for s in samples:
            # Soft warm analog saturation instead of harsh digital clipping
            v = math.tanh(s * scale * 1.12) / math.tanh(1.12)
            frames += struct.pack("<h", int(max(-1.0, min(1.0, v)) * 32767))
        wf.writeframes(bytes(frames))

def env_ad(t, a, d):
    if t < a:
        return t / max(a, 1e-5)
    return math.exp(-(t - a) / max(d, 1e-5))

def gen_bubble_pop(freq_start=340.0, freq_end=920.0, dur=0.11):
    """Liquid juicy cartoon bubble pop (ideal for UI button release & item pickups!)."""
    n = int(SR * dur)
    out, phase = [], 0.0
    for i in range(n):
        t = i / SR
        u = t / dur
        f = freq_start + (freq_end - freq_start) * (u ** 0.55)
        phase += 2.0 * math.pi * f / SR
        # Warm sine body + subtle 2nd harmonic + quick wooden tap attack
        click = math.sin(2.0 * math.pi * 1600.0 * t) * math.exp(-t / 0.004) * 0.22
        body = (math.sin(phase) + 0.18 * math.sin(2.0 * phase)) * env_ad(t, 0.003, 0.028)
        out.append(body + click)
    return out

def gen_wood_thock(freq=240.0, dur=0.075):
    """Chunky plastic/wood LEGO-brick press down sound (pairs with bubble_pop on MouseUp!)."""
    n = int(SR * dur)
    out, phase = [], 0.0
    rng = random.Random(7)
    for i in range(n):
        t = i / SR
        f = freq * (1.0 + 0.45 * math.exp(-t / 0.008))
        phase += 2.0 * math.pi * f / SR
        knock = (rng.uniform(-1, 1) * math.exp(-t / 0.003)) * 0.25
        body = math.sin(phase) * env_ad(t, 0.002, 0.018)
        out.append(body + knock)
    return out

def gen_marimba_coin(base_hz=880.0, dur=0.34):
    """Addictive warm FM marimba + bell-sparkle coin chime (zero harsh beep!)."""
    n = int(SR * dur)
    out = []
    for i in range(n):
        t = i / SR
        # Marimba mallet fundamental + decaying 4th harmonic overtone + glassy shimmer
        mod = math.sin(2.0 * math.pi * (base_hz * 4.0) * t) * math.exp(-t / 0.018) * 1.4
        fund = math.sin(2.0 * math.pi * base_hz * t + mod) * env_ad(t, 0.002, 0.095)
        octave = math.sin(2.0 * math.pi * (base_hz * 2.0) * t) * env_ad(t, 0.004, 0.14) * 0.35
        fifth = math.sin(2.0 * math.pi * (base_hz * 1.498) * t) * env_ad(t, 0.012, 0.12) * 0.18
        out.append(fund + octave + fifth)
    return out

def gen_silky_whoosh(up=True, dur=0.22):
    """Soft filtered air swoosh for modal open/close & card reveals."""
    n = int(SR * dur)
    rng = random.Random(19 if up else 29)
    out = []
    lp1, lp2 = 0.0, 0.0
    for i in range(n):
        t = i / SR
        u = t / dur
        sweep = (0.04 + 0.26 * u) if up else (0.30 - 0.25 * u)
        noise = rng.uniform(-1.0, 1.0)
        lp1 += sweep * (noise - lp1)
        lp2 += (sweep * 0.85) * (lp1 - lp2)
        air = (lp1 - lp2 * 0.65)
        win = math.sin(math.pi * u) ** 1.4
        tonal = math.sin(2.0 * math.pi * ((320 + 480 * u) if up else (720 - 420 * u)) * t) * 0.12
        out.append((air * 1.8 + tonal) * win)
    return out

def gen_cartoon_boing(dur=0.45):
    """Playful bouncy spring boing for jumps, trampolines & silly pets."""
    n = int(SR * dur)
    out, phase = [], 0.0
    for i in range(n):
        t = i / SR
        wobble = 1.0 + 0.18 * math.sin(2.0 * math.pi * 16.0 * t) * math.exp(-t / 0.22)
        f = (180.0 + 360.0 * (1.0 - math.exp(-t / 0.09))) * wobble
        phase += 2.0 * math.pi * f / SR
        s = (math.sin(phase) + 0.30 * math.sin(2.0 * phase) + 0.12 * math.sin(3.0 * phase))
        out.append(s * env_ad(t, 0.004, 0.16))
    return out

def gen_soft_error_bonk(dur=0.28):
    """Cute comical 2-tone downward wooden bonk (NEVER an angry buzzer!)."""
    n = int(SR * dur)
    out = []
    for i in range(n):
        t = i / SR
        s1 = math.sin(2.0 * math.pi * 295.0 * t) * env_ad(t, 0.003, 0.045) if t < 0.14 else 0.0
        s2 = math.sin(2.0 * math.pi * 210.0 * (t - 0.11)) * env_ad(t - 0.11, 0.003, 0.065) if t >= 0.11 else 0.0
        out.append(s1 + s2 * 1.05)
    return out

def gen_celebration_chord(dur=1.45):
    """Lush Major-9th sparkling reward arpeggio + warm sub-thump (Day 7 / Legendary / Rebirth!)."""
    n = int(SR * dur)
    notes = [
        (0.00, 130.81, 0.45, 0.30), # Warm C3 bass thump
        (0.02, 523.25, 0.42, 0.45), # C5
        (0.08, 659.25, 0.38, 0.48), # E5
        (0.14, 783.99, 0.36, 0.52), # G5
        (0.20, 987.77, 0.30, 0.58), # B5 (lush major 7th!)
        (0.26, 1174.66, 0.32, 0.65),# D6 (magic major 9th sparkle!)
        (0.32, 1567.98, 0.24, 0.72),# G6 top shimmer!
    ]
    out = [0.0] * n
    for start_t, hz, amp, decay in notes:
        i0 = int(start_t * SR)
        for i in range(i0, n):
            t = (i - i0) / SR
            mod = math.sin(2.0 * math.pi * hz * 3.0 * t) * math.exp(-t / 0.025) * 0.8
            v = (math.sin(2.0 * math.pi * hz * t + mod) + 0.25 * math.sin(2.0 * math.pi * hz * 2.0 * t))
            out[i] += v * amp * env_ad(t, 0.004, decay)
    return out

def build_pack(out_dir):
    pack = {
        "ui_hover_tick.wav":    gen_bubble_pop(580, 1180, 0.055),
        "ui_press_down.wav":    gen_wood_thock(235, 0.068),
        "ui_press_pop.wav":     gen_bubble_pop(360, 980, 0.10),
        "ui_modal_open.wav":    gen_silky_whoosh(True, 0.22),
        "ui_modal_close.wav":   gen_silky_whoosh(False, 0.19),
        "ui_soft_bonk.wav":     gen_soft_error_bonk(0.28),
        "sfx_coin_marimba.wav": gen_marimba_coin(880, 0.34),
        "sfx_coin_sparkle.wav": gen_marimba_coin(1318.5, 0.42),
        "sfx_boing.wav":        gen_cartoon_boing(0.45),
        "sfx_celebration.wav":  gen_celebration_chord(1.45),
        "sfx_roll_tick.wav":    gen_wood_thock(520, 0.045),
        "sfx_chatter_pop.wav":  gen_bubble_pop(460, 740, 0.06),
    }
    for fname, samples in pack.items():
        save_wav(os.path.join(out_dir, fname), samples)
    print(f"[GAMBIARRA_AUDIO] Generated {len(pack)} organic cartoon WAVs in {out_dir}")

if __name__ == "__main__":
    build_pack(sys.argv[1] if len(sys.argv) > 1 else "C:/RobloxExports/GambiarraAudioPack")
```

### Tier 3 — Curated Public Roblox Sound Seeds (ALWAYS Verify with Section 6 Audit!)
When you need immediate playable seeds inside Roblox Studio before uploading custom WAVs, start with these classic public Roblox UI/Cartoon sound IDs AND ALWAYS run the **Section 6 Studio Preload Audit** (`TimeLength > 0`) to confirm every single ID loads live in your place:

| Role | Seed SoundId | Organic Tuning (Pitch / Vol / EQ) |
|---|---|---|
| **UI Hover Tick** | `rbxassetid://6895079853` | `Vol = 0.18`, `Pitch = 1.05..1.16`, `Cooldown = 0.045s` |
| **UI Click Pop** | `rbxassetid://6042053626` | Down: `Pitch = 0.85, Vol = 0.32` / Up: `Pitch = 1.08, Vol = 0.48` |
| **Modal Open / Close** | `rbxassetid://9119713951` | Open: `Pitch = 1.12` / Close: `Pitch = 0.82` |
| **Coin / Pearl Chime** | `rbxassetid://131961136` | Drive via `Audio.playCombo("Coin")` pentatonic ladder! |
| **Celebration / Level Up** | `rbxassetid://1843529634` | Layer with `Audio.playReward("Legendary")` + BGM duck! |
| **Bubble / Pop Pickup** | `rbxassetid://9114488653` | Great for pets, bubbles, harvests & tiny pops |
| **Soft Error / Locked** | `rbxassetid://9066167010` | `Pitch = 0.88`, `Vol = 0.38` (never loud!) |

### Tier 4 — DSP Layering & Pitch-Variant Remixing (Multiply 1 Clean Seed into 10+ Distinct Sounds!)
If a Studio place only has a handful of verified working sounds, use **`PitchShiftSoundEffect`**, **`EqualizerSoundEffect`**, **`ChorusSoundEffect`**, and **staggered chord notes** (`0ms, 55ms, 110ms`) to create completely distinct musical identities (e.g., turning 1 verified marimba coin sample into: single pickup, 8-step pentatonic combo, Rare 2-note fifth, Epic 3-note triad, Legendary 5-note Major-9th fanfare, and soft UI toast chime!).

---

## SECTION 3 — COMPLETE `GambiarraAudio` PRODUCTION LUAU ENGINE (`ReplicatedStorage.GambiarraAudio`)

Install this complete, drop-in `--!strict` `ModuleScript` at `ReplicatedStorage.GambiarraAudio`. Require and initialize it once on the client (`StarterPlayerScripts.AudioBootstrap`).

```luau
--!strict
-- ReplicatedStorage/GambiarraAudio (ModuleScript)
-- Credited to GambiarraApi | Non-Robotic Cartoon & Dopamine Audio Engine

local ContentProvider = game:GetService("ContentProvider")
local Players = game:GetService("Players")
local SoundService = game:GetService("SoundService")
local TweenService = game:GetService("TweenService")

local Audio = {}

-- C Major Pentatonic pitch ratios (mathematically harmonious — impossible to sound harsh!)
local PENTATONIC = { 1.000, 1.122, 1.260, 1.498, 1.682, 2.000, 2.245, 2.520 }

export type SoundDef = {
	ids: { string },
	bus: "BGM" | "SFX" | "UI" | "Ambience",
	volume: number?,
	pitch: number?,
	pitchJitter: number?, -- e.g. 0.06 -> +/- 6% natural human variation!
	volJitter: number?,   -- e.g. 0.06 -> +/- 6% breath!
	cooldown: number?,    -- minimum seconds between triggers (anti-machine-gun!)
	maxVoices: number?,   -- polyphony cap (prevents speaker clipping!)
	rollOffMin: number?,
	rollOffMax: number?,
}

-- Default cartoon sound bank (override/extend via Audio.init(GameAudioConfig))
local BANK: { [string]: SoundDef } = {
	UIHover      = { ids = { "rbxassetid://6895079853" }, bus = "UI",  volume = 0.16, pitch = 1.10, pitchJitter = 0.07, cooldown = 0.045, maxVoices = 3 },
	UIPressDown  = { ids = { "rbxassetid://6042053626" }, bus = "UI",  volume = 0.30, pitch = 0.84, pitchJitter = 0.04, cooldown = 0.03,  maxVoices = 4 },
	UIPressUp    = { ids = { "rbxassetid://6042053626" }, bus = "UI",  volume = 0.46, pitch = 1.10, pitchJitter = 0.05, cooldown = 0.03,  maxVoices = 4 },
	ModalOpen    = { ids = { "rbxassetid://9119713951" }, bus = "UI",  volume = 0.40, pitch = 1.14, pitchJitter = 0.03, cooldown = 0.08,  maxVoices = 2 },
	ModalClose   = { ids = { "rbxassetid://9119713951" }, bus = "UI",  volume = 0.34, pitch = 0.82, pitchJitter = 0.03, cooldown = 0.08,  maxVoices = 2 },
	SoftError    = { ids = { "rbxassetid://9066167010" }, bus = "UI",  volume = 0.38, pitch = 0.88, pitchJitter = 0.04, cooldown = 0.18,  maxVoices = 2 },
	Coin         = { ids = { "rbxassetid://131961136"  }, bus = "SFX", volume = 0.42, pitch = 1.00, pitchJitter = 0.03, cooldown = 0.035, maxVoices = 8 },
	Pop          = { ids = { "rbxassetid://9114488653" }, bus = "SFX", volume = 0.48, pitch = 1.02, pitchJitter = 0.08, cooldown = 0.04,  maxVoices = 6 },
	RollTick     = { ids = { "rbxassetid://6895079853" }, bus = "SFX", volume = 0.36, pitch = 0.96, pitchJitter = 0.02, cooldown = 0.025, maxVoices = 4 },
	Fanfare      = { ids = { "rbxassetid://1843529634" }, bus = "SFX", volume = 0.56, pitch = 1.00, pitchJitter = 0.01, cooldown = 0.25,  maxVoices = 2 },
	Chatter      = { ids = { "rbxassetid://6895079853" }, bus = "UI",  volume = 0.20, pitch = 1.25, pitchJitter = 0.14, cooldown = 0.045, maxVoices = 3 },
}

-- Runtime state
local buses: { [string]: SoundGroup } = {}
local busUserVol: { [string]: number } = { Master = 1.0, BGM = 0.42, SFX = 0.85, UI = 0.80, Ambience = 0.48 }
local isMuted = false
local bgmEQ: EqualizerSoundEffect? = nil
local currentMusic: Sound? = nil
local duckToken = 0
local modalMuffleCount = 0

local lastPlayedAt: { [string]: number } = {}
local lastVariantIdx: { [string]: number } = {}
local activeVoices: { [string]: { Sound } } = {}
local comboState: { [string]: { step: number, lastTime: number } } = {}

-- ============================================================================
-- 1. 5-BUS MIXING CONSOLE INITIALIZATION
-- ============================================================================
local function ensureGroup(name: string, defaultVol: number): SoundGroup
	local existing = SoundService:FindFirstChild(name)
	if existing and existing:IsA("SoundGroup") then
		return existing
	end
	local sg = Instance.new("SoundGroup")
	sg.Name = name
	sg.Volume = defaultVol
	sg.Parent = SoundService
	return sg
end

local function applyBusVolume(busName: string)
	local sg = buses[busName]
	if not sg then return end
	if isMuted then
		sg.Volume = 0
	else
		local masterScale = if busName == "Master" then 1 else busUserVol.Master
		sg.Volume = (busUserVol[busName] or 1) * masterScale
	end
end

function Audio.init(customBank: { [string]: SoundDef }?)
	if customBank then
		for k, v in pairs(customBank) do
			BANK[k] = v
		end
	end

	-- Create 5-Bus SoundGroup Console
	buses.Master   = ensureGroup("Master",   busUserVol.Master)
	buses.BGM      = ensureGroup("BGM",      busUserVol.BGM)
	buses.SFX      = ensureGroup("SFX",      busUserVol.SFX)
	buses.UI       = ensureGroup("UI",       busUserVol.UI)
	buses.Ambience = ensureGroup("Ambience", busUserVol.Ambience)

	-- Subtle glue compressor on SFX so rapid coin/battle bursts NEVER clip!
	if not buses.SFX:FindFirstChild("WarmGlue") then
		local comp = Instance.new("CompressorSoundEffect")
		comp.Name = "WarmGlue"
		comp.Threshold = -10
		comp.Ratio = 3.2
		comp.Attack = 0.015
		comp.Release = 0.14
		comp.Parent = buses.SFX
	end

	-- Dynamic Equalizer on BGM for silky modal muffling & fanfare clarity!
	local eq = buses.BGM:FindFirstChild("ModalMuffleEQ") :: EqualizerSoundEffect?
	if not eq then
		eq = Instance.new("EqualizerSoundEffect")
		eq.Name = "ModalMuffleEQ"
		eq.HighGain = 0
		eq.MidGain = 0
		eq.LowGain = 0
		eq.Parent = buses.BGM
	end
	bgmEQ = eq

	-- Crisp high-clarity EQ on UI bus (removes muddy low-end!)
	if not buses.UI:FindFirstChild("CrispAirEQ") then
		local ueq = Instance.new("EqualizerSoundEffect")
		ueq.Name = "CrispAirEQ"
		ueq.HighGain = 2
		ueq.MidGain = 0
		ueq.LowGain = -4
		ueq.Parent = buses.UI
	end

	-- Soft spatial warmth on Ambience bus
	if not buses.Ambience:FindFirstChild("SoftSpace") then
		local rev = Instance.new("ReverbSoundEffect")
		rev.Name = "SoftSpace"
		rev.WetLevel = -16
		rev.DryLevel = 0
		rev.DecayTime = 1.4
		rev.Parent = buses.Ambience
	end

	-- Preload all configured SoundIds asynchronously in background so 1st click has 0ms lag!
	task.spawn(function()
		local toPreload = {}
		for _, def in pairs(BANK) do
			for _, id in ipairs(def.ids) do
				local s = Instance.new("Sound")
				s.SoundId = id
				table.insert(toPreload, s)
			end
		end
		pcall(function() ContentProvider:PreloadAsync(toPreload) end)
		for _, s in ipairs(toPreload) do s:Destroy() end
	end)
end

-- Settings Slider Controls (wire directly to GambiarraSlopUI Settings!)
function Audio.setBusVolume(busName: "Master" | "BGM" | "SFX" | "UI" | "Ambience", value01: number)
	busUserVol[busName] = math.clamp(value01, 0, 1)
	if busName == "Master" then
		for k in pairs(buses) do applyBusVolume(k) end
	else
		applyBusVolume(busName)
	end
end

function Audio.setMuted(muted: boolean)
	isMuted = muted
	for k in pairs(buses) do applyBusVolume(k) end
end

-- ============================================================================
-- 2. ANTI-ROBOTIC HUMANIZED PLAYBACK ENGINE (JITTER + ROUND-ROBIN + POLYPHONY)
-- ============================================================================
local function pickVariantId(key: string, ids: { string }): string
	if #ids <= 1 then return ids[1] or "" end
	local last = lastVariantIdx[key] or 0
	local idx = math.random(1, #ids)
	if idx == last then
		idx = (idx % #ids) + 1 -- NEVER repeat exact same variant twice in a row!
	end
	lastVariantIdx[key] = idx
	return ids[idx]
end

local function spawnVoice(key: string, def: SoundDef, parentInst: Instance, pitchOverride: number?, volMult: number?): Sound?
	local now = os.clock()
	local cd = def.cooldown or 0.03
	if lastPlayedAt[key] and (now - lastPlayedAt[key]) < cd then
		return nil
	end
	lastPlayedAt[key] = now

	-- Enforce clean polyphony cap (steal oldest voice cleanly if full -> zero clipping!)
	local pool = activeVoices[key]
	if not pool then
		pool = {}
		activeVoices[key] = pool
	end
	-- Prune dead voices
	for i = #pool, 1, -1 do
		if not pool[i].Parent or not pool[i].IsPlaying then
			table.remove(pool, i)
		end
	end
	local cap = def.maxVoices or 6
	while #pool >= cap do
		local oldest = table.remove(pool, 1)
		if oldest and oldest.Parent then
			oldest:Stop()
			oldest:Destroy()
		end
	end

	local id = pickVariantId(key, def.ids)
	if id == "" then return nil end

	local pJit = def.pitchJitter or 0.05
	local vJit = def.volJitter or 0.06
	local basePitch = pitchOverride or def.pitch or 1.0
	local baseVol = (def.volume or 0.5) * (volMult or 1.0)

	local s = Instance.new("Sound")
	s.Name = "GVoice_" .. key
	s.SoundId = id
	s.SoundGroup = buses[def.bus] or buses.SFX
	s.PlaybackSpeed = math.clamp(basePitch * (1 + (math.random() * 2 - 1) * pJit), 0.35, 3.0)
	s.Volume = math.max(0.01, baseVol * (1 + (math.random() * 2 - 1) * vJit))
	s.Parent = parentInst
	s:Play()

	table.insert(pool, s)
	s.Ended:Once(function()
		if s.Parent then s:Destroy() end
	end)
	task.delay(6, function()
		if s.Parent then s:Destroy() end
	end)
	return s
end

-- Play a crisp humanized 2D sound (UI / Local SFX)
function Audio.play(key: string, opts: { pitch: number?, volumeMult: number? }?): Sound?
	local def = BANK[key]
	if not def then return nil end
	local o = opts or {}
	return spawnVoice(key, def, SoundService, o.pitch, o.volumeMult)
end

-- ============================================================================
-- 3. PENTATONIC DOPAMINE COMBO LADDER (COINS / PEARLS / XP / HITS / HARVESTS)
-- ============================================================================
-- Every successive call climbs the C Major Pentatonic scale; every 8th hit rings a bonus octave chime!
function Audio.playCombo(key: string, comboGroup: string?, resetAfterSec: number?): number
	local def = BANK[key]
	if not def then return 1 end
	local grp = comboGroup or key
	local now = os.clock()
	local st = comboState[grp]
	if not st or (now - st.lastTime) > (resetAfterSec or 1.6) then
		st = { step = 1, lastTime = now }
		comboState[grp] = st
	else
		st.step += 1
		st.lastTime = now
	end

	local idx = ((st.step - 1) % #PENTATONIC) + 1
	local pitch = (def.pitch or 1.0) * PENTATONIC[idx]
	spawnVoice(key, def, SoundService, pitch, 1.0)

	-- Dopamine milestone reward every 8th streak hit: shimmering high octave harmony!
	if st.step % 8 == 0 then
		task.delay(0.055, function()
			spawnVoice(key .. "_Sparkle", {
				ids = def.ids, bus = def.bus, volume = (def.volume or 0.45) * 0.72,
				pitch = pitch * 1.498, pitchJitter = 0.01, cooldown = 0.01, maxVoices = 4,
			}, SoundService)
		end)
	end
	return st.step
end

-- ============================================================================
-- 4. MULTI-LAYER REWARD, RARITY & EGG-HATCH DOPAMINE CHOREOGRAPHY
-- ============================================================================
function Audio.playReward(rarity: "Common" | "Uncommon" | "Rare" | "Epic" | "Legendary" | "Mythic" | "Secret")
	if rarity == "Common" or rarity == "Uncommon" then
		Audio.play("Pop", { pitch = 1.05 })
		task.delay(0.035, function() Audio.play("Coin", { pitch = 1.122 }) end)
	elseif rarity == "Rare" then
		Audio.play("Pop", { pitch = 1.15 })
		Audio.play("Coin", { pitch = 1.000 })
		task.delay(0.07, function() Audio.play("Coin", { pitch = 1.498, volumeMult = 1.1 }) end)
	elseif rarity == "Epic" then
		Audio.duckMusic(1.1, 0.50)
		Audio.play("ModalOpen", { pitch = 1.22, volumeMult = 0.85 })
		local triad = { 1.000, 1.260, 1.498, 2.000 }
		for i, ratio in ipairs(triad) do
			task.delay((i - 1) * 0.06, function()
				Audio.play("Coin", { pitch = ratio, volumeMult = 1.05 })
			end)
		end
	else
		-- Legendary / Mythic / Secret: BGM duck + 140ms contrast breath + lush Major-9th arpeggio + Fanfare!
		Audio.duckMusic(2.2, 0.25)
		Audio.play("ModalOpen", { pitch = 1.30, volumeMult = 0.9 })
		task.delay(0.14, function()
			Audio.play("Fanfare", { pitch = if rarity == "Secret" then 1.12 else 1.0, volumeMult = 1.1 })
			local maj9 = { 1.000, 1.260, 1.498, 1.888, 2.245, 2.996 }
			for i, ratio in ipairs(maj9) do
				task.delay((i - 1) * 0.055, function()
					Audio.play("Coin", { pitch = ratio, volumeMult = 0.95 })
				end)
			end
		end)
	end
end

-- Decelerating wooden tick roulette -> 160ms breathless silence -> Explosive Rarity Reveal!
function Audio.playHatchSequence(
	rarity: "Common" | "Uncommon" | "Rare" | "Epic" | "Legendary" | "Mythic" | "Secret",
	onReveal: (() -> ())?
)
	task.spawn(function()
		local ticks = 12
		for i = 1, ticks do
			local u = (i - 1) / (ticks - 1)
			Audio.play("RollTick", { pitch = 0.85 + u * 0.55, volumeMult = 0.8 + u * 0.35 })
			task.wait(0.055 + (u * u) * 0.20) -- smooth suspenseful deceleration!
		end
		-- The magic 160ms contrast pause before the big pop!
		task.wait(0.16)
		Audio.playReward(rarity)
		if onReveal then onReveal() end
	end)
end

-- Cute Animal-Crossing-style cartoon chatter syllable synced to dialogue / tutorial text typing
function Audio.playChatterStep(voiceBasePitch: number?)
	local p = (voiceBasePitch or 1.22) * (0.90 + math.random() * 0.24)
	Audio.play("Chatter", { pitch = p })
end

-- ============================================================================
-- 5. ADAPTIVE BIOME MUSIC CROSSFADER, MODAL MUFFLE & FANFARE DUCKING
-- ============================================================================
function Audio.playMusic(soundId: string, fadeSec: number?, volumeOverride: number?)
	if currentMusic and currentMusic.SoundId == soundId and currentMusic.IsPlaying then
		return currentMusic
	end
	local fade = fadeSec or 1.6
	local targetVol = volumeOverride or 1.0

	if currentMusic then
		local old = currentMusic
		local twOut = TweenService:Create(old, TweenInfo.new(fade, Enum.EasingStyle.Sine, Enum.EasingDirection.Out), { Volume = 0 })
		twOut:Play()
		twOut.Completed:Once(function()
			old:Stop()
			old:Destroy()
		end)
	end

	local nextTrack = Instance.new("Sound")
	nextTrack.Name = "ActiveBGM"
	nextTrack.SoundId = soundId
	nextTrack.Looped = true
	nextTrack.Volume = 0
	nextTrack.SoundGroup = buses.BGM
	nextTrack.Parent = SoundService
	nextTrack:Play()
	currentMusic = nextTrack

	TweenService:Create(nextTrack, TweenInfo.new(fade, Enum.EasingStyle.Sine, Enum.EasingDirection.InOut), { Volume = targetVol }):Play()
	return nextTrack
end

-- Silky LowPass muffle when opening Shop / Daily / Quests modals so UI clicks shine!
function Audio.setModalMuffled(isOpen: boolean)
	modalMuffleCount = math.max(0, modalMuffleCount + (if isOpen then 1 else -1))
	local eq = bgmEQ
	if not eq then return end
	local active = modalMuffleCount > 0
	TweenService:Create(eq, TweenInfo.new(0.28, Enum.EasingStyle.Quad, Enum.EasingDirection.Out), {
		HighGain = if active then -18 else 0,
		MidGain  = if active then -5  else 0,
	}):Play()
end

-- Smoothly duck BGM during Legendary fanfares / level-ups then bloom back!
function Audio.duckMusic(durationSec: number, duckRatio: number?)
	local sg = buses.BGM
	if not sg or isMuted then return end
	duckToken += 1
	local myToken = duckToken
	local fullVol = (busUserVol.BGM or 0.42) * busUserVol.Master
	local lowVol = fullVol * math.clamp(duckRatio or 0.30, 0.05, 0.9)

	TweenService:Create(sg, TweenInfo.new(0.14, Enum.EasingStyle.Quad, Enum.EasingDirection.Out), { Volume = lowVol }):Play()
	task.delay(durationSec, function()
		if duckToken == myToken and not isMuted then
			TweenService:Create(sg, TweenInfo.new(0.55, Enum.EasingStyle.Sine, Enum.EasingDirection.InOut), {
				Volume = (busUserVol.BGM or 0.42) * busUserVol.Master,
			}):Play()
		end
	end)
end

-- ============================================================================
-- 6. 3D SPATIAL WORLD AUDIO & LIVING BIOME AMBIENCE (ZERO EXTRA PARTS!)
-- ============================================================================
function Audio.play3D(key: string, worldPos: Vector3, opts: { pitch: number?, volumeMult: number?, maxDist: number? }?)
	local def = BANK[key]
	if not def then return end
	local o = opts or {}
	local att = Instance.new("Attachment")
	att.Name = "GAudio3D_" .. key
	att.WorldPosition = worldPos
	att.Parent = workspace.Terrain -- zero extra Parts needed!

	local s = spawnVoice(key, def, att, o.pitch, o.volumeMult)
	if s then
		s.RollOffMode = Enum.RollOffMode.InverseTapered
		s.RollOffMinDistance = def.rollOffMin or 10
		s.RollOffMaxDistance = o.maxDist or def.rollOffMax or 65
		s.Ended:Once(function() if att.Parent then att:Destroy() end end)
		task.delay(6.2, function() if att.Parent then att:Destroy() end end)
	else
		att:Destroy()
	end
end

function Audio.attachWorldLoop(adornee: BasePart | Attachment, soundId: string, minDist: number?, maxDist: number?, volume: number?): Sound
	local s = Instance.new("Sound")
	s.Name = "WorldAmbienceLoop"
	s.SoundId = soundId
	s.Looped = true
	s.Volume = volume or 0.55
	s.SoundGroup = buses.Ambience
	s.RollOffMode = Enum.RollOffMode.InverseTapered
	s.RollOffMinDistance = minDist or 12
	s.RollOffMaxDistance = maxDist or 72
	s.Parent = adornee
	s:Play()
	return s
end

-- ============================================================================
-- 7. DIRECT AUTO-BINDING TO GambiarraSlopUI (TACTILE DUAL-STAGE BUTTONS!)
-- ============================================================================
function Audio.bindScreenGui(gui: ScreenGui, isModal: boolean?)
	if isModal then
		gui:GetPropertyChangedSignal("Enabled"):Connect(function()
			Audio.setModalMuffled(gui.Enabled)
			Audio.play(if gui.Enabled then "ModalOpen" else "ModalClose")
		end)
	end

	for _, desc in ipairs(gui:GetDescendants()) do
		if desc:IsA("GuiButton") and (desc:GetAttribute("Pressable") or desc.AutoButtonColor == false) then
			desc.MouseEnter:Connect(function()
				if not desc:GetAttribute("NoHover") then
					Audio.play("UIHover")
				end
			end)
			desc.MouseButton1Down:Connect(function()
				Audio.play("UIPressDown")
			end)
			desc.MouseButton1Up:Connect(function()
				Audio.play("UIPressUp")
			end)
		end
	end
end

return Audio
```

---

## SECTION 4 — INTEGRATING `GambiarraAudio` WITH `GambiarraSlopUI` & SERVER CUES

### 4.1 Flying Currency Pentatonic Sync (Pair with `GambiarraSlopUI`'s `M.fx.flyCurrency`!)
When coins or pearls arc across the screen into the HUD counter, call `Audio.playCombo("Coin", "FlyPearls")` inside `onArriveStep` — every single arriving pearl climbs a sweet musical pentatonic step and finishes with an octave sparkle chord!

```luau
-- Client wiring between GambiarraSlopUI and GambiarraAudio:
local RS = game:GetService("ReplicatedStorage")
local UI = require(RS:WaitForChild("GambiarraSlopUI"))
local Audio = require(RS:WaitForChild("GambiarraAudio"))

Audio.init()
-- Auto-wire dual-stage tactile clicks, silky hovers & automatic BGM modal muffling!
Audio.bindScreenGui(mainHudGui, false)
Audio.bindScreenGui(dailyRewardsGui, true)
Audio.bindScreenGui(freeRewardsGui, true)
Audio.bindScreenGui(shopGui, true)

-- Sync flying pearls directly to the pentatonic combo ladder!
UI.fx.flyCurrency(playerGui, claimBtn, currBar, nil, "pearl", 10, function()
	Audio.playCombo("Coin", "DailyClaim")
end)
```

### 4.2 Zero-Latency Server-to-Client Audio Cue Bridge (`UnreliableRemoteEvent`)
Never create/play UI or personal reward sounds on the Server. Use a single `UnreliableRemoteEvent` (`ReplicatedStorage.Remotes.AudioCue`):

```luau
-- Server trigger (zero overhead, non-blocking):
AudioCue:FireClient(player, "Combo", "Coin", "Harvest")
AudioCue:FireClient(player, "Reward", "Legendary")
AudioCue:FireAllClients("World3D", "Pop", eggPart.Position, 75)

-- Client listener (StarterPlayerScripts/AudioBootstrap.client.luau):
AudioCue.OnClientEvent:Connect(function(kind: string, a: any, b: any, c: any)
	if kind == "Combo" then
		Audio.playCombo(tostring(a), b and tostring(b) or nil)
	elseif kind == "Reward" then
		Audio.playReward(a)
	elseif kind == "Play" then
		Audio.play(tostring(a))
	elseif kind == "World3D" and typeof(b) == "Vector3" then
		Audio.play3D(tostring(a), b, { maxDist = tonumber(c) or 65 })
	elseif kind == "Music" then
		Audio.playMusic(tostring(a), tonumber(b) or 1.6)
	elseif kind == "Error" then
		Audio.play("SoftError")
	end
end)
```

---

## SECTION 5 — GENRE & BIOME AUDIO RECIPES (CHEAT SHEET)

| Game Moment / Biome | Exact Non-Robotic Cartoon Sound Recipe |
|---|---|
| **Collecting Coins / Pearls / Gems** | `Audio.playCombo("Coin", "Pickup", 1.5)` — climbs C-Major Pentatonic + 8-hit sparkle octave! |
| **Daily Rewards / Free Rewards Claim** | `UIPressUp` pop -> 8–12 flying pearls climbing pentatonic -> `Audio.playReward("Epic")` on Day 1–6 / `Audio.playReward("Legendary")` on Day 7! |
| **Egg Hatch / Pet Gacha / Crate Spin** | `Audio.playHatchSequence(rarity, onReveal)` — decelerating woody roulette ticks -> **160ms silence breath** -> crack + BGM duck + rarity arpeggio! |
| **Can't Afford / Locked Area** | `Audio.play("SoftError")` — comical 2-tone downward wooden bonk (NEVER loud buzzer!). |
| **Opening / Closing Menus** | Automatic `ModalOpen` / `ModalClose` airy whoosh + silky `BGM` LowPass muffle (`HighGain = -18`). |
| **Zone Transitions (Beach -> Snow -> Volcano)** | `Audio.playMusic(zoneTrackId, 1.8)` smooth crossfade + local `attachWorldLoop` emitters (`OceanWaves`, `SnowWind`, `LavaBubble`, `CrystalHum`). |
| **Dialogue / Tutorial Hint Popups** | Call `Audio.playChatterStep(1.25)` every 2–3 revealed letters (cute *Animal Crossing* warmth!). |
| **Rebirth / Level Up / Boss Kill** | `Audio.playReward("Mythic")` + `UI.fx.celebrationBanner` + `UI.fx.confettiBurst`! |

---

## SECTION 6 — MANDATORY STUDIO AUDIO VERIFICATION & QA PROTOCOL (ZERO SILENT IDS!)

**NEVER leave unverified or broken SoundIds in a shipped game!** Run this exact verification audit inside Roblox Studio **Client Play Mode** (`robloxstudio_execute_luau`, `datamodel_type = "Client"`) after installing `GambiarraAudio`:

```luau
-- Client Audio Live-Load & Mixer Bus Auditor (datamodel_type = "Client")
local ContentProvider = game:GetService("ContentProvider")
local SoundService = game:GetService("SoundService")
local RS = game:GetService("ReplicatedStorage")

local issues = {}

-- 1) Verify all 5 SoundService Mixing Buses exist!
for _, busName in ipairs({ "Master", "BGM", "SFX", "UI", "Ambience" }) do
	local sg = SoundService:FindFirstChild(busName)
	if not (sg and sg:IsA("SoundGroup")) then
		table.insert(issues, "[MISSING_BUS] " .. busName)
	end
end

-- 2) Preload & test every Sound in SoundService + Workspace for real audio duration (TimeLength > 0)!
local soundsToCheck = {}
for _, root in ipairs({ SoundService, workspace }) do
	for _, d in ipairs(root:GetDescendants()) do
		if d:IsA("Sound") and d.SoundId ~= "" then
			table.insert(soundsToCheck, d)
		end
	end
end

-- Also test seed IDs directly
local seedIds = {
	UIHover = "rbxassetid://6895079853",
	UIClick = "rbxassetid://6042053626",
	Whoosh  = "rbxassetid://9119713951",
	Coin    = "rbxassetid://131961136",
	Fanfare = "rbxassetid://1843529634",
	Pop     = "rbxassetid://9114488653",
}
local probes = {}
for label, id in pairs(seedIds) do
	local p = Instance.new("Sound")
	p.Name = "Probe_" .. label
	p.SoundId = id
	p.Volume = 0
	p.Parent = SoundService
	table.insert(probes, p)
	table.insert(soundsToCheck, p)
end

pcall(function() ContentProvider:PreloadAsync(soundsToCheck) end)
task.wait(0.6)

local okCount = 0
for _, s in ipairs(soundsToCheck) do
	if s.IsLoaded and s.TimeLength > 0.01 then
		okCount += 1
	else
		table.insert(issues, string.format("[DEAD_AUDIO] %s (%s) loaded=%s len=%.2f", s.Name, s.SoundId, tostring(s.IsLoaded), s.TimeLength))
	end
end
for _, p in ipairs(probes) do p:Destroy() end

print(string.format("AUDIO_AUDIT: ok=%d | issues=%d | %s", okCount, #issues, table.concat(issues, " | ")))
```

### Self-Healing Audio QA Checklist
- [ ] **Zero Dead SoundIds:** If `[DEAD_AUDIO]` flags ANY ID in your place, immediately replace it via **Tier 1 (`search_asset` public Roblox Audio)** or **Tier 2 (`gambiarra_sfx_synth.py` organic WAV upload)** and re-run the audit until `issues == 0`!
- [ ] **Zero Console Audio Errors:** Confirm `robloxstudio_get_console_output` reports zero `Failed to load sound` errors!
- [ ] **Live Dopamine Check:** Click multiple HUD/Shop buttons rapidly (verify silky non-fatiguing hover ticks, distinct press-down thock vs press-up pop, modal BGM muffling) and trigger a multi-coin pickup (verify smooth pentatonic pitch climb with ZERO distortion or clipping!).
- [ ] **Settings Sliders Verified:** Confirm `Música`, `Efeitos`, `UI`, `Ambiente`, and `Mutar Tudo` smoothly control their respective `SoundGroup` buses without resetting active BGM tracks!

---
*Skill `GambiarraAudio` — Credited to **GambiarraApi**. Engineered for warm, musical, non-robotic cartoon Roblox audio.*
