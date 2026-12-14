# Scaling and crispness

How the retro UI sizes itself, and how it stays sharp on every screen.

## Design pixels
Everything retro is authored in the reference screenshot's own pixels. It was 1438 px tall
(`RetroHudArt.DesignHeight`).
- **The HUD** scales with the screen's height: scale = viewport height ÷ 1438. `HUDController.fitHud` does it for any
  rail with the `RetroGrid` attribute; `RetroHUD.scaleFor` gives the number.
- **Full screens** (Roll, Maps) use the smaller of height ÷ 1438 and width ÷ 1300, so a narrow window scales them down
  further and the layout still fits.
- **Arcade text:** TextSize = 1.75 × the advance measured in the reference (`RetroHudArt.TextPerAdvance`).
- **Plates:** the art pixel is 5 design px on wide and large plates and 4 on small tiles. The plate PNG has 4 texels
  per art pixel, so SliceScale = art px ÷ 4. The stud pitch is about a quarter of the plate's height.

## Whole pixels (`UI/RetroPixel`)
Scaled by height, one art pixel lands on 3.3 or 1.6 screen pixels, and edges fall between pixels and smear. RetroPixel
rounds each piece to whole **physical** pixels for the scale it's shown at. A piece declares its design size in an
attribute:

| Attribute | On | Meaning |
|---|---|---|
| `CrispText` | TextLabel | its design TextSize. Arcade draws one font pixel per 14th of the TextSize |
| `CrispStroke` | UIStroke | its design Thickness |
| `CrispSlice` | ImageLabel | the 9-slice plate's art pixel, in design px |

- **Windows display scaling and phones** draw the GUI's logical pixels over several physical ones. Roblox doesn't say
  by how much, but the viewport's logical size comes out fractional (914.857 = 1601 ÷ 1.75), which gives the factor
  away.
- **Text snaps** to whole font pixels only within −20% / +15% of its size; outside that it keeps its size. Always
  rounding down once halved 30 px text in a small window on the 175% laptop.
- **`RetroHUD.keepCrisp(root, scaleOf)`** re-applies all of it whenever the scale or the screen changes.

## The blur traps
- **No CanvasGroups around HUD art.** A CanvasGroup renders at the logical resolution, so on scaled displays everything
  inside it is soft. HUDGroup was one (now a Frame). These are still CanvasGroups, to replace when their phase comes:
  HealthHUD's HealthCanvas, WaveGui's WaveBar.Track, ChallengeHUD's Card and PartyHUD's rows.
- **`ResampleMode = Pixelated`** on every pixel image.
- **Don't clip with `ClipsDescendants`:** it stops working the moment HUDButtonFX tilts a button. The studs are sized
  to the inside of the inset line instead.

## Narrow screens and phones
- On a narrow screen, the Maps screen's plate and banner drop below Roblox's top bar (`GuiService.TopbarInset`).
- **Phones aren't done yet** ([[Dimensions/03 Roadmap/Dimensions Roadmap|Roadmap]]). Already decided: the strips move to the top right on phones, because the
  thumbstick covers the bottom-left.
- To check phones, use Studio's Device emulator: a phone in landscape gives an 801×392 viewport. On a desktop,
  `DevTouchControls` shows the touch buttons.
