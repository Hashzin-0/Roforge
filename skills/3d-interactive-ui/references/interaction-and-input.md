# Interaction, hit testing and lifecycle

## SurfaceGui input

- SurfaceGui is fixed to the selected BasePart face. Its UI plane does not rotate to face the player as the camera moves.
- Put interactive SurfaceGui in PlayerGui (commonly cloned from StarterGui) and set Adornee to the target BasePart for the PlayerGui arrangement.
- Ensure target BasePart.CanQuery is true; Roblox documents this as required for interactive SurfaceGui input.
- Set correct Face and verify the part orientation indicator.
- Test pointer/touch on the intended face and at oblique angles.

## BillboardGui input

- BillboardGui stays anchored to its BasePart/Attachment/Adornee position while its interface always faces the viewing camera.
- Parent interactive BillboardGui to PlayerGui (typically via StarterGui) and set Adornee to a BasePart or Attachment.
- Set BillboardGui.Active = true and GuiButton.Active = true for clickable buttons.
- Ensure Adornee remains valid across respawn/destruction.
- Apply distance/visibility rules and clean up removed targets.

## Camera and character are not controlled by the GUI

- SurfaceGui does not lock the camera, disable movement or rotate/freeze the character.
- For a fixed or cinematic camera, use a separate local camera controller (for example CurrentCamera with CameraType Scriptable).
- For movement lock, use the project's player-control/input architecture separately.
- Humanoid.AutoRotate = false disables automatic turning toward movement direction; it does not stop movement.
- To face the avatar toward the terminal, use a separate character-orientation mechanism.
- Capture previous state and restore camera, movement and rotation on close, respawn, cancellation and target destruction. See [camera-and-character-control.md](camera-and-character-control.md).

## Physical interaction alternatives

- ProximityPrompt for contextual approach interactions and multi-input activation.
- ClickDetector only when its behavior fits.
- Raycasts for custom selection; filter local character and irrelevant objects.
- Mobile requires a touch target or prompt; gamepad requires focus order and selection feedback.
- Avoid invisible giant hitboxes intercepting unrelated interactions.

## State machine

Closed -> Opening -> Ready -> Submitting -> Success | Error -> Closing.

Prevent duplicate requests while Submitting. Provide cancellation/timeout where appropriate.

## Input feedback

Provide idle, focus/hover, pressed, disabled, pending and success/error states. Do not rely only on color.

## Cleanup

On close, target removal, respawn or screen replacement: disconnect RBXScriptConnections; cancel tweens and stop tracks; stop RenderStepped/Heartbeat work; restore CurrentCamera, CameraType, CameraSubject, CFrame/Focus as appropriate, mouse behavior and input bindings; restore prior movement-control and Humanoid.AutoRotate state; destroy cloned models/temporary WorldModels; clear destroyed references; ignore stale responses using session tokens.

Never leave a RenderStepped connection running after the panel closes.
