---
tags: [workflow, roblox, animation, pose-estimation, recreation-research]
updated: 2026-11-03
sources:
  - https://developers.google.com/edge/mediapipe/solutions/vision/pose_landmarker/python
  - https://developers.google.com/edge/mediapipe/solutions/vision/pose_landmarker
  - https://pypi.org/project/mediapipe/
  - https://create.roblox.com/docs/reference/engine/classes/KeyframeSequence
  - https://create.roblox.com/docs/reference/engine/classes/Keyframe
  - https://create.roblox.com/docs/reference/engine/classes/Pose
  - https://create.roblox.com/docs/animation/editor
  - [[R6 and R15 Rig Compatibility]]
  - [[Animation Index]]
  - [[Blender to Roblox Animation Workflow]]
---
# Workflow - Estimate Character Poses from Video for Roblox (Recreation Research)

**Status:** doc-checked setup/conversion route; no package installed and no video or Studio test run.

## Verdict
MediaPipe Pose Landmarker is free local tooling that can produce useful rough body landmarks for a clearly visible human actor. It does not output Roblox joint angles or a ready-to-play Roblox animation. **Inference:** for a Roblox avatar video, it is a pose/timing hint only; one-view camera perspective, stylized proportions, occlusion, and the human-shaped model make it too uncertain for a one-to-one result without manual correction.

## Install steps for this PC (documented only)
1. In PowerShell set `$py = 'python'`.
2. In a scratch project folder, run `& $py -m venv .venv`, then `.\.venv\Scripts\python.exe -m pip install mediapipe`. The current PyPI page provides a Windows x86-64 wheel; Google lists Python 3.9+.
3. Download a Pose Landmarker `.task` model bundle from Google's model table into that scratch folder. For video decoding, use `opencv-python` if needed; otherwise feed extracted frames using an existing frame workflow.
4. Run `.\.venv\Scripts\python.exe -m pip install opencv-python` only if the chosen video reader is absent. No install was performed for this task.

## Use and convert
1. Set `BaseOptions(model_asset_path=...)`, create `PoseLandmarkerOptions` with `RunningMode.VIDEO`, and open `PoseLandmarker.create_from_options(options)` as a context manager.
2. Decode frames in timestamp order. For each RGB frame build `mp.Image(image_format=mp.ImageFormat.SRGB, data=frame)` and call `detect_for_video(image, timestamp_ms)`; timestamps must increase. Save per-frame landmark coordinates and confidence with the source timestamp.
3. MediaPipe provides normalized image landmarks and separate world-coordinate landmarks; its model estimates 33 human body landmarks. It supplies landmarks, not Roblox `CFrame` joint rotations. Deriving segment directions/angles and camera/world alignment is custom work.
4. Map the measured torso/head/limb directions onto the chosen rig's joint axes and rest pose. Use R15 where the source needs elbow and knee articulation; R6 has fewer visible body parts, so collapse arm/leg bends into its available joints and expect larger pose loss.
5. To generate data, make a `KeyframeSequence`; create `Keyframe` objects with measured `Time`, make a root `Pose` with nested poses named for the target rig parts, assign each `Pose.CFrame`, then `Keyframe:AddPose()` and `KeyframeSequence:AddKeyframe()`. Keep pose names and hierarchy matched to the rig.
6. Open/save locally in Studio's Animation Editor and compare source moments at matching times. Correct axes, proportions, foot contact, root motion, and missed frames by hand; verify on the actual R6/R15 target. Do not publish/upload as part of this workflow.

## Accuracy limits and evidence
- MediaPipe's model is described as a human-body detector/landmarker with approximate pose landmarks; a Roblox render can be occluded, block-shaped, camera-driven, or have non-human proportions. **The accuracy verdict above is an inference; no Roblox footage benchmark was run.**
- Roblox's editor stores poses on rig parts and interpolates keyframes; the timeline uses 30 frames per second by default. KeyframeSequence is an authoring structure, not automatic retargeting.
- Google also documents a built-in video-to-R15 Live Animation Capture requiring one well-lit person, a stable continuous shot under 15 seconds, and an enabled beta. It is not used here because the queue forbids uploads.
- Check [[R6 and R15 Rig Compatibility]], [[Blender to Roblox Animation Workflow]], and [[Animation Index]] before choosing a rig or validating imported motion.

**Claim labels:** API/setup/rig behavior above is doc-checked at the source URLs; conversion-quality assessment is inference; no local accuracy result is tested.

