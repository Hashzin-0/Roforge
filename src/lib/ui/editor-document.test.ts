import { describe, expect, it } from "vitest";
import { UiDocumentSchema } from "./schema";
import {
  addChild,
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
    for (const className of ["ScreenGui", "Frame", "TextLabel", "TextButton", "ImageLabel", "ImageButton", "ScrollingFrame", "UIListLayout", "UICorner", "UIStroke"]) {
      const root = createDefaultDocument();
      const node = className === "ScreenGui" ? root.root : createNodeForClass(className, "node-1");
      const candidate = className === "ScreenGui" ? root : addChild(root, root.root.id, node);
      expect(UiDocumentSchema.safeParse(candidate).success, className).toBe(true);
    }
  });

  it("adds a catalog class as a real child node", () => {
    const document = createDefaultDocument();
    const frame = createNodeForClass("Frame", "frame-1");
    const next = addChild(document, document.root.id, frame);
    expect(findNode(next.root, "frame-1")?.className).toBe("Frame");
    expect(findParentId(next.root, "frame-1")).toBe("screen-root");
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
