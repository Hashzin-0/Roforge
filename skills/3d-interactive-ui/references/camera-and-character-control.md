# Camera and character control are independent of UI containers

This guide covers a frequent architectural mistake: treating a world-space GUI as if it also controlled the player's camera or avatar.

## Responsibilities

| System | Owns |
|---|---|
| SurfaceGui | Drawing GuiObjects on a fixed BasePart face |
| BillboardGui | Drawing GuiObjects at a world anchor while facing the camera |
| ScreenGui | Drawing interface on the player's screen |
| Camera controller | Camera position, orientation, field of view and scripted presentation |
| Character controller | Player movement input and movement permissions |
| Character orientation | Whether/how the avatar rotates, including Humanoid.AutoRotate or a custom orientation constraint |

These responsibilities can cooperate, but one does not implicitly perform the work of another.

## Fixed-screen kiosk / cinematic terminal

For a terminal that should feel like a physical control station:

1. Create a 3D housing and a dedicated screen-face Part.
2. Place a SurfaceGui on that face, or parent it to PlayerGui and set Adornee to the screen face.
3. Set Face and orient the screen part so the physical front points toward the intended approach direction.
4. If the player should enter a presentation mode, use a LocalScript camera controller to capture the current camera state and move the local CurrentCamera to a scripted composition.
5. If the avatar should stop moving, separately disable the relevant player controls using the project's established controller pattern. Do not assume setting CameraType or using SurfaceGui disables movement.
6. If the avatar should stop auto-turning, temporarily set Humanoid.AutoRotate to false. This is not a movement lock.
7. If the avatar must face the terminal, apply a deliberate orientation action/constraint separately; do not rely on the GUI.
8. On close, death, character respawn, target destruction or cancellation, restore the previous camera mode/subject/CFrame as appropriate, movement-control state and AutoRotate state. Avoid restoring hard-coded defaults when the previous values can be captured.

## Scriptable camera

A client can access `workspace.CurrentCamera`. For a fully scripted composition, set its CameraType to `Enum.CameraType.Scriptable` and control CFrame. When Scriptable, the default camera scripts no longer update CFrame. Update Camera.Focus appropriately while the scripted camera is active.

Minimal illustrative pattern (adapt lifecycle and restoration to the project):

```lua
local camera = workspace.CurrentCamera
local previousType = camera.CameraType
local previousSubject = camera.CameraSubject
local previousCFrame = camera.CFrame

camera.CameraType = Enum.CameraType.Scriptable
camera.CFrame = CFrame.lookAt(cameraPosition, terminalScreenPosition)
camera.Focus = CFrame.new(terminalScreenPosition)

-- When the presentation ends, restore the captured state.
camera.CameraType = previousType
if previousSubject then
    camera.CameraSubject = previousSubject
end
camera.CFrame = previousCFrame
```

This is a camera-only illustration. It does not disable movement, turn the character or create the SurfaceGui. In production, handle CurrentCamera replacement, respawn, cancellation and focus updates; coordinate restoration with any other camera system instead of overwriting its state.

## Character rotation vs movement lock

- `Humanoid.AutoRotate = false`: stops automatic facing toward movement direction; does not immobilize the Humanoid.
- Disabling movement: use the existing player-control system or a purpose-built movement lock with a clear owner and restoration path.
- Facing the terminal: use a separate controlled rotation strategy; avoid anchoring the whole character as a shortcut unless the gameplay explicitly requires it and physics/network ownership consequences are understood.
- Do not change global player controls for a purely local visual effect unless the interaction design requires it.

## Acceptance tests

- Walk around the terminal: SurfaceGui remains on its physical face and becomes oblique from side angles.
- Move around an anchored BillboardGui: it keeps facing the camera.
- Enter/exit kiosk mode: camera returns to its prior behavior.
- If movement is locked, verify it is controlled by the character/input system, not by the GUI container.
- If AutoRotate is disabled, verify the avatar can still move unless movement was separately disabled.
- Respawn or destroy the terminal during the interaction: all camera, movement, orientation and event state is restored safely.

## Official references

- [Roblox — Customize the camera](https://create.roblox.com/docs/workspace/camera)
- [CameraType](https://create.roblox.com/docs/reference/engine/enums/CameraType)
- [Camera API](https://create.roblox.com/docs/reference/engine/classes/Camera)
- [Humanoid — AutoRotate](https://create.roblox.com/docs/reference/engine/classes/Humanoid)
- [In-experience UI containers](https://create.roblox.com/docs/ui/in-experience-containers)
