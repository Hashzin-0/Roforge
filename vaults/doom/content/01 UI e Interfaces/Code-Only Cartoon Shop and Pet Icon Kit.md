---
tags: [roblox, ui, icons, cartoon, code-only]
updated: 2026-11-01
sources:
  - https://create.roblox.com/docs/ui/viewport-frames
  - https://create.roblox.com/docs/reference/engine/classes/ViewportFrame
  - https://create.roblox.com/docs/reference/engine/classes/WorldModel
  - https://create.roblox.com/docs/reference/engine/enums/PartType
  - https://create.roblox.com/docs/ui/appearance-modifiers
  - https://create.roblox.com/docs/reference/engine/classes/UIGradient
  - https://create.roblox.com/docs/reference/engine/classes/UICorner
  - https://create.roblox.com/docs/reference/engine/classes/UIStroke
  - https://create.roblox.com/docs/ui/size-modifiers
  - https://create.roblox.com/docs/production/publishing/accessibility
---
# Code-Only Cartoon Shop and Pet Icon Kit

Use these recipes when a shop, pet index, or HUD needs original icons without image uploads, asset IDs, or emoji. Roblox `ViewportFrame` can render built-in 3D parts into UI, and ordinary `Frame` objects can form simple flat icons. These are authored starting recipes, not platform standards or verified Studio results. The original coin attempt in Test 001 - Cartoon Shop Panel established that a ViewportFrame can display a simple coin model, but the lighting looked muddy; the brighter values below still need a future visual check. [Viewport frames](https://create.roblox.com/docs/ui/viewport-frames) · Test 001

## Shared icon contract

- Give every icon the same **64×64 px square wrapper** with a `UIAspectRatioConstraint` at its default `AspectRatio = 1`. Keep the visible art inside a **52×52 px box** centered with 6 px of clear space on each side. Scale the wrapper with the card; do not stretch it to fill a wide slot. A UIAspectRatioConstraint preserves the object's width-to-height ratio even when its size uses scale. [Size modifiers](https://create.roblox.com/docs/ui/size-modifiers)
- Keep the wrapper and `ViewportFrame` background transparent. Use one fixed camera, one fixed light direction, and the same view angle for every 3D token. Do not rotate icons continuously in a busy catalog. Static art avoids unnecessary motion and is easier to compare.
- Use a dark outline or backing for cartoon silhouettes, then one clear face color and at most one highlight. Keep highlights large enough to survive a 32 px preview. Put a text label beside an icon when its meaning is not obvious; color alone must not carry the meaning.
- The gem uses a 3 px `UIStroke`. The joined lightning, clover, and paw use offset cocoa backing Frames as their outlines; this gives an exact 2 px starting rim without drawing a separate stroke through every overlap. For `UIStroke`, `Thickness` controls outline width; do not stack both outline methods on one icon. [UIStroke](https://create.roblox.com/docs/reference/engine/classes/UIStroke)
- For the 2D recipes, coordinates are pixel offsets from the wrapper's top-left. When a recipe lists a **center** `(x, y)`, set `Position = UDim2.fromOffset(x - width/2, y - height/2)`; `Rotation` turns the Frame around its center.
- Use a small consistent palette: cocoa outline `#53321F`; coin gold `#FFB52E`; coin rim `#B96816`; gem violet `#A770FF`; gem shadow `#6338B5`; egg cream `#FFF4D6`; water/egg accent `#58C9E8`; bolt yellow `#FFE164`; clover green `#52C96A`; paw berry `#C56BD9`; shared highlight `#FFF1B0`.
- For gradients, create a separate `UIGradient` under each `GuiObject` that needs one. A gradient changes its parent, not its descendants. Use no more than three color stops in these recipes, set the sequence once, and do not rebuild it every frame. Roblox recommends avoiding more than six stops and frequent sequence changes. [UIGradient](https://create.roblox.com/docs/reference/engine/classes/UIGradient)

## Reusable 3D viewport recipe

Use this for icons whose read depends on a little depth, such as the coin. Roblox's `Part` primitives include Ball, Block, Cylinder, Wedge, and CornerWedge; a Cylinder's long axis is local X. Parent a static Model and its parts directly to the ViewportFrame. A static part icon does not need a `WorldModel`; reserve WorldModel for a viewport that needs its limited physics queries or correctly joined Humanoid rig animation. Remove WorldModels that are no longer visible. [PartType](https://create.roblox.com/docs/reference/engine/enums/PartType) · [WorldModel](https://create.roblox.com/docs/reference/engine/classes/WorldModel)

Set these starting values on each 64×64 `ViewportFrame`:

| Property | Starting value | Reason |
|---|---:|---|
| `BackgroundTransparency` | `1` | The icon card owns the background. |
| `ImageColor3` / `ImageTransparency` | white / `0` | Do not tint or fade the rendered model. |
| `Ambient` | `Color3.fromRGB(255, 240, 215)` | Warm, bright fill; test and adjust if the object washes out. |
| `LightColor` | `Color3.fromRGB(255, 250, 235)` | Warm key light. |
| `LightDirection` | `Vector3.new(-1, -1, -1)` | Start with the documented default direction. |
| `Camera.FieldOfView` | `30` | A compact, consistent item view. |
| camera position | `(0, 0, 3)` | Centered, front-facing view of a model about 1.2 studs tall. |
| model bounds | at most `1.4 × 1.4` studs | Leaves a visible margin in the square. |

`ViewportFrame` has its own Ambient, LightColor, and LightDirection properties. They default to neutral values shown in the API; the warmer recipe values above are design choices motivated by the muddy result in Test 001, not values Roblox requires. A camera's `CFrame` positions and aims it, and `FieldOfView` controls its view cone. [ViewportFrame](https://create.roblox.com/docs/reference/engine/classes/ViewportFrame) · [Camera](https://create.roblox.com/docs/reference/engine/classes/Camera)

```lua
local function makeViewport(parent: Instance, name: string): (ViewportFrame, Model)
	local view = Instance.new("ViewportFrame")
	view.Name = name
	view.Size = UDim2.fromScale(1, 1)
	view.BackgroundTransparency = 1
	view.ImageColor3 = Color3.new(1, 1, 1)
	view.ImageTransparency = 0
	view.Ambient = Color3.fromRGB(255, 240, 215)
	view.LightColor = Color3.fromRGB(255, 250, 235)
	view.LightDirection = Vector3.new(-1, -1, -1)
	view.Parent = parent

	local camera = Instance.new("Camera")
	camera.FieldOfView = 30
	camera.CFrame = CFrame.lookAt(Vector3.new(0, 0, 3), Vector3.zero)
	camera.Parent = view
	view.CurrentCamera = camera

	local model = Instance.new("Model")
	model.Name = "IconModel"
	model.Parent = view
	return view, model
end

local function makePart(
	parent: Instance,
	name: string,
	shape: Enum.PartType,
	size: Vector3,
	cframe: CFrame,
	color: Color3
): Part
	local part = Instance.new("Part")
	part.Name = name
	part.Shape = shape
	part.Size = size
	part.CFrame = cframe
	part.Color = color
	part.Material = Enum.Material.SmoothPlastic
	part.Anchored = true
	part.CanCollide = false
	part.CanTouch = false
	part.Parent = parent
	return part
end
```

The helper is a starter, not a tested drop-in module. Call it from the client-owned GUI builder, add a `UIAspectRatioConstraint` to the wrapper, and build only the model parts each visible card needs. If the icon should remain visible during a card transition, keep it under that card's GUI rather than moving the 3D model through Workspace. [Viewport frames](https://create.roblox.com/docs/ui/viewport-frames)

## Six recipes

### Coin: 3D currency token

1. Make a cylinder rim: `Size = Vector3.new(0.18, 1.20, 1.20)`, `CFrame = CFrame.Angles(0, math.rad(90), 0)`, color `#B96816`. The 90° Y turn points the cylinder's local X axis toward the camera.
2. Add the face cylinder: `Size = Vector3.new(0.20, 1.02, 1.02)`, `CFrame = CFrame.new(0, 0, 0.055) * CFrame.Angles(0, math.rad(90), 0)`, color `#FFB52E`. Its smaller diameter leaves the dark rim visible.
3. Add an inset disk: cylinder `Size = Vector3.new(0.035, 0.68, 0.68)`, center `(0, 0, 0.165)`, same Y rotation, color `#FFD66B`.
4. Add a simple raised center mark: Block `Size = (0.22, 0.22, 0.04)`, center `(0, 0, 0.19)`, Z rotation 45°, color `#FFF1B0`. Keep it a diamond rather than using a font glyph.
5. Use SmoothPlastic for all four parts. If the face reads flat at 32 px, enlarge the dark rim before adding more detail.

### Gem: layered diamond

1. On the 64 px transparent wrapper, place an outer cocoa `Frame` at 34×34 px, centered, `Rotation = 45`, `UICorner.CornerRadius = UDim.new(0, 3)`, and `UIStroke.Thickness = 3`. Use a square of 34 px so its rotated bounds are about 48 px.
2. Put a 27×27 px face Frame in the same center and rotation, with a 2 px corner radius. Add `UIGradient.Rotation = 90` and three violet stops: `#E7D9FF` at 0, `#A770FF` at 0.5, `#6338B5` at 1.
3. Add one 5×22 px highlight Frame at `(25, 20)`, `Rotation = 45`, color white at `BackgroundTransparency = 0.35`. Keep it inside the face; remove it if the silhouette breaks at 32 px.
4. Optional rarity variation may change the face palette only. Keep the outside cocoa border and diamond silhouette stable so rarity is not the only identity cue.

### Egg: small 3D hatchable

1. In a viewport, make a main Ball `Size = (0.78, 0.92, 0.64)`, center `(0, -0.05, 0)`, color `#FFF4D6`.
2. Add an overlapping smaller Ball `Size = (0.56, 0.60, 0.56)`, center `(0, 0.30, 0)`, the same color. This narrows the crown into a simple egg silhouette. Use SmoothPlastic and no stroke.
3. Add a front shell dot: Ball `Size = (0.10, 0.10, 0.06)`, center `(-0.16, 0.13, 0.29)`, color `#58C9E8`. Use one dot only; extra spots turn the icon into visual noise.
4. Keep the body parts' faces overlapping. If their seam is visible at 64 px, use one Ball only and accept a simpler oval rather than adding unsupported geometry or an uploaded mesh.

### Lightning: layered zigzag

Build six rounded Frames on the wrapper. Make three dark backing bars first, each `UICorner.CornerRadius = UDim.new(0, 5)`, cocoa fill, and 15×25 px. Place their centers at `(37, 13)`, `(28, 31)`, `(36, 49)` with rotations `24°`, `-24°`, `24°`. Make matching yellow face bars 11×21 px at the same centers shifted `(-2, -2)` with the same rotations and `#FFE164` fill. Add a 3-stop yellow gradient to each face bar (`#FFF1B0`, `#FFE164`, `#F6A82C`) at `Rotation = 0`. The overlapped bars create a chunky zigzag; adjust the three centers together if the joins show gaps.

### Clover: four-leaf bonus

1. Make the stem first as a cocoa backing Frame, 6×21 px, top-left `(32, 38)`, `Rotation = -25`, then a 3×18 px green face shifted 1 px up-left.
2. Add four cocoa backing circles, 22×22 px, centered at `(22, 22)`, `(42, 22)`, `(22, 40)`, `(42, 40)`; make each a Frame with `UICorner.CornerRadius = UDim.new(0.5, 0)`.
3. Add four 18×18 px face circles at those centers, shifted 1 px up-left. Use `#52C96A` and add one `UIGradient` to **each face circle** with stops `#A3F064` at 0, `#52C96A` at 0.55, `#37A951` at 1 and `Rotation = 90`; add one small 4×4 px `#B8F28B` highlight to the upper-left lobe.
4. Overlap the leaves by 2 px. Keep the stem behind them. If the four-lobed silhouette is unclear, increase lobe size together rather than adding another color.

### Paw: pet/care token

1. Use one central pad, 24×20 px centered at `(32, 41)`, and four toe pads 13×13 px centered at `(16, 23)`, `(27, 17)`, `(37, 17)`, `(48, 23)`.
2. Draw cocoa backing circles 2 px down-right of every pad. Draw face circles 2 px smaller and 1 px up-left, filled `#C56BD9`, with the same pill `UICorner.CornerRadius = UDim.new(0.5, 0)`. Add a separate `UIGradient` to each face with `#F0A5F6` at 0, `#C56BD9` at 0.55, `#8D4AA7` at 1 and `Rotation = 90`.
3. Add one 4×4 px `#F4C7FF` highlight at the top-left of the main pad. Leave gaps between the toes so the paw reads at 32 px.

## Put the icon into a shop or index card

- Keep the icon view at 64×64 and place it inside the art well, not in the text or price area. Use a background well at least 72×72 px on desktop layout so the 6 px frame margin stays visible.
- Put title, amount, rarity, and price in separate text objects. Use the icon's cocoa outline and shared palette, but don't encode “owned,” “new,” or “selected” through icon color alone; pair each state with text, shape, or a check/badge.
- Use the same icon silhouette in the shop, pet index, inventory, and reward reveal. Don't reuse a paw for a coin or a gem merely because their rarity colors match.
- Start with static icons. If an idle turn or shine is later approved, keep it slow and optional; disable it when the player enables reduced motion. [Accessibility](https://create.roblox.com/docs/production/publishing/accessibility)

## Verification checklist for a later build

No icon in this note has been captured or device-checked. In a future isolated Studio UI build, capture each icon at 64, 48, and 32 px on a light card and dark card; check silhouette, border clipping, layer order, gradient direction, and ViewportFrame camera/light. Try a narrow phone viewport and keyboard/gamepad focus on the surrounding card. Check that the label still explains the item when the icon is hidden or indistinct. Record the device, Studio mode, revision, and screenshots in [[Roblox Playtest and Tuning Run Log Template]]. Keep this check planned until a real build is captured.

**Back:** [[UI Index]]
