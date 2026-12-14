---
tags: [roblox, ffmpeg, video-reference, tooling]
updated: 2026-11-01
sources:
  - https://ffmpeg.org/ffmpeg.html
  - https://ffmpeg.org/ffprobe.html
  - https://ffmpeg.org/ffmpeg-filters.html
---
# FFmpeg for Muted Video Study

Use FFmpeg only with a local, user-provided video when studying screen order, UI layout, or visual timing. Do not download videos. Keep playback muted at all times; do not extract, play, transcribe, or analyze audio.

## Inspect a local clip

FFprobe reports container and stream information. A video-only probe can list duration and the first video stream's dimensions and frame rate:

    ffprobe -v error -select_streams v:0 -show_entries stream=codec_type,width,height,avg_frame_rate:format=duration -of json "reference.mp4"

It does not play the clip. Do not use a remote URL as input; keep the evidence to the provided local file. [FFprobe documentation](https://ffmpeg.org/ffprobe.html)

## Extract muted frames

Map only the first video stream and disable audio output. Sample one frame every two seconds, resize to 960 pixels wide, and preserve aspect ratio:

    ffmpeg -i "reference.mp4" -map 0:v:0 -an -vf "fps=1/2,scale=960:-2" "frames/frame-%04d.png"

The -map 0:v:0 selection keeps the output tied to the first video stream, -an disables audio output, fps samples frames, and scale resizes them. Change the sampling rate or width to match clip length and legibility; dense sampling can produce many files. [FFmpeg options](https://ffmpeg.org/ffmpeg.html) · [FFmpeg filters](https://ffmpeg.org/ffmpeg-filters.html)

For a short interaction, seek to a timestamp and export one frame with video-only mapping and no audio output. Then compare frames around the observed transition; one sample can miss a brief tab change or animation.

## Evidence notes

Record the source filename, source resolution, duration, extracted frame timestamps, and whether a screen or action was inferred. Keep extracted frames private to the project unless the user asks otherwise. A screenshot shows only the visible state; it does not reveal hidden data, server behavior, or unrecorded screens.

Use [[Workflow - Study a User-Provided Video with FFmpeg]] for the full muted inspection process and [[Workflow - Reconstruct UI from a Reference Video]] for turning observations into a UI specification.

**Back:** [[AI Builder Tooling Index]]
