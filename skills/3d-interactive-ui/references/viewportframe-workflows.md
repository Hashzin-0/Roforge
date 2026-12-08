# ViewportFrame: 3D model viewer workflow

## Scene hierarchy
```text
ScreenGui
└── InventoryPanel
    └── PreviewViewport (ViewportFrame)
        ├── WorldModel
        │   └── PreviewModel
        └── PreviewCamera (Camera)
```

ViewportFrame renders 3D objects inside its bounds using CurrentCamera. WorldModel provides limited physics and correctly sets up Humanoid joints for animation in a ViewportFrame.

## Construction steps
1. Create ViewportFrame with deliberate aspect ratio and clipping.
2. Create Camera and assign CurrentCamera.
3. Create WorldModel and parent only preview clone and required support objects.
4. Clone an approved model from a trusted source; never treat arbitrary client-provided assets as safe.
5. Set BasePart collision/touch/query/anchored properties appropriately for a non-gameplay preview.
6. Compute model bounding box and derive camera distance from bounds and field of view.
7. Aim at visual center, accounting for offset pivots and unusual proportions.
8. Configure Ambient, LightColor and LightDirection; validate materials in engine.
9. Use supported rig/Animator setup for animation; stop tracks when viewer closes.
10. Bound rotation/zoom and provide reset.
11. Destroy clone, camera, tracks and connections on close/item change.

## Camera framing
Include ears, horns, wings, weapons, accessories and idle-animation bounds. Use consistent presentation with per-species/item framing offsets when needed.

## Known limitations
Roblox documents that ViewportFrame does not render shadows or post-processing; Neon and Glass render at lowest quality; nested GuiObjects are unsupported; material response may differ because viewport lighting environment scales differ.

Do not promise identical appearance to Workspace. Test actual materials, rigs and effects.

## Performance
Reuse one active preview scene. Lazy-load selected models instead of cloning/animating every grid item. Limit tracks/update loops. Avoid per-frame camera calculations for static previews.
