import { describe, expect, it } from "vitest";
import { addChild, createDefaultDocument, createNodeForClass } from "./editor-document";
import { UiDocumentSchema } from "./schema";
import { DEFAULT_SPATIAL3D, faceTransform, surfaceDimensions } from "./editor3d";
import { exportRbxmx } from "./rbxmx-export";

function spatialDocument() {
  let document = createDefaultDocument();
  document.name = "Terminal 3D";
  document.root.name = "TerminalOriginal";
  document = addChild(document, document.root.id, {
    ...createNodeForClass("Frame", "panel-3d"), name: "Body",
    children: [{ ...createNodeForClass("TextButton", "button-3d"), name: "Interagir", properties: {
      ...createNodeForClass("TextButton", "dummy").properties, Text: "Abrir painel"
    }, children: [] }]
  });
  document.spatial3d = { ...DEFAULT_SPATIAL3D };
  document.interactions = [{ nodeId: "button-3d", targetId: "panel-3d", kind: "toggleVisible" }];
  return document;
}

describe("Editor3D surface document", () => {
  it("preserves the ScreenGui source schema and computes all face dimensions", () => {
    const doc = spatialDocument();
    expect(UiDocumentSchema.safeParse(doc).success).toBe(true);
    expect(doc.root.className).toBe("ScreenGui");
    expect(surfaceDimensions(doc.spatial3d!)).toMatchObject({ width: 960, height: 540 });
    const side = { ...doc.spatial3d!, face: "Right" as const };
    expect(surfaceDimensions(side)).toMatchObject({ width: 40, height: 540 });
    const top = { ...doc.spatial3d!, face: "Top" as const };
    expect(surfaceDimensions(top)).toMatchObject({ width: 960, height: 40 });
    expect(faceTransform(side, 40)).toContain("rotateY(90deg)");
    expect(faceTransform(top, 40)).toContain("rotateX(-90deg)");
  });

  it("rejects malformed/oversized spatial payloads without changing old 2D documents", () => {
    const original = createDefaultDocument();
    expect(UiDocumentSchema.safeParse(original).success).toBe(true);
    const doc = spatialDocument();
    expect(UiDocumentSchema.safeParse({ ...doc, spatial3d: { ...doc.spatial3d!, face: "Diagonal" } }).success).toBe(false);
    expect(UiDocumentSchema.safeParse({ ...doc, spatial3d: { ...doc.spatial3d!, size: { x: 512, y: 6, z: 1 } } }).success).toBe(false);
    expect(UiDocumentSchema.safeParse({ ...doc, spatial3d: { ...doc.spatial3d!, partName: "\nprint('attack')" } }).success).toBe(false);
    expect(UiDocumentSchema.safeParse({ ...doc, spatial3d: { ...doc.spatial3d!, pixelsPerStud: -8 } }).success).toBe(false);
    expect(UiDocumentSchema.safeParse({ ...doc, spatial3d: { ...doc.spatial3d!, unknownProperty: true } }).success).toBe(false);
  });

  it("exports a real editable Part/SurfaceGui and original ScreenGui only in static mode", () => {
    const result = exportRbxmx(spatialDocument(), "static");
    expect(result.xml).toContain('<Item class="Part"');
    expect(result.xml).toContain('<Item class="SurfaceGui"');
    expect(result.xml).toContain('<Item class="ScreenGui"');
    expect(result.xml).toContain('<token name="Face">5</token>');
    expect(result.xml).toContain('<token name="SizingMode">1</token>');
    expect(result.xml).toContain('<Vector3 name="size"><X>12</X><Y>6.75</Y><Z>0.5</Z></Vector3>');
    expect(result.xml).toContain('<CoordinateFrame name="CFrame">');
    expect(result.xml).toContain("StarterGui");
    expect(result.xml).toContain("Workspace");
    expect(result.files.find((file) => file.className === "Part")?.destination).toBe("Workspace");
    expect(result.files.find((file) => file.className === "ScreenGui")?.destination).toBe("StarterGui");
    const installer = result.files.find((file) => file.path.includes("StudioPlugin"));
    expect(installer?.source).toContain('plugin:CreateToolbar("Roforge Editor3D")');
    expect(installer?.source).toContain('local sourceName = "TerminalOriginal"');
    expect(installer?.source).toContain('local targetName = "PanelPart"');
    const runtime = result.files.find((file) => file.path === "StarterPlayerScripts/RoforgeUI.client");
    expect(runtime?.source).toContain('nativeSurface.Enabled = false');
    expect(runtime?.source).toContain('source.Enabled = false');
    expect(runtime?.source).toContain('playerGui.ChildAdded:Connect');
    expect(runtime?.source).toContain('surface.ResetOnSpawn = false');
    expect(runtime?.source).toContain('SurfaceController).bind(source, surface, bindControllers)');
    expect(runtime?.source).toContain("surface.Adornee = part");
    expect(result.files.find((file) => file.path.endsWith("/SurfaceController"))?.source).toContain("source.DescendantAdded");
    expect(result.xml).toContain("Interagir");
    expect(result.xml).toContain("GameUIController");
  });

  it("emits only Lua builders for scripted 3D: no native Part, ScreenGui or SurfaceGui", () => {
    const result = exportRbxmx(spatialDocument(), "scripted");
    expect(result.xml).not.toContain('<Item class="ScreenGui"');
    expect(result.xml).not.toContain('<Item class="SurfaceGui"');
    expect(result.xml).not.toContain('<Item class="Part"');
    expect(result.files.some((file) => ["ScreenGui", "Part", "SurfaceGui"].includes(file.className))).toBe(false);
    expect(result.files.some((file) => file.path.includes("StudioPlugin"))).toBe(false);
    const factory = result.files.find((file) => file.path.endsWith("/PanelFactory"));
    expect(factory?.source).toContain('Instance.new("SurfaceGui")');
    expect(factory?.source).not.toContain('Instance.new("ScreenGui")');
    expect(factory?.source).toContain("Interagir");
    const server = result.files.find((file) => file.path === "ServerScriptService/RoforgeSurface.server");
    expect(server?.source).toContain('Instance.new("Part")');
    expect(server?.source).toContain('part.CFrame = CFrame.new(0, 4, 0)');
    const client = result.files.find((file) => file.path === "StarterPlayerScripts/RoforgeUI.client");
    expect(client?.source).toContain('surface.Adornee = part');
    expect(client?.source).toContain('Workspace:WaitForChild("RoforgeWorld")');
    expect(result.xml).toContain("ServerScriptService");
  });

  it("keeps original 2D export behavior when spatial configuration is absent", () => {
    const original = createDefaultDocument();
    const staticResult = exportRbxmx(original, "static");
    const scriptedResult = exportRbxmx(original, "scripted");
    expect(staticResult.xml).toContain('<Item class="ScreenGui"');
    expect(staticResult.xml).not.toContain('<Item class="Part"');
    expect(staticResult.files.find((file) => file.className === "ScreenGui")?.destination).toBe("ReplicatedStorage");
    expect(scriptedResult.files.find((file) => file.path.endsWith("/PanelFactory"))?.source).toContain('Instance.new("ScreenGui")');
    expect(scriptedResult.xml).not.toContain("RoforgeSurface.server");
  });
});
