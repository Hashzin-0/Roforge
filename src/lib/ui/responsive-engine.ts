import type { UiDocument, UiNode, UiResponsiveRule } from "./schema";
import type { RobloxPropertyValue } from "./roblox-values";
import { getComponentProperties } from "@/lib/registry/components";

export const DEVICE_PRESETS = [
  { id: "desktop", label: "Desktop · 960 × 540", width: 960, height: 540 },
  { id: "phone", label: "Telefone · 390 × 844", width: 390, height: 844 },
  { id: "tablet", label: "Tablet · 768 × 1024", width: 768, height: 1024 },
  { id: "wide", label: "Ultrawide · 1280 × 540", width: 1280, height: 540 }
] as const;

export const RESPONSIVE_PROPERTIES = ["Position", "Size", "AnchorPoint", "Visible"] as const;

export function matchingRules(rules: UiResponsiveRule[], width: number, height: number): UiResponsiveRule[] {
  return rules.filter((rule) => width >= rule.minWidth && width <= rule.maxWidth &&
    (rule.orientation === "any" || (rule.orientation === "portrait" ? height > width : width >= height)));
}

export function responsiveOverrides(
  doc: UiDocument, width: number, height: number
): Map<string, Partial<Record<(typeof RESPONSIVE_PROPERTIES)[number], RobloxPropertyValue>>> {
  const result = new Map<string, Partial<Record<(typeof RESPONSIVE_PROPERTIES)[number], RobloxPropertyValue>>>();
  for (const rule of matchingRules(doc.responsive ?? [], width, height)) {
    const current = result.get(rule.nodeId) ?? {};
    result.set(rule.nodeId, { ...current, ...rule.properties });
  }
  return result;
}

export function previewNode(node: UiNode, changes: Map<string, Partial<Record<(typeof RESPONSIVE_PROPERTIES)[number], RobloxPropertyValue>>>): UiNode {
  const overlay = changes.get(node.id);
  return {
    ...node,
    properties: overlay ? { ...node.properties, ...overlay } : node.properties,
    children: node.children.map((child) => previewNode(child, changes))
  };
}

export function supportedResponsiveProperty(className: string, property: string): boolean {
  return getComponentProperties(className).some((entry) => entry.name === property);
}
