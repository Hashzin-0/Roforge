---
tags: [workflow, roblox, comparison, image-metrics, recreation-research]
updated: 2026-11-03
sources:
  - https://scikit-image.org/docs/stable/api/skimage.metrics.html
  - https://github.com/JohannesBuchner/imagehash
  - https://github.com/richzhang/PerceptualSimilarity
  - https://docs.opencv.org/5.0/tutorials/imgproc/imgtrans/canny_detector/canny_detector.html
  - Workflow - Video to Build Sheet (a pro dev Page 10)
  - [[Workflow - Capture a 30 FPS Roblox Reference Comparison Clip (Recreation Research)]]
---
# Workflow - Compare Reference and Recreation Frames Locally (Recreation Research)

**Status:** installed-package presence was queried with `importlib` and distribution metadata; no packages were installed or imported for inference.

## Local package inventory
`ComfyUI python_embeded`: Python executable from [[Workflow - Digest]]. `Python 3.11`: `python`.

| Module/package | ComfyUI | Python 3.11 |
|---|---|---|
| `numpy` | yes 2.5.4 | yes 2.4.6 |
| `PIL` / Pillow | yes 13.0.0 | yes 12.3.0 |
| `scipy` | yes 1.18.1 | yes 1.17.1 |
| `torch` | yes 2.14.1+cu130 | absent |
| `torchaudio` | yes 2.11.0+cu130 | absent |
| `transformers` | yes 5.21.0 | absent |
| `librosa` | absent | absent |
| `cv2` / OpenCV headless | absent | yes 5.0.0.93 |
| `skimage` / scikit-image | absent | yes 0.26.0 |
| `lpips`, `imagehash` | absent | absent |

## Metric recipes
Use same crop, resolution, color order and matched reference/recreation timestamps before comparing. `ref` and `copy` below are aligned RGB `uint8` NumPy arrays unless noted.

| Metric / library | Code line | Can catch | Cannot establish |
|---|---|---|---|
| SSIM — `skimage.metrics.structural_similarity` (Python 3.11 only) | `s = structural_similarity(ref, copy, channel_axis=-1, data_range=255)` | local luminance/contrast/structure similarity; useful for framing and large shape changes | correct timing, semantic correctness, or an aligned camera; view shifts lower the score |
| pHash — `ImageHash` + Pillow (ImageHash absent; install not done) | `d = imagehash.phash(Image.fromarray(ref)) - imagehash.phash(Image.fromarray(copy))` | broad grayscale composition similarity; smaller Hamming distance means closer hashes | color, small details, exact pose, or timing; similar layouts may hash alike |
| LPIPS — `lpips` + PyTorch (LPIPS absent; Torch only in ComfyUI) | `d = loss_fn(tensor_ref_minus1_to1, tensor_copy_minus1_to1).item()` | learned patch-level perceptual differences in texture/appearance | motion timing, gameplay correctness, camera alignment, or Roblox-specific quality; requires weights/package |
| RGB mean absolute error — `numpy` + Pillow | `e = np.abs(ref.astype(np.float32) - copy.astype(np.float32)).mean()` | palette, exposure, and broad pixel error | structure or why pixels differ; small misalignment creates large error |
| Canny edge mismatch — `cv2` + NumPy (Python 3.11 only) | `e = (cv2.Canny(gray_ref, lo, hi) != cv2.Canny(gray_copy, lo, hi)).mean()` | silhouette, layout edges, and contour displacement | material/color, object identity, or the cause of an edge; thresholds/noise affect results |
| Event timing — `numpy` + `moments.py` output | `nearest_ms = 1000 * np.min(np.abs(copy_times - ref_time))` | onset/peak timing drift and missing events after applying a documented tolerance | what the event looks or sounds like; metric values do not judge quality |

## Blind comparison
- Align each pair using the capture recipe, then randomize file labels to `A` and `B` before human review.
- Record which looks closer at each matched beat and why; reveal labels only after the choices are recorded. Keep metric scores separate from the human choice.
- Use `moments.py` and `check_timeline.py` for event coverage; image metrics do not replace the full video/sound pass.

**Limits:** SSIM, pHash, LPIPS and pixel errors assume matched framing and time. Report each metric separately; do not invent a universal threshold or blend them into a single quality score. LPIPS and ImageHash are not installed here. No similarity comparison was run.
