import { describe, expect, it } from "vitest";
import { createDefaultDocument, createNodeForClass } from "./editor-document";
import { DEFAULT_GAMEPLAY_CAMERA, DEFAULT_SPATIAL3D, createSpatialPart } from "./editor3d";
import { applyApiOperations, createApiDocument, UiApiOperationError, UiApiBatchSchema } from "./api-operations";
import { UiDocumentSchema } from "./schema";
import { createPresetAction } from "./motion-presets";
import { exportRbxmx } from "./rbxmx-export";

describe("API stateless de edição 2D", () => {
  it("cria um documento e aplica um lote de edição consumível pelo exportador", () => {
    const initial = createApiDocument({ name: "Inventory" }, "2d");
    const result = applyApiOperations(initial, [
      { op: "addNode", parentId: initial.root.id, id: "panel", className: "Frame", name: "InventoryPanel" },
      { op: "addNode", parentId: "panel", id: "close", className: "TextButton", name: "Close" },
      { op: "setProperty", nodeId: "close", property: "Text", value: "Fechar" },
      { op: "setMotion", actions: [createPresetAction("close", "tap-pop")] },
      { op: "setInteractions", actions: [{ nodeId: "close", targetId: "panel", kind: "toggleVisible" }] }
    ], "2d");
    expect(result.name).toBe("Inventory");
    expect(result.root.children[0].children[0].properties.Text).toBe("Fechar");
    expect(result.motion?.[0].nodeId).toBe("close");
    expect(result.interactions?.[0].targetId).toBe("panel");
    expect(initial.root.children).toHaveLength(0);
    expect(UiDocumentSchema.safeParse(result).success).toBe(true);
    expect(exportRbxmx(result, "static").xml).toContain("InventoryPanel");
  });
  it("rejeita remoção da raiz, IDs duplicados e movimentos circulares", () => {
    const doc = createDefaultDocument();
    expect(() => applyApiOperations(doc, [{ op: "removeNode", nodeId: doc.root.id }], "2d"))
      .toThrow(UiApiOperationError);
    expect(() => applyApiOperations(doc, [
      { op: "addNode", parentId: doc.root.id, id: "x", className: "Frame" },
      { op: "addNode", parentId: doc.root.id, id: "x", className: "Frame" }
    ], "2d")).toThrow("duplicado");
    const nested = applyApiOperations(doc, [
      { op: "addNode", parentId: doc.root.id, id: "a", className: "Frame" },
      { op: "addNode", parentId: "a", id: "b", className: "Frame" }
    ], "2d");
    expect(() => applyApiOperations(nested, [
      { op: "moveNode", nodeId: "a", targetParentId: "b" }
    ], "2d")).toThrow("circular");
    expect(doc.root.children).toHaveLength(0);
  });
  it("não aceita operações de Parts na engine 2D", () => {
    expect(() => applyApiOperations(createDefaultDocument(), [
      { op: "setSpatial3d", config: DEFAULT_SPATIAL3D }
    ], "2d")).toThrow("exclusiva");
  });
  it("valida o schema estrito para operações externas", () => {
    expect(UiApiBatchSchema.safeParse({ document: createDefaultDocument(), operations: [
      { op: "setProperty", nodeId: "x", property: "Size", value: "invalid", attacker: true }
    ] }).success).toBe(false);
  });
});
describe("API espacial 3D", () => {
  it("cria um SurfaceGui e edita Parts/câmera mantendo IDs", () => {
    const original = createApiDocument({ name: "Terminal" }, "3d");
    expect(original.spatial3d).toEqual(DEFAULT_SPATIAL3D);
    const document = applyApiOperations(original, [
      { op: "addPart", part: createSpatialPart(1) },
      { op: "addNode", partId: "part-1", id: "label1", className: "TextButton" },
      { op: "setProperty", partId: "part-1", nodeId: "label1", property: "Text", value: "Interagir" },
      { op: "setCamera", camera: { ...DEFAULT_GAMEPLAY_CAMERA, enabled: true } }
    ], "3d");
    expect(document.spatialParts?.[0].nodes).toHaveLength(2);
    expect(document.spatialParts?.[0].nodes[1].properties.Text).toBe("Interagir");
    expect(document.gameplayCamera?.enabled).toBe(true);
    expect(UiDocumentSchema.safeParse(document).success).toBe(true);
    expect(exportRbxmx(document, "scripted").xml).toContain("RoforgeSurface.server");
  });
  it("move entre ScreenGui e Part sem perder as propriedades", () => {
    const initial = { ...createDefaultDocument(), spatial3d: DEFAULT_SPATIAL3D };
    const document = applyApiOperations(initial, [
      { op: "addPart", part: createSpatialPart(1) },
      { op: "addNode", parentId: "screen-root", id: "button", className: "TextButton" },
      { op: "moveNode", nodeId: "button", targetPartId: "part-1" }
    ], "3d");
    expect(document.root.children).toHaveLength(0);
    expect(document.spatialParts?.[0].nodes.map(node => node.id)).toContain("button");
  });
});
