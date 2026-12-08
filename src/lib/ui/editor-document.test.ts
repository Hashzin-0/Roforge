import { describe, expect, it } from "vitest";
import { UiDocumentSchema } from "./schema";
import { components, getComponentProperties } from "../registry/components";
import {
  addChild,
  cloneNodeWithFreshIds,
  reorderNode,
  createDefaultDocument,
  createNodeForClass,
  findNode,
  findParentId,
  removeNode,
  renameNode,
  updateNodeProperty
} from "./editor-document";

describe("editor document operations", () => {
  it("creates a valid Roblox ScreenGui document", () => {
    const document = createDefaultDocument();
    expect(document.root.className).toBe("ScreenGui");
    expect(document.root.children).toHaveLength(0);
  });

  it("creates nodes accepted by the shared Roblox document schema", () => {
    for (const className of ["ScreenGui", "Frame", "TextLabel", "TextButton", "ImageLabel", "ImageButton", "ScrollingFrame", "UIListLayout", "UIGridLayout", "UIPageLayout", "UICorner", "UIStroke", "CanvasGroup", "UIShadow", "UIGradient", "UIPadding", "UIAspectRatioConstraint", "UISizeConstraint", "UITextSizeConstraint", "UIScale"]) {
      const root = createDefaultDocument();
      const node = className === "ScreenGui" ? root.root : createNodeForClass(className, "node-1");
      const candidate = className === "ScreenGui" ? root : addChild(root, root.root.id, node);
      expect(UiDocumentSchema.safeParse(candidate).success, className).toBe(true);
      if (className !== "ScreenGui") {
        const created = createNodeForClass(className, "node-1");
        for (const property of getComponentProperties(className)) {
          expect(created.properties[property.name], `${className}.${property.name}`).toBeDefined();
          const value = created.properties[property.name];
          if (typeof value === "object" && value.type === "EnumItem") expect(value.value).not.toBe("");
        }
      }
    }
  });

  it("uses scale-based centered defaults for GUI objects", () => {
    const frame = createNodeForClass("Frame", "frame-defaults");
    expect(frame.properties.Position).toEqual({ type: "UDim2", x: { scale: 0.5, offset: 0 }, y: { scale: 0.5, offset: 0 } });
    expect(frame.properties.Size).toEqual({ type: "UDim2", x: { scale: 0.25, offset: 0 }, y: { scale: 0.25, offset: 0 } });
    expect(frame.properties.AnchorPoint).toEqual({ type: "Vector2", x: 0.5, y: 0.5 });

    const label = createNodeForClass("TextLabel", "label-defaults");
    expect(label.properties.Position).toEqual(frame.properties.Position);
    expect(label.properties.AnchorPoint).toEqual(frame.properties.AnchorPoint);
    expect(label.properties.Size).toEqual({ type: "UDim2", x: { scale: 0.2, offset: 0 }, y: { scale: 0.08, offset: 0 } });
  });

  it("clones a subtree with fresh IDs while preserving structure and properties", () => {
    const root = createDefaultDocument();
    const parent = createNodeForClass("Frame", "parent");
    const child = createNodeForClass("TextLabel", "child");
    const tree = addChild(addChild(root, "screen-root", parent), "parent", child);
    const source = findNode(tree.root, "parent");
    expect(source).toBeDefined();
    let nextId = 0;
    const clone = cloneNodeWithFreshIds(source!, () => `copy-${++nextId}`);
    expect(clone.id).toBe("copy-1");
    expect(clone.children[0].id).toBe("copy-2");
    expect(clone.children[0].className).toBe("TextLabel");
    expect(clone.properties.Position).toEqual(source?.properties.Position);
  });

  it("initializes every registered GuiObject with centered Scale geometry", () => {
    const guiClasses = components.filter((component) => {
      const properties = getComponentProperties(component.className);
      return ["Position", "Size", "AnchorPoint"].every((name) => properties.some((property) => property.name === name));
    });
    expect(guiClasses.length).toBeGreaterThan(0);
    for (const component of guiClasses) {
      const node = createNodeForClass(component.className, "default-" + component.className);
      const position = node.properties.Position;
      const size = node.properties.Size;
      const anchor = node.properties.AnchorPoint;
      expect(position).toMatchObject({ type: "UDim2", x: { scale: 0.5, offset: 0 }, y: { scale: 0.5, offset: 0 } });
      expect(size).toMatchObject({ type: "UDim2", x: { scale: expect.any(Number), offset: 0 }, y: { scale: expect.any(Number), offset: 0 } });
      if (!size || typeof size !== "object" || size.type !== "UDim2") throw new Error("Size não foi criada como UDim2 para " + component.className);
      expect(size.x.scale).toBeGreaterThan(0);
      expect(size.y.scale).toBeGreaterThan(0);
      expect(anchor).toEqual({ type: "Vector2", x: 0.5, y: 0.5 });
    }
  });

  it("adds a catalog class as a real child node", () => {
    const document = createDefaultDocument();
    const frame = createNodeForClass("Frame", "frame-1");
    const next = addChild(document, document.root.id, frame);
    expect(findNode(next.root, "frame-1")?.className).toBe("Frame");
    expect(findParentId(next.root, "frame-1")).toBe("screen-root");
  });

  it("reorders siblings and rejects moving a node into its own descendant", () => {
    const base = createDefaultDocument();
    const first = createNodeForClass("Frame", "first");
    const second = createNodeForClass("Frame", "second");
    const nested = createNodeForClass("Frame", "nested");
    const withNodes = addChild(addChild(addChild(base, "screen-root", first), "screen-root", second), "first", nested);
    const reordered = reorderNode(withNodes, "second", "screen-root", 0);
    expect(reordered.root.children.map((node) => node.id)).toEqual(["second", "first"]);
    expect(reorderNode(withNodes, "first", "nested", 0)).toBe(withNodes);
    const movedToEnd = reorderNode(reordered, "second", "screen-root", 2);
    expect(movedToEnd.root.children.map((node) => node.id)).toEqual(["first", "second"]);
  });

  it("updates a property without mutating the original document", () => {
    const document = addChild(createDefaultDocument(), "screen-root", createNodeForClass("Frame", "frame-1"));
    const next = updateNodeProperty(document, "frame-1", "Visible", false);
    expect(findNode(document.root, "frame-1")?.properties.Visible).toBe(true);
    expect(findNode(next.root, "frame-1")?.properties.Visible).toBe(false);
  });

  it("renames and removes a node while protecting the root", () => {
    const document = addChild(createDefaultDocument(), "screen-root", createNodeForClass("Frame", "frame-1"));
    const renamed = renameNode(document, "frame-1", "MainPanel");
    expect(findNode(renamed.root, "frame-1")?.name).toBe("MainPanel");
    expect(removeNode(renamed, "screen-root").root.className).toBe("ScreenGui");
    expect(findNode(removeNode(renamed, "frame-1").root, "frame-1")).toBeUndefined();
  });
});
