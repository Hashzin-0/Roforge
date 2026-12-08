# Example — Holographic terminal

A physical console body anchors the experience. A recessed display plane hosts the UI. Thin emissive trim and restrained particles imply projection. Choose the display container by its required orientation:

- **SurfaceGui** when the holographic display is a fixed plane mounted to the console and must preserve its physical front.
- **BillboardGui** when the holographic plate should remain anchored near the console but always turn toward each player's camera.

Do not use BillboardGui for a screen that is supposed to behave like a physical monitor. Do not expect SurfaceGui to face the player from every angle.

A separate optional kiosk presentation mode can frame the terminal with a scripted camera and temporarily manage avatar movement/rotation. Those are independent client-side systems; the GUI container does not perform them.

## Suggested hierarchy

```text
Workspace
└── TerminalModel
    ├── Housing (Model)
    │   ├── Body (Part)
    │   ├── ScreenFace (Part)
    │   ├── Trim (MeshPart)
    │   └── InteractionAttachment (Attachment)
    └── ServerInteraction (Script)

ReplicatedStorage
└── Remotes
    └── RequestTerminalAction (RemoteEvent)

StarterGui
└── TerminalSurface (SurfaceGui, Adornee set at runtime)
    └── Root (Frame)
        ├── Header (TextLabel)
        ├── Status (TextLabel)
        ├── ActionList (Frame)
        └── ActionButton (TextButton)

StarterPlayer
└── StarterPlayerScripts
    ├── TerminalClient (LocalScript)
    └── TerminalCameraController (optional LocalScript module)
```

## Interaction contract

- Client attaches SurfaceGui to PlayerGui and points Adornee to ScreenFace.
- ScreenFace.CanQuery must be true for interactive SurfaceGui controls.
- Client sends only an allowed action identifier and terminal reference.
- Server verifies target identity, distance, enabled state, permissions and cooldown.
- Server returns structured result; UI shows pending/success/error.
- If kiosk camera mode is enabled, capture and restore the previous camera state independently.
- If movement or avatar rotation is changed, capture and restore those states independently too.

States: Offline → Available → Pending → Complete / Failed.

QA: walk around the terminal and confirm its SurfaceGui remains fixed to its face; inspect a BillboardGui variant from multiple angles and confirm it turns toward the camera; test front face, oblique angles, target destruction, leaving range, mobile touch and multiplayer. Verify invalid-distance and tampered-payload requests are rejected.
