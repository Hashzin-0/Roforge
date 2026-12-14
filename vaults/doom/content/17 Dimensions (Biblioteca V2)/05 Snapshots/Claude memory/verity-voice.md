---
name: verity-voice
description: "Verity guide's real voice via ElevenLabs; creator consented 2026-11-11 on condition of a game-description credit; pipeline in .ai/verity-voice"
metadata:
  node_type: memory
  type: project
  originSessionId: f7638e34-24a1-438c-8849-7bdeb7d773b9
  modified: 2026-11-11T12:51:14.538Z
---

2026-11-11: the developer wanted the guide (Verity) to use Verity's real, popular voice instead of Roblox TTS. I
declined to clone it without the voice owner's consent; the developer then messaged the creator, who said yes **on the
condition they're credited for the voice in the game's description**. Source: the creator sends clean recordings; the
developer makes an ElevenLabs Instant Voice Clone. Credit: game description only (developer's pick).

Built (not yet fed real audio): `ReplicatedStorage/Tutorial/MascotVoiceClips` (sheets + regions), `UI/MascotVoice`
plays recorded PlaybackRegions across a part's pages, `.ai/verity-voice/` (README, dump_lines.luau, voice.js
lines/sample/render/sheets/upload/write). Keys in %USERPROFILE%\.verity-voice.env, never in the project (kit zips it).

**Why:** consent of the voice owner is what made this OK; the credit is their condition.
**How to apply:** never ship the recorded voice without the description credit; ask the developer for the creator's
name/handle for it; next steps are the recordings + voice ID + API key, then render/sheets/upload/write and a Play check.

2026-11-11 later: built the clone (ElevenLabs voice "Verity", from ThatMob's "Something" episodes, the developer's picked clips) and rendered all 110 clips (.ai/verity-voice/out, 2 sheets) but STOPPED before the Roblox upload: the consent was only ever claimed for the trademark holder, and the voice is a voice actor's (the developer's own words, seen by accident in a Discord window a screenshot caught). Nothing ships until the voice actor's own yes exists; MascotVoiceClips stays empty. Offer instead: an original Verity-style voice (ElevenLabs Voice Design), reusing the same pipeline.

2026-11-11 final: the developer then stated ThatMob voices Verity himself and agreed, credited as "ThatMob" (game description). Shipped on that statement: sheets 124546415872787 / 108343310309444 (uploaded as the Studio test account; universe 10760126773 granted Use; game owned by <test account id>), MascotVoiceClips written, live-tested in Play. The credit line must stay in the description.
