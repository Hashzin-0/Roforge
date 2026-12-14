---
tags: [workflow, ffmpeg, video-reference, roblox, ui]
updated: 2026-11-01
sources:
  - https://ffmpeg.org/ffmpeg.html
  - https://ffmpeg.org/ffprobe.html
  - https://ffmpeg.org/ffmpeg-filters.html
---
# Workflow - Study a User-Provided Video with FFmpeg

## Goal

Create a small timestamped set of visual observations from a user-provided local clip, with all video playback muted and no audio extracted or analyzed.

## Tools

- User-provided local video file; do not download other videos
- FFmpeg and FFprobe if already available
- Muted video player for visual review
- Timestamped observation sheet and a project-local frames folder

## Steps

1. **Confirm the source.** Use only a local clip the user provided or placed in the project. Record its path without copying it outside the project. **Done when:** the source path and permission context are noted.
2. **Check metadata without playback.** Use FFprobe on the local file to record duration and video dimensions. Do not pass a remote URL. **Done when:** duration, resolution, and the first video stream are recorded.
3. **Review visually with audio muted.** Watch the clip with the player muted and note screen changes, inputs visible on screen, scrolls, transitions, and timestamps. Do not listen to or transcribe the audio. **Done when:** every distinct visible state and observed action has a timestamp.
4. **Prepare an output folder.** Create a project-local frames folder and confirm it is separate from the source file. **Done when:** extracted frames have a dedicated destination.
5. **Extract a sparse video-only sample.** Run ffmpeg -i "reference.mp4" -map 0:v:0 -an -vf "fps=1/2,scale=960:-2" "frames/frame-%04d.png"; adjust the interval for brief or long transitions. **Done when:** the image sequence is readable, contains no audio stream, and covers the clip without an excessive frame count.
6. **Compare and annotate.** Review extracted stills alongside the muted clip, record timestamps, and label anything unseen as an inference. **Done when:** the observation sheet distinguishes direct visual evidence from assumptions.
7. **Summarize limits and preserve provenance.** Record source resolution, duration, sample rate, omitted intervals, and frame names. **Done when:** another builder can trace each UI observation to the user-provided clip and timestamp.

## Quality checks

- Keep playback muted throughout.
- Use FFmpeg with video-only mapping and -an; do not create an audio output file.
- Sample more densely around fast transitions and inspect the muted source if a still is ambiguous.
- Do not treat visible UI as evidence of hidden server data or unshown behavior.
- Keep extracted frames project-local and preserve their source filename and timestamp.

## Pitfalls

- Opening a clip with audio enabled, even briefly.
- Downloading a video or probing a remote media URL.
- Extracting too many frames to review usefully.
- Assuming a screen's behavior from one still frame.
- Presenting an inferred transition, click target, or backend rule as directly observed.

## Lessons from tests


**Back:** [[Workflow Index]]

> **Default for every video (2026-11-02):** do not rely on 5 fps or 1 fps frames alone. Run the every-frame and sound passes in [[Workflow - Digest]] (`frames.sh` does it): numbered sheets of every frame in the busy window, sound hits with a spectrogram, and sound names.
