import { describe, expect, it } from "vitest";
import { UiDocumentSchema } from "./schema";
import { addChild, createDefaultDocument, createNodeForClass } from "./editor-document";
import { compiledGraphicStrokes, strokeDashArray } from "./graphic-strokes";
import { planGraphicCompilation } from "./graphic-capabilities";
import { exportRbxmx } from "./rbxmx-export";
import { exportLuau } from "./luau-export";
import { UiApiOperationSchema, applyApiOperations } from "./api-operations";
import { getComponentProperties } from "@/lib/registry/components";

function styledDocument(style: "solid" | "dashed" | "dotted" = "dashed") {
  const document = createDefaultDocument();
  const frame = createNodeForClass("Frame", "graphic-frame");
  return addChild(document, document.root.id, {
    ...frame, name: "Painel gráfico",
    editorData: { graphicStroke: { style, color: "#eaffcc", width: 3, dash: 12, gap: 6 } }
  });
}

describe("Editor2D native-first graphics compiler", () => {
  it("validates non-destructive graphic styles without introducing Roblox pseudo-properties", () => {
    const parsed = UiDocumentSchema.parse(styledDocument());
    const frame = parsed.root.children[0];
    expect(frame.editorData?.graphicStroke?.style).toBe("dashed");
    expect(frame.properties).not.toHaveProperty("dash");
    expect(compiledGraphicStrokes(parsed.root)).toHaveLength(1);
    expect(planGraphicCompilation(frame)).toEqual([{
      feature: "stroke", strategy: "procedural", target: "Frame + Luau responsivo"
    }]);
    expect(UiDocumentSchema.safeParse({
      ...parsed,
      root: { ...parsed.root, children: [{ ...frame, editorData: {
        graphicStroke: { style: "dashed", color: "#ffffff", width: 2, dash: -1, gap: 6 }
      } }] }
    }).success).toBe(false);
  });

  it("renders dots and dashes as independent vector stroke patterns", () => {
    expect(strokeDashArray("dashed", 3, 12, 6)).toBe("12 6");
    expect(strokeDashArray("dotted", 3, 12, 6)).toBe("0.01 6");
    expect(strokeDashArray("solid", 3, 12, 6)).toBeUndefined();
  });

  it("compiles a solid graphic stroke to actual UIStroke instead of an image", () => {
    const document = styledDocument("solid");
    const xml = exportRbxmx(document, "static").xml;
    const luau = exportLuau(document);
    expect(xml).toContain("__RoforgeGraphicStroke");
    expect(xml).toContain('<Item class="UIStroke"');
    expect(luau).toContain('Instance.new("UIStroke")');
    expect(xml).not.toContain("graphicStroke.png");
  });

  it("keeps dotted/dashed button geometry dynamic and native via one shared controller", () => {
    const document = styledDocument("dotted");
    const result = exportRbxmx(document, "static");
    const controller = result.files.find(file => file.path.endsWith("/GraphicStrokeController"))?.source;
    const config = result.files.find(file => file.path.endsWith("/GraphicStrokeConfig"))?.source;
    expect(controller).toContain('GetPropertyChangedSignal("AbsoluteSize")');
    expect(controller).toContain("GraphicStrokeController.bind");
    expect(config).toContain('style = "dotted"');
    expect(config).toContain("graphic-frame");
    expect(result.files.find(file => file.path === "StarterPlayerScripts/RoforgeUI.client")?.source)
      .toContain("GraphicStrokeController");
    // The runtime source embeds the marker string, but there is no UIStroke item for patterns.\n    expect(result.xml).not.toContain('<Item class="UIStroke"');
  });

  it("exposes validated API operations for authoring styles", () => {
    const op = UiApiOperationSchema.parse({
      op: "setGraphicStroke", nodeId: "graphic-frame",
      stroke: { style: "dashed", color: "#123456", width: 3, dash: 15, gap: 5 }
    });
    const doc = applyApiOperations(styledDocument(), [op], "2d");
    expect(doc.root.children[0].editorData?.graphicStroke?.dash).toBe(15);
    const removed = applyApiOperations(doc, [{ op: "removeGraphicStroke", nodeId: "graphic-frame" }], "2d");
    expect(removed.root.children[0].editorData?.graphicStroke).toBeUndefined();
  });

  it("includes accurate documented UIBlur properties, without inventing a blur radius", () => {
    const names = getComponentProperties("UIBlur").map(property => property.name);
    expect(names).toEqual(expect.arrayContaining(["Color", "Enabled", "Strength", "Transparency"]));
    expect(names).not.toContain("BlurRadius");
  });
});
