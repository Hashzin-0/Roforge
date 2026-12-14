---
tags: [roblox, genre, fps, camera, input, accessibility]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/reference/engine/classes/Camera
  - https://create.roblox.com/docs/reference/engine/classes/ContextActionService
  - https://create.roblox.com/docs/reference/engine/classes/UserInputService
  - https://create.roblox.com/docs/reference/engine/classes/GuiService
  - https://create.roblox.com/docs/reference/engine/classes/TweenService
  - https://create.roblox.com/docs/production/publishing/accessibility
---
# ADS Input and FOV Transitions for Roblox FPS

Aim-down-sights (ADS) is one semantic action with keyboard/mouse, controller, and touch bindings. Choose hold or toggle behavior per weapon and expose the setting if both modes matter. Do not change the Roblox default camera into `Scriptable` just to narrow FOV; `CurrentCamera.FieldOfView` can be changed while the default camera continues to own look movement. [Camera guide](https://create.roblox.com/docs/workspace/camera)

Use the Input Action System for cross-platform actions when available in the project. `ContextActionService:BindAction()` is a supported alternative: it maps one handler to several inputs, can create a touch button, and must be unbound when the action context ends. Its callback has Begin, End, and Cancel states; release ADS on both End and Cancel. Roblox limits auto-created touch buttons to seven. `UserInputService.PreferredInput` can refresh prompts when the player changes devices. [Input](https://create.roblox.com/docs/input) · [ContextActionService](https://create.roblox.com/docs/reference/engine/classes/ContextActionService) · [UserInputService](https://create.roblox.com/docs/reference/engine/classes/UserInputService)

## FOV transition recipe

Roblox's default FOV is 70 vertical degrees. A target-specific starting hypothesis is 70 hip-fire and 55 ADS, over 0.14 seconds with an Out easing curve. This is a tuning suggestion, not a platform standard. Very low and high FOV can disorient players; check both portrait and landscape aspect ratios. [Camera reference](https://create.roblox.com/docs/reference/engine/classes/Camera) · [TweenInfo](https://create.roblox.com/docs/reference/engine/datatypes/TweenInfo)

```lua
local TweenService = game:GetService("TweenService")
local GuiService = game:GetService("GuiService")

local activeTween

local function setAimFov(camera, aiming)
	if activeTween then
		activeTween:Cancel()
	end
	local target = aiming and 55 or 70 -- Tune for this game's authored baseline.
	if GuiService.ReducedMotionEnabled then
		camera.FieldOfView = target
		return
	end
	activeTween = TweenService:Create(
		camera,
		TweenInfo.new(0.14, Enum.EasingStyle.Quad, Enum.EasingDirection.Out),
		{ FieldOfView = target }
	)
	activeTween:Play()
end
```

This sketch assumes the chosen baseline is 70 and that the client has a current camera. Capture the project's actual hip-fire FOV instead if another feature changes it. Cancel the current tween before changing ADS state or camera. `GuiService.ReducedMotionEnabled` reflects Roblox's Reduce Motion preference; accessibility guidance recommends reducing or removing motion when enabled. [GuiService](https://create.roblox.com/docs/reference/engine/classes/GuiService) · [Accessibility guidelines](https://create.roblox.com/docs/production/publishing/accessibility)

Keep the player's mouse/gamepad sensitivity preference intact. If the game adds a sensitivity multiplier, apply it only to its own camera input path and label the control clearly. Do not let an ADS tween, weapon switch, death, menu, or respawn leave the camera stuck at the wrong FOV. See [[FPS Camera and Weapon Feel Test Matrix]].

**Back:** [[Genres Index]]
