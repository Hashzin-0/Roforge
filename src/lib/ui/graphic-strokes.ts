import type { GraphicStroke, UiNode } from "./schema";

export type StrokeStyle = GraphicStroke["style"];

export function strokeDashArray(style: StrokeStyle | undefined, width: number, dash = 12, gap = 6): string | undefined {
  if (!style || style === "solid" || width <= 0) return undefined;
  // Dot centres are separated by the supplied gap; round caps render the dots.
  return style === "dotted" ? `0.01 ${Math.max(width, gap)}` : `${dash} ${gap}`;
}

export function compiledGraphicStrokes(root: UiNode): Array<{ nodeId: string; stroke: GraphicStroke }> {
  const strokes: Array<{ nodeId: string; stroke: GraphicStroke }> = [];
  const visit = (node: UiNode) => {
    const stroke = node.editorData?.graphicStroke;
    if (stroke && stroke.width > 0 && node.properties.Position && node.properties.Size && !node.editorData?.vectorShape) {
      // Existing native UIStroke takes precedence over a redundant authoring stroke.
      if (!node.children.some(child => child.className === "UIStroke" && child.name !== "__RoforgeGlowStroke" && child.properties.Enabled !== false)) {
        strokes.push({ nodeId: node.id, stroke });
      }
    }
    node.children.forEach(visit);
  };
  visit(root);
  return strokes;
}

export function strokeColor3(hex: string): { type: "Color3"; r: number; g: number; b: number } {
  return { type: "Color3", r: parseInt(hex.slice(1, 3), 16) / 255,
    g: parseInt(hex.slice(3, 5), 16) / 255, b: parseInt(hex.slice(5, 7), 16) / 255 };
}
