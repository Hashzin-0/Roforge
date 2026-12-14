---
name: dimensions_verity_voice
description: "2026-11-10 Verity (the 2D corner guide, UI/Mascot) speaks her bubble pages with Roblox AudioTextToSpeech via UI/MascotVoice; typing paced to the clip; blips are the fallback; DevVerityVoice; limits"
metadata:
  node_type: memory
  type: project
  originSessionId: f0813ac6-9976-4110-9255-2ce221f5ceb6
  modified: 2026-11-10T07:52:26.319Z
---

The developer: "make the verity actually say the context it has in it box, idk how your gonna do it but find out how" (2026-11-10). "Verity" here is the corner guide (UI/Mascot + ReplicatedStorage/Tutorial/MascotLines), not the Verity mobs ([[Dimensions/05 Snapshots/Claude memory (desktop PC)/dimensions_new_verities|dimensions-new-verities]]).

- **How:** `StarterPlayerScripts/UI/MascotVoice.luau` (Mascot.luau is near Luau's 200-local limit, so the logic lives there; Mascot has small hooks: Prepare in begin/keepLaidOut, PageStart in startPage, Gate in talk's Typing, Mouth at talk's top, TimeLeft in the holds, Stop/Pause/Resume, `talking` includes Speaking, Hello clip skipped while speaking).
- AudioTextToSpeech (released 2025-10) is CLIENT ONLY; Text max 300 chars; voices "1".."11" (4/6 = US female, 2 British female, 8 Australian female); Pitch -12..12, Speed 0.5..2; AutoLocalize must be false (the bubble is English). Loads ~0.6 s for a short line in this Studio.
- **Gotcha measured:** two pages requested at the same instant -> the second failed and loaded fine on retry. MascotVoice loads one at a time in page order and retries once.
- Its folder is SoundService."MascotSpeech" (Mascot's own "MascotVoice" folder holds the blips - don't confuse them).
- Config: MascotLines Characters.A.Voice.Speech = { VoiceId "4", Pitch 4, Speed 1.1 }. Setting GuideVoice (SettingsConfig). Volume x AudioBus.EffectsLevel(). Studio: Workspace `DevVerityVoice = "id,pitch,speed" | "off"`; test a line with `DevMascotSay = "tutorial.welcome#n"` (dev lines run even under the loading screen).
- Limit: all Roblox voices are adult. A cute custom voice = pre-made clips (Kokoro-82M, Apache-2.0; af_heart/af_bella) uploaded via Open Cloud, which needs the user's replaced key.
