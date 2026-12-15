import type { GraphicAppearance } from "./graphic-appearance";
import type { UiNode } from "./schema";
import { requiresBakedAppearance } from "./graphic-appearance-preview";
import { hasGraphicTexture } from "./graphic-appearance-assets";

export type NativeDecoration = { className: string; name: string; properties: Record<string, unknown> };
export function colorFromHex(hex: string) {
  return { type: "Color3" as const, r: parseInt(hex.slice(1, 3), 16) / 255,
    g: parseInt(hex.slice(3, 5), 16) / 255, b: parseInt(hex.slice(5, 7), 16) / 255 };
}
/** A single linear fill maps to a UIGradient; no images or extra scripts. */
export function nativeGraphicDecorations(node: UiNode): NativeDecoration[] {
  const appearance: GraphicAppearance | undefined = node.editorData?.graphicAppearance;
  if (!appearance || appearance.fills.length !== 1 || requiresBakedAppearance(appearance)) return [];
  const fill = appearance.fills[0];
  if (fill.kind !== "linear" || fill.stops.some((stop, index) => index > 0 && stop.at <= fill.stops[index - 1].at)) return [];
  if (node.children.some(child => child.className === "UIGradient" && child.properties.Enabled !== false)) return [];
  const gradient = {
    className: "UIGradient", name: "__RoforgeGraphicGradient",
    properties: {
      Enabled: true,
      Rotation: fill.angle,
      Color: { type: "ColorSequence" as const, keypoints: fill.stops.map(stop => ({
        time: stop.at, color: { r: colorFromHex(stop.color).r, g: colorFromHex(stop.color).g, b: colorFromHex(stop.color).b }
      })) },
      Transparency: { type: "NumberSequence" as const, keypoints: fill.stops.map(stop => ({
        time: stop.at, value: 1 - stop.opacity * fill.opacity * appearance.opacity, envelope: 0
      })) }
    }
  };
  return [gradient];
}

export const GRAPHIC_IMAGE_NAME = "__RoforgeAppearanceImage";

export function bakedGraphicDecoration(node: UiNode): NativeDecoration | undefined {
  const appearance = node.editorData?.graphicAppearance;
  if (!hasGraphicTexture(appearance)) return undefined;
  const z = typeof node.properties.ZIndex === "number" ? node.properties.ZIndex : 1;
  return {
    className: "ImageLabel", name: GRAPHIC_IMAGE_NAME,
    properties: {
      Size: { type: "UDim2", x: { scale: 1, offset: 0 }, y: { scale: 1, offset: 0 } },
      Position: { type: "UDim2", x: { scale: 0, offset: 0 }, y: { scale: 0, offset: 0 } },
      AnchorPoint: { type: "Vector2", x: 0, y: 0 },
      BackgroundTransparency: 1, BorderSizePixel: 0, ImageTransparency: 0,
      Image: "", Active: false, Selectable: false,
      ZIndex: Math.max(1, z - 1), Visible: true,
      ScaleType: { type: "EnumItem", enumType: "ScaleType", value: "Stretch" }
    }
  };
}
