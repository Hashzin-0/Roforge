import { components, getComponentProperties } from "@/lib/registry/components";
import type { RobloxPropertyValue } from "./roblox-values";
import type { UiDocument, UiNode } from "./schema";

const color = (r: number, g: number, b: number): RobloxPropertyValue => ({ type: "Color3", r, g, b });
const vector2 = (x: number, y: number): RobloxPropertyValue => ({ type: "Vector2", x, y });
const udim = (scale: number, offset: number): RobloxPropertyValue => ({ type: "UDim", scale, offset });
const udim2 = (xScale: number, xOffset: number, yScale: number, yOffset: number): RobloxPropertyValue => ({
  type: "UDim2",
  x: { scale: xScale, offset: xOffset },
  y: { scale: yScale, offset: yOffset }
});
const enumItem = (enumType: string, value: string): RobloxPropertyValue => ({ type: "EnumItem", enumType, value });

export function createDefaultDocument(): UiDocument {
  return {
    schemaVersion: "1.0",
    name: "Untitled UI",
    root: {
      id: "screen-root",
      className: "ScreenGui",
      name: "ScreenGui",
      properties: { Enabled: true, ResetOnSpawn: true, IgnoreGuiInset: false },
      children: []
    }
  };
}

export function createNodeForClass(className: string, id: string): UiNode {
  const component = components.find((item) => item.className === className);
  if (!component) throw new Error(`Classe Roblox não encontrada no catálogo: ${className}`);

  const properties: Record<string, RobloxPropertyValue> = {};
  for (const property of getComponentProperties(className)) {
    if (property.defaultValue !== undefined) properties[property.name] = property.defaultValue;
  }

  if (["Frame", "TextLabel", "TextButton", "ImageLabel", "ImageButton", "ScrollingFrame"].includes(className)) {
    properties.Position = udim2(0, 32, 0, 32);
    properties.Size = udim2(0, className === "TextLabel" || className === "TextButton" ? 180 : 240, 0, className === "TextLabel" || className === "TextButton" ? 42 : 140);
    properties.BackgroundColor3 = color(0.16, 0.2, 0.16);
    properties.BackgroundTransparency = 0;
    properties.Visible = true;
  }

  if (className === "Frame") {
    properties.AnchorPoint = vector2(0, 0);
  }
  if (className === "TextLabel" || className === "TextButton") {
    properties.Text = className;
    properties.TextColor3 = color(0.95, 0.96, 0.92);
    properties.TextSize = 18;
    properties.TextScaled = false;
  }
  if (className === "TextButton") properties.AutoButtonColor = true;
  if (className === "ImageLabel" || className === "ImageButton") {
    properties.Image = "";
    properties.ImageColor3 = color(1, 1, 1);
  }
  if (className === "ScrollingFrame") {
    properties.CanvasSize = udim2(0, 0, 0, 500);
    properties.ScrollBarThickness = 8;
  }
  if (className === "UIListLayout") {
    properties.FillDirection = enumItem("FillDirection", "Vertical");
    properties.Padding = udim(0, 8);
    properties.HorizontalAlignment = enumItem("HorizontalAlignment", "Center");
    properties.VerticalAlignment = enumItem("VerticalAlignment", "Top");
  }
  if (className === "UICorner") properties.CornerRadius = udim(0, 10);
  if (className === "UIStroke") {
    properties.Color = color(0.5, 0.75, 0.42);
    properties.Thickness = 1;
    properties.Transparency = 0;
  }

  return { id, className, name: className, properties, children: [] };
}

export function findNode(node: UiNode, id: string): UiNode | undefined {
  if (node.id === id) return node;
  for (const child of node.children) {
    const found = findNode(child, id);
    if (found) return found;
  }
  return undefined;
}

export function findParentId(node: UiNode, childId: string): string | undefined {
  for (const child of node.children) {
    if (child.id === childId) return node.id;
    const found = findParentId(child, childId);
    if (found) return found;
  }
  return undefined;
}

export function updateNode(
  document: UiDocument,
  nodeId: string,
  update: (node: UiNode) => UiNode
): UiDocument {
  const visit = (node: UiNode): UiNode => ({
    ...(node.id === nodeId ? update(node) : node),
    children: node.children.map(visit)
  });
  return { ...document, root: visit(document.root) };
}

export function removeNode(document: UiDocument, nodeId: string): UiDocument {
  if (document.root.id === nodeId) return document;
  const visit = (node: UiNode): UiNode => ({
    ...node,
    children: node.children.filter((child) => child.id !== nodeId).map(visit)
  });
  return { ...document, root: visit(document.root) };
}

export function addChild(document: UiDocument, parentId: string, child: UiNode): UiDocument {
  const visit = (node: UiNode): UiNode => ({
    ...node,
    children: node.id === parentId ? [...node.children, child] : node.children.map(visit)
  });
  return { ...document, root: visit(document.root) };
}

export function updateNodeProperty(
  document: UiDocument,
  nodeId: string,
  propertyName: string,
  value: RobloxPropertyValue
): UiDocument {
  const visit = (node: UiNode): UiNode => ({
    ...node,
    properties: node.id === nodeId ? { ...node.properties, [propertyName]: value } : node.properties,
    children: node.children.map(visit)
  });
  return { ...document, root: visit(document.root) };
}

export function renameNode(document: UiDocument, nodeId: string, name: string): UiDocument {
  const visit = (node: UiNode): UiNode => ({
    ...node,
    name: node.id === nodeId ? name : node.name,
    children: node.children.map(visit)
  });
  return { ...document, root: visit(document.root) };
}
