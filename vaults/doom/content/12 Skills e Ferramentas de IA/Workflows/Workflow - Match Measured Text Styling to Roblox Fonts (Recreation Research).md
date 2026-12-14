---
tags: [workflow, research, typography, ui, roblox]
updated: 2026-11-03
sources:
  - https://create.roblox.com/docs/reference/engine/enums/Font
  - https://create.roblox.com/docs/reference/engine/datatypes/Font
  - https://create.roblox.com/docs/reference/engine/enums/FontSize
  - https://create.roblox.com/docs/reference/engine/classes/TextLabel
  - https://create.roblox.com/docs/reference/engine/classes/UIStroke
  - https://create.roblox.com/docs/reference/engine/classes/UIGradient
  - https://create.roblox.com/docs/reference/engine/classes/UIShadow
  - https://create.roblox.com/docs/ui/appearance-modifiers
  - https://create.roblox.com/docs/projects/assets
---
# Workflow - Match Measured Text Styling to Roblox Fonts

**Goal:** identify likely font traits from a screenshot, then map eight common text looks to Roblox properties. API/property values below are **doc-checked examples**, not visual matches tested in Studio.

## Eight text looks to Roblox properties

| Look | Exact Roblox property recipe | Evidence / caveat |
|---|---|---|
| Body copy | `FontFace=Font.fromName("BuilderSans", Enum.FontWeight.Regular, Enum.FontStyle.Normal)`; `TextSize=18`; `TextScaled=false`; `TextWrapped=true`; `TextXAlignment=Enum.TextXAlignment.Left` | doc-checked family, size and properties |
| Section heading | `Font=Enum.Font.GothamBold`; `TextSize=24`; `TextScaled=false`; `TextXAlignment=Left` | doc-checked font enum and size |
| Playful outlined title | `Font=Enum.Font.LuckiestGuy`; `TextSize=48`; child `UIStroke.Thickness=12`; `LineJoinMode=Enum.LineJoinMode.Round`; `Transparency=0` | doc-checked enum; thickness 12 is Creator Hub example; no gradient on same label |
| Monospaced code/countdown | `Font=Enum.Font.Code`; `TextSize=18`; `TextXAlignment=Enum.TextXAlignment.Left` | doc-checked; Code is the only monospace enum font and each glyph is about half TextSize wide |
| Italic emphasis | `Font=Enum.Font.SourceSansItalic`; `TextSize=18`; `TextScaled=false` | doc-checked enum and size |
| Gradient display title | `Font=Enum.Font.BuilderSansBold`; `TextSize=36`; child `UIGradient.Color=ColorSequence.new(Color3.new(1,1,1), Color3.new(1,0.5,0))`; `Rotation=0`; no UIStroke | doc-checked example colors; rotation is degrees; avoid gradient/stroke combination |
| Drop-shadow text | `Font=Enum.Font.GothamBold`; `TextSize=32`; child `UIShadow.Mode=Enum.ApplyShadowMode.Text`; `Color=Color3.new(0,0,0)`; `BlurRadius=UDim.new(0, measuredPx)`; `Offset=UDim2.fromOffset(measuredX, measuredY)` | doc-checked properties; measure blur/offset from reference, values not observed here |
| Large counter | `Font=Enum.Font.GothamBold`; `TextSize=60`; `TextXAlignment=Enum.TextXAlignment.Center`; `TextYAlignment=Enum.TextYAlignment.Center`; `TextScaled=false` | doc-checked; choose exact size from measured source bounds |

Color constructors above use the official sample pair `Color3.new(1,1,1)` and `Color3.new(1,0.5,0)`; black uses the documented `Color3.new(0,0,0)` sample. Roblox lists TextSize presets `8,9,10,11,12,14,18,24,28,32,36,42,48,60,96`; these values are offsets (pixels), not points.

## Identify, size and upload

1. From the image, inspect distinguishing glyphs (a, g, e, numeral shapes, terminals, width, slant and weight). Compare a fixed sample string against Roblox's font-family list; use `Code` only when the source is monospaced. This visual identification is a human estimate, not an API function.
2. Measure the text bounding box and baseline against a known UI rectangle. Set `TextSize` and `FontFace`/`Font` explicitly; use `TextBounds`, `TextFits` or `TextService:GetTextSize()` for fit checks. Do not infer point size from pixels without scaling the viewport.
3. Set `TextScaled=false` for screen UI and tune `TextSize`; Roblox recommends `AutomaticSize` over `TextScaled`, and `UITextSizeConstraint` can bound scaled text. TextScaled ignores TextSize and enables wrapping.
4. `FontFace` supports family, weight and style and can refer to a font asset ID. The docs say creators cannot import arbitrary font files; browse the Creator Store's font assets and use Install to add a listed font to the Studio library. Check its usage permissions and moderation status.
5. For drop shadows, Roblox `UIShadow` has Text mode for TextLabel/TextButton/TextBox; Shape is the default. Some UIShadow features require the Upgraded UIShadows beta. For stroke, parent UIStroke to text and use Thickness/Color/Transparency/LineJoinMode; thickness is measured in pixels by default.

**Limits:** Roblox recommends text stroke transparency `0.75–1` for the legacy `TextStrokeTransparency`; UIStroke allows its own transparency. Avoid applying UIGradient to a label with text stroke, avoid more than `6` gradient color stops, and avoid frequent Color/Transparency sequence rebuilds.

**Quality checks:** render the same sample string in the candidate family; compare glyph widths, cap height, baseline and line wrapping at the source crop size; check contrast at player scale.

**Pitfalls:** a font name does not guarantee weight/style availability; custom font upload is not supported in current Creator Hub documentation. TextSize is in offsets, not typographic points.

**Lessons from tests:** no Studio render test; doc-checked only.

**Back:** [[Workflow Index]]
