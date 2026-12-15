import type { UiNode } from "./schema";

export type GraphicCompilationStrategy = "native" | "procedural" | "rasterized";
export type GraphicFeature = "stroke" | "vector" | "shadow" | "backdrop-blur" | "fill" | "compositing" | "mask" | "filter";

export interface GraphicCompilationDecision {
  feature: GraphicFeature;
  strategy: GraphicCompilationStrategy;
  target: string;
  caveat?: string;
}

/**
 * Single capability map for authoring diagnostics and export decisions.
 * Only capabilities confirmed by Roblox API reference are described as native.
 * Patterned strokes remain script-generated because UIStroke has no dash pattern.
 */
export function planGraphicCompilation(node: UiNode): GraphicCompilationDecision[] {
  const decisions: GraphicCompilationDecision[] = [];
  if (node.editorData?.vectorShape) {
    decisions.push({ feature: "vector", strategy: "rasterized", target: "PNG transparente em ImageLabel",
      caveat: "Traçado e geometria vetorial continuam editáveis no Roforge." });
  } else {
    const stroke = node.editorData?.graphicStroke;
    const hasManualStroke = node.children.some(child =>
      child.className === "UIStroke" && child.name !== "__RoforgeGlowStroke" && child.properties.Enabled !== false);
    if (stroke && stroke.width > 0 && !hasManualStroke && node.properties.Position && node.properties.Size) {
      if (stroke.style === "solid") {
        decisions.push({ feature: "stroke", strategy: "native", target: "UIStroke" });
      } else {
        decisions.push({ feature: "stroke", strategy: "procedural", target: "Frame + Luau responsivo",
          ...(node.children.some(child => child.className === "UICorner") ?
            { caveat: "Cantos arredondados são aproximados por arestas retas." } : {}) });
      }
    }
  }
  if (node.children.some(child => child.className === "UIShadow" && child.properties.Enabled !== false)) {
    decisions.push({ feature: "shadow", strategy: "native", target: "UIShadow" });
  }
  if (node.children.some(child => child.className === "UIBlur" && child.properties.Enabled !== false)) {
    decisions.push({ feature: "backdrop-blur", strategy: "native", target: "UIBlur",
      caveat: "Recurso beta do Roblox Studio em dezembro de 2026; compatibilidade em jogos publicados não garantida." });
  }
  return decisions;
}
