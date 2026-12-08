import { describe, expect, it } from "vitest";
import { UiDocumentSchema } from "./schema";
import { exportLuau } from "./luau-export";

const validDocument = {
  schemaVersion: "1.0" as const,
  name: "Inventory",
  root: {
    id: "screen",
    className: "ScreenGui",
    name: "InventoryGui",
    properties: { Enabled: true },
    children: [{
      id: "mainFrame",
      className: "Frame",
      name: "Main",
      properties: { Visible: true, BackgroundTransparency: 0.2 },
      children: []
    }]
  }
};

describe("UiDocumentSchema", () => {
  it("accepts a valid version 1.0 document", () => {
    expect(UiDocumentSchema.safeParse(validDocument).success).toBe(true);
  });

  it("rejects unknown document fields", () => {
    expect(UiDocumentSchema.safeParse({ ...validDocument, injected: true }).success).toBe(false);
  });

  it("rejects a child node with an empty class name", () => {
    const invalid = {
      ...validDocument,
      root: { ...validDocument.root, children: [{ ...validDocument.root.children[0], className: "" }] }
    };
    expect(UiDocumentSchema.safeParse(invalid).success).toBe(false);
  });

  it("rejects duplicated node identifiers", () => {
    const invalid = {
      ...validDocument,
      root: {
        ...validDocument.root,
        children: [{ ...validDocument.root.children[0], id: "screen" }]
      }
    };
    expect(UiDocumentSchema.safeParse(invalid).success).toBe(false);
  });
});

describe("exportLuau", () => {
  it("creates instances and preserves parent-child relationships", () => {
    const parsed = UiDocumentSchema.parse(validDocument);
    const output = exportLuau(parsed);
    expect(output).toContain('Instance.new("ScreenGui")');
    expect(output).toContain('Instance.new("Frame")');
    expect(output).toContain("mainFrame.Parent = screen");
    expect(output).toContain("return screen");
  });

  it("escapes strings before writing Luau literals", () => {
    const parsed = UiDocumentSchema.parse({
      ...validDocument,
      root: { ...validDocument.root, name: 'Gui "Test"' }
    });
    expect(exportLuau(parsed)).toContain('screen.Name = "Gui \\"Test\\""');
  });

  it("creates valid unique variable names", () => {
    const parsed = UiDocumentSchema.parse({
      ...validDocument,
      root: { ...validDocument.root, id: "1-root" }
    });
    expect(exportLuau(parsed)).toContain("local _1_root = Instance.new");
    expect(exportLuau(parsed)).toContain("return _1_root");
  });
});
