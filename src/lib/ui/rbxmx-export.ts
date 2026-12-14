import type { UiDocument, UiNode, UiMotionAction, UiResponsiveRule, UiSpatial3D, UiSpatialPart, UiGameplayCamera } from "./schema";
import { surfaceDimensions, spatialWorldPosition } from "./editor3d";
import { cameraControllerSource, spatialCameraConfigSource, spatialCompositeServerSource, spatialStaticRigSource } from "./spatial-camera-source";
import { surfaceControllerSource } from "./surface-controller-source";
import { studioSyncSource } from "./studio-sync-source";
import { motionControllerSource } from "./motion-controller-source";
import { responsiveControllerSource } from "./responsive-controller-source";
import { gameUiControllerSource } from "./game-ui-controller-source";
import type { UiInteractionAction } from "./schema";
import type { RobloxPropertyValue } from "./roblox-values";
import { exportLuau } from "./luau-export";
import { robloxEnumToken } from "./roblox-enums";
import { studioProperties } from "./roblox-appearance";
import { studioParityConfig, studioParityPluginSource } from "./studio-parity-source";
import { components } from "@/lib/registry/components";
import { UiDocumentSchema } from "./schema";

export type RbxmxExportMode = "static" | "scripted";
export type RbxmxFile = { path: string; className: "ModuleScript" | "LocalScript" | "Script" | "ScreenGui" | "SurfaceGui" | "Part" | "Folder" | "StringValue"; destination: string; source?: string; content?: string };
export type RbxmxExportResult = { xml: string; files: RbxmxFile[]; warnings: string[] };

type Item = { className: string; name: string; properties?: Record<string, RobloxPropertyValue>; source?: string; children?: Item[]; rawProperties?: string };

function xml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&apos;")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "");
}
function xmlValue(tag: string, name: string, value: string): string {
  return '<' + tag + ' name="' + xml(name) + '">' + value + '</' + tag + '>';
}

// Enum token values are sourced from the Roblox API dump. Unknown enum members
// remain in EnumConfig for the runtime fallback; they are never guessed.
function propertyXml(name: string, value: RobloxPropertyValue): string {
  if (typeof value === "string") {
    if (["Image", "Video", "SoundId"].includes(name)) {
      return xmlValue("Content", name, value ? "<url>" + xml(value) + "</url>" : "<null></null>");
    }
    return xmlValue("string", name, xml(value));
  }
  if (typeof value === "boolean") return xmlValue("bool", name, String(value));
  if (typeof value === "number") {
    const integerProperties = new Set(["ZIndex", "LayoutOrder", "DisplayOrder", "BorderSizePixel", "ScrollBarThickness", "MaxVisibleGraphemes"]);
    return xmlValue(integerProperties.has(name) ? "int" : "float", name, String(value));
  }
  switch (value.type) {
    case "UDim":
      return xmlValue("UDim", name, "<S>" + value.scale + "</S><O>" + Math.round(value.offset) + "</O>");
    case "UDim2":
      return xmlValue("UDim2", name, "<XS>" + value.x.scale + "</XS><XO>" + Math.round(value.x.offset) +
        "</XO><YS>" + value.y.scale + "</YS><YO>" + Math.round(value.y.offset) + "</YO>");
    case "Vector2":
      return xmlValue("Vector2", name, "<X>" + value.x + "</X><Y>" + value.y + "</Y>");
    case "Rect":
      return xmlValue("Rect2D", name, "<min><X>" + value.min.x + "</X><Y>" + value.min.y + "</Y></min><max><X>" + value.max.x + "</X><Y>" + value.max.y + "</Y></max>");
    case "Color3":
      return xmlValue("Color3", name, "<R>" + value.r + "</R><G>" + value.g + "</G><B>" + value.b + "</B>");
    case "NumberSequence":
      return xmlValue("NumberSequence", name, value.keypoints.map((point) =>
        [point.time, point.value, point.envelope].join(" ")).join(" ") + " ");
    case "ColorSequence":
      return xmlValue("ColorSequence", name, value.keypoints.map((point) =>
        [point.time, point.color.r, point.color.g, point.color.b, 0].join(" ")).join(" ") + " ");
    case "EnumItem": {
      const token = robloxEnumToken(value.enumType, value.value);
      return token === undefined ? "" : xmlValue("token", name, String(token));
    }
  }
}
function itemXml(item: Item, serial: { next: number }): string {
  const reference = "RBX" + serial.next++;
  const props = [
    xmlValue("string", "Name", xml(item.name)),
    ...(item.source !== undefined ? [xmlValue("ProtectedString", "Source", xml(item.source))] : []),
    ...(item.rawProperties ? [item.rawProperties] : []),
    ...Object.entries(item.properties ?? {}).filter(([name]) => /^[A-Za-z][A-Za-z0-9]*$/.test(name) && name !== "Name" && name !== "Parent")
      .map(([name, value]) => propertyXml(name, value))
  ].join("");
  return '<Item class="' + xml(item.className) + '" referent="' + reference + '"><Properties>' + props + "</Properties>" +
    (item.children ?? []).map((child) => itemXml(child, serial)).join("") + "</Item>";
}
function folder(name: string, children: Item[] = []): Item {
  return { className: "Folder", name, children };
}
function moduleScript(name: string, source: string): Item {
  return { className: "ModuleScript", name, source };
}
function flatten(root: UiNode): UiNode[] {
  return [root, ...root.children.flatMap(flatten)];
}
function hasPublishedImage(node: UiNode): boolean {
  return typeof node.properties.Image === "string" && /^rbxassetid:\/\/[1-9][0-9]*$/.test(node.properties.Image);
}
function assetWarnings(root: UiNode): string[] {
  return flatten(root)
    .filter((node) => (node.editorData?.vectorShape || node.editorData?.uploadedImage) && !hasPublishedImage(node))
    .map((node) => "Asset externo pendente: " + node.name + " (" + node.id + "); publique a imagem no Studio e defina Image = rbxassetid://ID.");
}
function uiItem(node: UiNode): Item {
  const children = node.editorData?.vectorShape ?
    node.children.filter((child) => child.className !== "UICorner" && child.className !== "UIShadow") : node.children;
  const properties = studioProperties(node);
  if ((node.editorData?.vectorShape || node.editorData?.uploadedImage) && !hasPublishedImage(node)) delete properties.Image;
  return { className: node.className, name: node.name, properties, children: children.map(uiItem) };
}
function safePathSegment(value: string): string {
  return value.normalize("NFKD").replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 64) || "Panel";
}
function luaString(value: string): string {
  return '"' + value.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\r/g, "\\r").replace(/\n/g, "\\n") + '"';
}
function motionConfig(actions: UiMotionAction[]): string {
  return "return {\n" + actions.map((action) =>
    "  { nodeId = " + luaString(action.nodeId) + ", trigger = " + luaString(action.trigger) +
    ", property = " + luaString(action.property) + ", value = " + action.value +
    ", duration = " + action.duration + ", soundId = " + luaString(action.soundId ?? "") +
    ", volume = " + (action.volume ?? 0.5) +
    ", easing = " + luaString(action.easing ?? "Quad") +
    ", direction = " + luaString(action.direction ?? "Out") +
    ", delay = " + (action.delay ?? 0) +
    ", mode = " + luaString(action.mode ?? "keyframes") +
    ", preset = " + luaString(action.preset ?? "") +
    ", repeat = " + Boolean(action.repeat) +
    ", settings = { " + Object.entries(action.settings ?? {}).map(([key, value]) =>
      key + " = " + (typeof value === "string" ? luaString(value) : value)).join(", ") + " }" +
    (action.keyframes ? ", keyframes = {" + action.keyframes.map((frame) =>
      "{ time = " + frame.time + ", value = " + frame.value + " }").join(", ") + "}" : "") +
    " },"
  ).join("\n") + "\n}\n";
}
function responsiveConfig(rules: UiResponsiveRule[]): string {
  function propertyValue(name: string, value: unknown): string {
    if (typeof value === "boolean") return String(value);
    if (typeof value === "object" && value !== null && "type" in value && value.type === "Vector2") {
      const v = value as unknown as { x: number; y: number };
      return "Vector2.new(" + v.x + ", " + v.y + ")";
    }
    if (typeof value === "object" && value !== null && "type" in value && value.type === "UDim2") {
      const v = value as unknown as { x: { scale: number; offset: number }; y: { scale: number; offset: number } };
      return "UDim2.new(" + v.x.scale + ", " + v.x.offset + ", " + v.y.scale + ", " + v.y.offset + ")";
    }
    throw new Error("Propriedade responsiva não suportada: " + name);
  }
  return "return {\n" + rules.map((rule) =>
    "  { nodeId = " + luaString(rule.nodeId) +
    ", minWidth = " + rule.minWidth + ", maxWidth = " + rule.maxWidth +
    ", orientation = " + luaString(rule.orientation) +
    ", properties = { " + Object.entries(rule.properties)
      .map(([name, value]) => name + " = " + propertyValue(name, value)).join(", ") + " } },"
  ).join("\n") + "\n}\n";
}

function gameUiConfig(actions: UiInteractionAction[]): string {
  return "return {\n" + actions.map((action) =>
    "  { nodeId = " + luaString(action.nodeId) +
    ", targetId = " + luaString(action.targetId) +
    ", kind = " + luaString(action.kind) +
    (action.kind === "setText" ? ", text = " + luaString(action.text ?? "") : "") +
    " },"
  ).join("\n") + "\n}\n";
}

function enumPatches(root: UiNode, skipRoot = false): string {
  const entries: string[] = [];
  for (const node of flatten(root)) {
    if (skipRoot && node === root) continue;
    for (const [property, value] of Object.entries(node.properties)) {
      if (typeof value === "object" && value.type === "EnumItem") {
        entries.push("  { " + luaString(node.id) + ", " + luaString(property) +
          ", " + luaString(value.enumType) + ", " + luaString(value.value) + " },");
      }
    }
  }
  return "return {\n" + entries.join("\n") + "\n}\n";
}
const propertyController = String.raw`local Patch = {}
function Patch.apply(gui, patches)
    local nodes = {}
    for _, node in ipairs(gui:GetDescendants()) do
        local id = node:GetAttribute("RoforgeNodeId")
        if id then nodes[id] = node end
    end
    nodes[gui:GetAttribute("RoforgeNodeId")] = gui
    for _, patch in ipairs(patches) do
        local target = nodes[patch[1]]
        local enumType = Enum[patch[3]]
        if target and enumType and enumType[patch[4]] then
            target[patch[2]] = enumType[patch[4]]
        end
    end
end
return Patch
`;
function attrIdProperty(id: string): string {
  // Keep a standard child StringValue: native AttributesSerialize uses an opaque binary format.
  return id;
}
function addIdAttributes(node: Item, source: UiNode): void {
  // Node identifiers are stored as a dedicated StringValue child to avoid relying
  // on opaque AttributesSerialize binary encoding.
  node.children = node.children ?? [];
  node.children.push({ className: "StringValue", name: "__RoforgeId", properties: { Value: attrIdProperty(source.id) } });
  if (source.editorData?.vectorShape) {
    node.children.push({ className: "StringValue", name: "__RoforgeVectorShape", properties: { Value: JSON.stringify(source.editorData.vectorShape) } });
  }
  let index = 0;
  for (const child of source.children) {
    if (source.editorData?.vectorShape && ["UICorner", "UIShadow"].includes(child.className)) continue;
    addIdAttributes(node.children[index], child);
    index += 1;
  }
}
const runtimeSupport = String.raw`local Support = {}
function Support.attachIds(gui)
    local function visit(node)
        local marker = node:FindFirstChild("__RoforgeId")
        if marker and marker:IsA("StringValue") then
            node:SetAttribute("RoforgeNodeId", marker.Value)
            marker:Destroy()
        end
        for _, child in ipairs(node:GetChildren()) do visit(child) end
    end
    visit(gui)
end
return Support
`;
function clientSource(mode: RbxmxExportMode, panelName: string, spatial?: UiSpatial3D,
  parts: UiSpatialPart[] = [], camera?: UiGameplayCamera): string {
  if (!spatial && parts.length) {
    const lines = [
      'local ReplicatedStorage = game:GetService("ReplicatedStorage")',
      'local Players = game:GetService("Players")',
      'local Workspace = game:GetService("Workspace")',
      'local package = ReplicatedStorage:WaitForChild("RoforgeUI")',
      'local playerGui = Players.LocalPlayer:WaitForChild("PlayerGui")',
      mode === "static" ?
        'local gui = package.Panels:WaitForChild(' + luaString(panelName) + '):Clone()' :
        'local gui = require(package.Modules.PanelFactory)()',
      'gui.Parent = playerGui',
      'require(package.Modules.RuntimeSupport).attachIds(gui)',
      'require(package.Modules.EnumProperties).apply(gui, require(package.Modules.EnumConfig))',
      'require(package.Modules.ResponsiveController).bind(gui, require(package.Modules.ResponsiveConfig))',
      'require(package.Modules.MotionController).bind(gui, require(package.Modules.MotionConfig))',
      'require(package.Modules.GameUIController).bind(gui, require(package.Modules.GameUIConfig))'
    ];
    for (const part of parts) {
      lines.push(
        'do',
        '    local part = Workspace:WaitForChild(' + luaString("RoforgeHybrid_"+safePathSegment(panelName)) + '):WaitForChild(' + luaString(part.name) + ')',
        mode === "static" ?
          '    local native = part:WaitForChild("SurfaceGui"); native.Enabled = false; local surface = native:Clone()' :
          '    local surface = require(package.Modules:WaitForChild(' + luaString("SpatialFactory_"+safePathSegment(part.id)) + '))()',
        '    surface.Adornee = part',
        '    surface.Enabled = true',
        '    surface.ResetOnSpawn = false',
        '    surface.Parent = playerGui',
        '    require(package.Modules.RuntimeSupport).attachIds(surface)',
        '    require(package.Modules.EnumProperties).apply(surface, require(package.Modules.EnumConfig))',
        '    require(package.Modules.ResponsiveController).bind(surface, require(package.Modules.ResponsiveConfig))',
        '    require(package.Modules.MotionController).bind(surface, require(package.Modules.MotionConfig))',
        '    require(package.Modules.GameUIController).bind(surface, require(package.Modules.GameUIConfig))',
        'end'
      );
    }
    return lines.join("\n") + "\n";
  }
  if (spatial) {
    const cameraLines = camera?.enabled ? [
      'local cameraRig = require(package.Modules.CameraController)',
      'local cameraConfig = require(package.Modules.CameraConfig)',
      'local Input = game:GetService("UserInputService")',
      'local prompt = part:WaitForChild("RoforgeInteract")',
      'local closeCamera = nil',
      'prompt.Triggered:Connect(function()',
      '    if closeCamera then closeCamera(); closeCamera = nil',
      '    else closeCamera = cameraRig.Open(cameraConfig, part.Position) end',
      'end)',
      'Input.InputBegan:Connect(function(input, processed)',
      '    if input.KeyCode == Enum.KeyCode.Escape and closeCamera then closeCamera(); closeCamera = nil end',
      'end)',
      'Players.LocalPlayer.CharacterRemoving:Connect(function()',
      '    if closeCamera then closeCamera(); closeCamera = nil end',
      'end)'
    ] : [];
    const staticExtras = parts.flatMap(p => [
      'do',
      '    local childPart = part:WaitForChild(' + luaString(p.name) + ')',
      '    local native = childPart:WaitForChild("SurfaceGui")',
      '    native.Enabled = false',
      '    local source = playerGui:WaitForChild(' + luaString(p.name + "UI") + ')',
      '    source.Enabled = false',
      '    local surface = native:Clone()',
      '    surface.Adornee = childPart',
      '    surface.ResetOnSpawn = false',
      '    surface.Parent = playerGui',
      '    require(package.Modules.RuntimeSupport).attachIds(source)',
      '    require(package.Modules.RuntimeSupport).attachIds(surface)',
      '    local cleanups = {}',
      '    local function rebind()',
      '        for _, cleanup in ipairs(cleanups) do cleanup() end',
      '        table.clear(cleanups)',
      '        require(package.Modules.EnumProperties).apply(surface, require(package.Modules.EnumConfig))',
      '        table.insert(cleanups, require(package.Modules.ResponsiveController).bind(surface, require(package.Modules.ResponsiveConfig)))',
      '        table.insert(cleanups, require(package.Modules.MotionController).bind(surface, require(package.Modules.MotionConfig)))',
      '        table.insert(cleanups, require(package.Modules.GameUIController).bind(surface, require(package.Modules.GameUIConfig)))',
      '    end',
      '    local stop = require(package.Modules.SurfaceController).bind(source, surface, rebind)',
      '    surface.Destroying:Connect(function()',
      '        stop()',
      '        for _, cleanup in ipairs(cleanups) do cleanup() end',
      '    end)',
      'end'
    ]);
    const scriptedExtras = parts.flatMap(p => [
      'do',
      '    local childPart = part:WaitForChild(' + luaString(p.name) + ')',
      '    local surface = require(package.Modules:WaitForChild(' + luaString('SpatialFactory_' + safePathSegment(p.id)) + '))()',
      '    surface.Adornee = childPart',
      '    surface.ResetOnSpawn = false',
      '    surface.Parent = playerGui',
      '    require(package.Modules.EnumProperties).apply(surface, require(package.Modules.EnumConfig))',
      '    require(package.Modules.ResponsiveController).bind(surface, require(package.Modules.ResponsiveConfig))',
      '    require(package.Modules.MotionController).bind(surface, require(package.Modules.MotionConfig))',
      '    require(package.Modules.GameUIController).bind(surface, require(package.Modules.GameUIConfig))',
      'end'
    ]);

    const common = [
      'local ReplicatedStorage = game:GetService("ReplicatedStorage")',
      'local Players = game:GetService("Players")',
      'local Workspace = game:GetService("Workspace")',
      'local package = ReplicatedStorage:WaitForChild("RoforgeUI")',
      'local playerGui = Players.LocalPlayer:WaitForChild("PlayerGui")'
    ];
    if (mode === "static") {
      return [...common,
        'local part = Workspace:WaitForChild(' + luaString(spatial.partName) + ')',
        'local nativeSurface = part:WaitForChild("SurfaceGui")',
        'nativeSurface.Enabled = false',
        'local activeCleanup = nil',
        'local function mount(source)',
        '    if activeCleanup then activeCleanup(); activeCleanup = nil end',
        '    source.Enabled = false',
        '    local surface = nativeSurface:Clone()',
        '    surface.Adornee = part',
        '    surface.ResetOnSpawn = false',
        '    surface.Parent = playerGui',
        '    require(package.Modules.RuntimeSupport).attachIds(source)',
        '    require(package.Modules.RuntimeSupport).attachIds(surface)',
        '    local cleanups = {}',
        '    local function bindControllers()',
        '        for _, cleanup in ipairs(cleanups) do cleanup() end',
        '        table.clear(cleanups)',
        '        require(package.Modules.EnumProperties).apply(surface, require(package.Modules.EnumConfig))',
        '        table.insert(cleanups, require(package.Modules.ResponsiveController).bind(surface, require(package.Modules.ResponsiveConfig)))',
        '        table.insert(cleanups, require(package.Modules.MotionController).bind(surface, require(package.Modules.MotionConfig)))',
        '        table.insert(cleanups, require(package.Modules.GameUIController).bind(surface, require(package.Modules.GameUIConfig)))',
        '    end',
        '    local disconnectSync = require(package.Modules.SurfaceController).bind(source, surface, bindControllers)',
        '    local disposed = false',
        '    local function cleanup()',
        '        if disposed then return end',
        '        disposed = true',
        '        disconnectSync()',
        '        for _, callback in ipairs(cleanups) do callback() end',
        '        table.clear(cleanups)',
        '    end',
        '    surface.Destroying:Connect(cleanup)',
        '    activeCleanup = function()',
        '        cleanup()',
        '        if surface.Parent then surface:Destroy() end',
        '    end',
        'end',
        'mount(playerGui:WaitForChild(' + luaString(panelName) + '))',
        'playerGui.ChildAdded:Connect(function(child)',
        '    if child:IsA("ScreenGui") and child.Name == ' + luaString(panelName) + ' then mount(child) end',
        'end)',
        ...staticExtras,
        ...cameraLines
      ].join("\n") + "\n";
    }
    return [...common,
      'local part = Workspace:WaitForChild("RoforgeWorld"):WaitForChild(' + luaString(spatial.partName) + ')',
      'local surface = require(package.Modules.PanelFactory)()',
      'surface.Adornee = part',
      'surface.ResetOnSpawn = false',
      'surface.Parent = playerGui',
      'require(package.Modules.EnumProperties).apply(surface, require(package.Modules.EnumConfig))',
      'require(package.Modules.ResponsiveController).bind(surface, require(package.Modules.ResponsiveConfig))',
      'require(package.Modules.MotionController).bind(surface, require(package.Modules.MotionConfig))',
      'require(package.Modules.GameUIController).bind(surface, require(package.Modules.GameUIConfig))',
      ...scriptedExtras,
      ...cameraLines
    ].join("\n") + "\n";
  }
  const selection = mode === "static" ?
    'local gui = package.Panels:WaitForChild(' + luaString(panelName) + '):Clone()' :
    'local gui = require(package.Modules.PanelFactory)()';
  return [
    'local ReplicatedStorage = game:GetService("ReplicatedStorage")',
    'local Players = game:GetService("Players")',
    'local package = ReplicatedStorage:WaitForChild("RoforgeUI")',
    selection,
    'gui.Parent = Players.LocalPlayer:WaitForChild("PlayerGui")',
    'require(package.Modules.RuntimeSupport).attachIds(gui)',
    'require(package.Modules.EnumProperties).apply(gui, require(package.Modules.EnumConfig))',
    'require(package.Modules.ResponsiveController).bind(gui, require(package.Modules.ResponsiveConfig))',
    'require(package.Modules.MotionController).bind(gui, require(package.Modules.MotionConfig))',
    'require(package.Modules.GameUIController).bind(gui, require(package.Modules.GameUIConfig))'
  ].join("\n") + "\n";
}
function vector3Xml(name: string, v: { x: number; y: number; z: number }): string {
  return xmlValue("Vector3", name, "<X>" + v.x + "</X><Y>" + v.y + "</Y><Z>" + v.z + "</Z>");
}
function cframeXml(config: UiSpatial3D): string {
  const { x, y, z } = config.rotation;
  const rx = x * Math.PI / 180, ry = y * Math.PI / 180, rz = z * Math.PI / 180;
  const [sx, cx, sy, cy, sz, cz] = [Math.sin(rx), Math.cos(rx), Math.sin(ry), Math.cos(ry), Math.sin(rz), Math.cos(rz)];
  const matrix = [
    cy * cz, -cy * sz, sy,
    sx * sy * cz + cx * sz, -sx * sy * sz + cx * cz, -sx * cy,
    -cx * sy * cz + sx * sz, cx * sy * sz + sx * cz, cx * cy
  ];
  const names = ["R00", "R01", "R02", "R10", "R11", "R12", "R20", "R21", "R22"];
  const position = config.position;
  return xmlValue("CoordinateFrame", "CFrame",
    "<X>" + position.x + "</X><Y>" + position.y + "</Y><Z>" + position.z + "</Z>" +
    matrix.map((value, index) => "<" + names[index] + ">" + (Math.abs(value) < 1e-12 ? 0 : value) + "</" + names[index] + ">").join(""));
}
function surfaceProperties(config: UiSpatial3D): Record<string, RobloxPropertyValue> {
  return {
    Face: { type: "EnumItem", enumType: "NormalId", value: config.face },
    SizingMode: { type: "EnumItem", enumType: "SurfaceGuiSizingMode", value: "PixelsPerStud" },
    PixelsPerStud: config.pixelsPerStud,
    AlwaysOnTop: config.alwaysOnTop,
    LightInfluence: config.lightInfluence,
    Enabled: true
  };
}
function surfaceItem(root: UiNode, config: UiSpatial3D): Item {
  const item = uiItem(root);
  item.className = "SurfaceGui";
  item.name = "SurfaceGui";
  item.properties = surfaceProperties(config);
  addIdAttributes(item, root);
  return item;
}
function partItem(root: UiNode, config: UiSpatial3D): Item {
  return {
    className: "Part", name: config.partName,
    properties: {
      Anchored: config.anchored, CanCollide: config.canCollide,
      Transparency: config.transparency,
      Color: { type: "Color3", r: 0.16, g: 0.23, b: 0.2 }
    },
    rawProperties: vector3Xml("size", config.size) + cframeXml(config),
    children: [surfaceItem(root, config)]
  };
}
function spatialPartServerSource(config: UiSpatial3D): string {
  return [
    '-- Generated native Workspace Part. Runs on the server after installation.',
    'local Workspace = game:GetService("Workspace")',
    'local folder = Workspace:FindFirstChild("RoforgeWorld")',
    'if not folder then folder = Instance.new("Folder"); folder.Name = "RoforgeWorld"; folder.Parent = Workspace end',
    'if folder:FindFirstChild(' + luaString(config.partName) + ') then return end',
    'local part = Instance.new("Part")',
    'part.Name = ' + luaString(config.partName),
    'part.Size = Vector3.new(' + [config.size.x, config.size.y, config.size.z].join(", ") + ')',
    'part.CFrame = CFrame.new(' + [config.position.x, config.position.y, config.position.z].join(", ") + ')' +
      ' * CFrame.Angles(' + [config.rotation.x, config.rotation.y, config.rotation.z].map((v) => 'math.rad(' + v + ')').join(", ") + ')',
    'part.Anchored = ' + config.anchored,
    'part.CanCollide = ' + config.canCollide,
    'part.Transparency = ' + config.transparency,
    'part.Color = Color3.fromRGB(41, 59, 51)',
    'part.Parent = folder'
  ].join("\n") + "\n";
}


function secondaryRoot(part: UiSpatialPart): UiNode {
  return {
    id: "spatial-root-" + part.id,
    className: "ScreenGui", name: part.name + "UI",
    properties: { Enabled: true, ResetOnSpawn: false },
    children: part.nodes
  };
}

function secondarySurfaceConfig(part: UiSpatialPart): UiSpatial3D {
  const { name, position, rotation, size, face, pixelsPerStud, anchored, canCollide,
    transparency, alwaysOnTop, lightInfluence } = part;
  return { partName: name, position, rotation, size, face, pixelsPerStud, anchored,
    canCollide, transparency, alwaysOnTop, lightInfluence };
}

function rotationMatrix(rotation: { x: number; y: number; z: number }): number[] {
  const rx = rotation.x * Math.PI / 180, ry = rotation.y * Math.PI / 180, rz = rotation.z * Math.PI / 180;
  const [sx,cx,sy,cy,sz,cz] = [Math.sin(rx),Math.cos(rx),Math.sin(ry),Math.cos(ry),Math.sin(rz),Math.cos(rz)];
  return [cy*cz,-cy*sz,sy, sx*sy*cz+cx*sz,-sx*sy*sz+cx*cz,-sx*cy,
    -cx*sy*cz+sx*sz,cx*sy*sz+sx*cz,cx*cy];
}

function secondaryCframeXml(primary: UiSpatial3D, part: UiSpatialPart): string {
  const primaryMatrix = rotationMatrix(primary.rotation);
  const partMatrix = rotationMatrix(part.rotation);
  const merged = Array.from({length:9}, (_,i) => {
    const row = Math.floor(i / 3), col = i % 3;
    return [0,1,2].reduce((sum,k) => sum + primaryMatrix[row*3+k]*partMatrix[k*3+col],0);
  });
  const position = spatialWorldPosition(primary, part);
  const names = ["R00","R01","R02","R10","R11","R12","R20","R21","R22"];
  return xmlValue("CoordinateFrame", "CFrame",
    "<X>"+position.x+"</X><Y>"+position.y+"</Y><Z>"+position.z+"</Z>"+
    merged.map((v,i) => "<"+names[i]+">"+(Math.abs(v)<1e-12 ? 0 : v)+"</"+names[i]+">").join(""));
}

function secondaryPartItem(primary: UiSpatial3D, part: UiSpatialPart): Item {
  const toChannel = (index: number) => parseInt(part.color.slice(index,index+2),16)/255;
  return {
    className: "Part", name: part.name,
    properties: {
      Anchored: false, CanCollide: part.canCollide, Transparency: part.transparency,
      Color: {type:"Color3",r:toChannel(1),g:toChannel(3),b:toChannel(5)}
    },
    rawProperties: vector3Xml("size",part.size)+secondaryCframeXml(primary,part),
    children: [surfaceItem(secondaryRoot(part),secondarySurfaceConfig(part))]
  };
}
function cameraPromptItem(panelName: string): Item {
  return { className: "ProximityPrompt", name: "RoforgeInteract", properties: {
    ActionText: "Abrir / fechar", ObjectText: panelName,
    HoldDuration: 0, MaxActivationDistance: 12, RequiresLineOfSight: false
  } };
}
function cameraPromptServerSource(partName: string): string {
  return [
    'local main = game:GetService("Workspace"):WaitForChild("RoforgeWorld"):WaitForChild('+luaString(partName)+')',
    'if not main:FindFirstChild("RoforgeInteract") then',
    ' local prompt = Instance.new("ProximityPrompt")',
    ' prompt.Name = "RoforgeInteract"',
    ' prompt.ActionText = "Abrir / fechar"',
    ' prompt.ObjectText = '+luaString(partName),
    ' prompt.MaxActivationDistance = 12',
    ' prompt.HoldDuration = 0',
    ' prompt.RequiresLineOfSight = false',
    ' prompt.Parent = main',
    'end'
  ].join("\n") + "\n";
}

function hybridPartServerSource(parts:UiSpatialPart[],worldName:string):string{
  const statements=[
    '-- Trusted Roforge generator: physical Parts only, never user-authored Luau.',
    'local Workspace = game:GetService("Workspace")',
    'local folder = Workspace:FindFirstChild('+luaString(worldName)+')',
    'if not folder then folder=Instance.new("Folder"); folder.Name='+luaString(worldName)+'; folder.Parent=Workspace end'
  ];
  for(const part of parts){
    const values=[part.position.x,part.position.y,part.position.z,
      part.rotation.x,part.rotation.y,part.rotation.z,
      part.size.x,part.size.y,part.size.z];
    statements.push('do',
      '  if not folder:FindFirstChild('+luaString(part.name)+') then',
      '    local part=Instance.new("Part")',
      '    part.Name='+luaString(part.name),
      '    part.Anchored='+String(part.anchored),
      '    part.CanCollide='+String(part.canCollide),
      '    part.CanQuery=true',
      '    part.Transparency='+String(part.transparency),
      '    part.Size=Vector3.new('+values.slice(6,9).join(",")+')',
      '    part.CFrame=CFrame.new('+values.slice(0,3).join(",")+')*CFrame.Angles('+
        values.slice(3,6).map(x=>"math.rad("+x+")").join(",")+')',
      '    part.Color=Color3.fromHex('+luaString(part.color)+')',
      '    part.Parent=folder',
      '  end',
      'end');
  }
  return statements.join("\n")+"\n";
}
export function exportRbxmx(document: UiDocument, mode: RbxmxExportMode = "static"): RbxmxExportResult {
  if (document.root.className !== "ScreenGui") throw new Error("A raiz do documento precisa ser ScreenGui.");
  const parts = (document.spatialParts ?? []).map(part => ({ ...part, nodes: part.nodes ?? [] }));
  const hybrid=!document.spatial3d&&document.spatialMode==="hybrid"&&parts.length>0;
  const hybridWorldName="RoforgeHybrid_"+safePathSegment(document.root.name);
  const all = [...flatten(document.root), ...parts.flatMap(p => p.nodes.flatMap(flatten))];
  const ids = new Set(all.map((node) => node.id));
  const parsed = UiDocumentSchema.safeParse(document);
  if (!parsed.success) throw new Error("Documento inválido: " + parsed.error.issues[0]?.message);
  const supported = new Map(components.map((entry) => [entry.className, entry]));
  for (const node of all) {
    if (!supported.has(node.className)) throw new Error("Classe Roblox não permitida na UI: " + node.className);
    for (const [propertyName, value] of Object.entries(node.properties)) {
      if (typeof value === "object" && value.type === "EnumItem" &&
          robloxEnumToken(value.enumType, value.value) === undefined) {
        // The value will be applied by the installed LocalScript; no incorrect token is emitted.
      }
      if (!/^[A-Za-z][A-Za-z0-9]*$/.test(propertyName) || propertyName === "Source") {
        throw new Error("Propriedade inválida para o pacote RBXMX: " + propertyName);
      }
    }
  }
  const warnings = [...assetWarnings(document.root), ...parts.flatMap(p => p.nodes.flatMap(assetWarnings))];
  if(hybrid)warnings.push("Os controles 3D híbridos precisam ser testados no Play; SurfaceGui é clonada para PlayerGui e não exige ViewportFrame.");
  for (const node of all) for (const [name, value] of Object.entries(node.properties)) {
    if (typeof value === "object" && value.type === "EnumItem" &&
        robloxEnumToken(value.enumType, value.value) === undefined) {
      warnings.push("Enum " + node.name + "." + name + " aplicado apenas em runtime: " + value.enumType + "." + value.value);
    }
  }
  const actions = (document.motion ?? []).filter((action) => ids.has(action.nodeId));
  const camera = document.gameplayCamera;
  const spatial = document.spatial3d;
  if (spatial) surfaceDimensions(spatial);
  const panels: Item[] = [];
  if (mode === "static" && !spatial) {
    const gui = uiItem(document.root);
    addIdAttributes(gui, document.root);
    panels.push(gui);
  }
  const builderDocument = spatial ? {
    ...document,
    root: {
      ...document.root, className: "SurfaceGui", name: "SurfaceGui", properties: surfaceProperties(spatial)
    }
  } : document;
  const builderSource = "return function()\n" + exportLuau(builderDocument).split("\n").map((line) => "    " + line).join("\n") +
    "\nend\n";
  const modules: Item[] = [
    moduleScript("MotionController", motionControllerSource),
    moduleScript("ResponsiveController", responsiveControllerSource),
    moduleScript("ResponsiveConfig", responsiveConfig(document.responsive ?? [])),
    moduleScript("MotionConfig", motionConfig(actions)),
    moduleScript("GameUIController", gameUiControllerSource),
    moduleScript("GameUIConfig", gameUiConfig(document.interactions ?? [])),
    moduleScript("EnumProperties", propertyController),
    ...(spatial && mode === "static" ? [moduleScript("SurfaceController", surfaceControllerSource)] : []),
    moduleScript("EnumConfig", enumPatches(document.root, Boolean(spatial))),
    moduleScript("RuntimeSupport", runtimeSupport),
    ...(mode === "static" ? [moduleScript("StudioParityConfig", studioParityConfig(document.root))] : [])
  ];
  if (mode === "scripted") {
    modules.push(moduleScript("PanelFactory", builderSource));
    for (const part of parts) {
      const root = secondaryRoot(part);
      const source = exportLuau({ ...document, root: {
        ...root, className: "SurfaceGui", name: "SurfaceGui",
        properties: surfaceProperties(secondarySurfaceConfig(part))
      } });
      modules.push(moduleScript("SpatialFactory_"+safePathSegment(part.id),
        "return function()\n" + source.split("\n").map(line => "    "+line).join("\n") + "\nend\n"));
    }
  }
  if (spatial && camera?.enabled) {
    modules.push(moduleScript("CameraConfig", spatialCameraConfigSource(camera)));
    modules.push(moduleScript("CameraController", cameraControllerSource()));
  }
  const client = clientSource(mode, document.root.name, spatial, parts, camera);
  const workspacePart = spatial && mode === "static" ? partItem(document.root, spatial) : undefined;
  const worldOrigin:UiSpatial3D={...document.spatial3d??{
    partName:"RoforgeHybrid",face:"Front",position:{x:0,y:0,z:0},
    rotation:{x:0,y:0,z:0},size:{x:12,y:6.75,z:0.5},
    pixelsPerStud:80,anchored:true,canCollide:false,transparency:0,
    alwaysOnTop:false,lightInfluence:0
  }};
  const hybridWorld:Item|undefined=hybrid&&mode==="static"?
    folder(hybridWorldName,parts.map(part=>{
      const model=secondaryPartItem(worldOrigin,part);
      model.properties={...(model.properties??{}),Anchored:part.anchored,CanCollide:part.canCollide,CanQuery:true};
      return model;
    })):undefined;
  if (workspacePart && spatial) {
    for (const part of parts) workspacePart.children?.push(secondaryPartItem(spatial,part));
    if (camera?.enabled) workspacePart.children?.push(cameraPromptItem(document.root.name));
  }
  const extraStarterGuis: Item[] = mode === "static" && Boolean(spatial) ? parts.map(part => {
    const root = secondaryRoot(part);
    const ui = uiItem(root); addIdAttributes(ui,root); return ui;
  }) : [];
  const starterGui = spatial && mode === "static" ? uiItem(document.root) : undefined;
  if (starterGui) addIdAttributes(starterGui, document.root);
  const studioPlugin = spatial && mode === "static" ? studioSyncSource(document.root.name, spatial.partName,
    parts.map(part => ({ sourceName: part.name+"UI", partName: part.name }))) : undefined;
  const server = spatial && mode === "scripted" ?
    (parts.length ? spatialCompositeServerSource(spatial, parts) : spatialPartServerSource(spatial)) +
      (camera?.enabled ? cameraPromptServerSource(spatial.partName) : "") :
      hybrid && mode==="scripted"?hybridPartServerSource(parts,hybridWorldName):undefined;
  const staticRig = spatial && mode === "static" && parts.length ?
    spatialStaticRigSource(spatial.partName, parts) : undefined;
  const script: Item = { className: "LocalScript", name: "RoforgeUI.client", source: client };
  const manifest = JSON.stringify({
    ...(hybrid?{spatialMode:"hybrid",spatialParts:parts}:{}),
    format: "Roforge-RBXMX-v1", exportMode: mode, panelName: document.root.name,
    ...(spatial ? { spatial3d: spatial, spatialCanvas: surfaceDimensions(spatial), spatialParts: parts, gameplayCamera: camera } : {}),
    destinations: { ReplicatedStorage: "ReplicatedStorage/RoforgeUI", StarterPlayerScripts: "StarterPlayer/StarterPlayerScripts/RoforgeUI.client",
      ...(spatial && mode === "static" ? { Workspace: "Workspace/" + spatial.partName, StarterGui: "StarterGui/" + document.root.name } : {}),
      ...(hybrid && mode === "static" ? { Workspace:"Workspace/"+hybridWorldName } : {}),
      ...(spatial && mode === "scripted" ? { ServerScriptService: "ServerScriptService/RoforgeSurface.server" } : {}) },
    instructions: hybrid ?
      "Híbrido: instale ReplicatedStorage e StarterPlayerScripts; no modo estático instale a pasta Workspace exportada, contendo Parts com SurfaceGui. A ScreenGui base e as SurfaceGuis interativas são clonadas para PlayerGui no Play. No modo scriptado instale ServerScriptService/RoforgeSurface.server. ViewportFrame não é necessário para SurfaceGui no mundo." :
      spatial ?
      (mode === "static" ? "Mova as pastas Workspace, StarterGui, ReplicatedStorage e StarterPlayerScripts aos serviços respectivos. A ScreenGui original permanece editável. Para sincronizar alterações no modo Edit, salve o Script da pasta StudioPlugin como Local Plugin e habilite Sync Surface. No Play, o controlador cria uma SurfaceGui interativa no PlayerGui, clonada da SurfaceGui da Part." : "Mova ReplicatedStorage, StarterPlayerScripts e ServerScriptService para os serviços respectivos. O servidor cria a Part, e o cliente cria a SurfaceGui via Luau, sem ScreenGui intermediária.") :
      "Importe a pasta RoforgePackage como modelo. Mova o conteúdo das pastas ReplicatedStorage e StarterPlayerScripts para os serviços de mesmo nome. Os scripts só funcionarão após a instalação.",
    responsiveRules: document.responsive?.length ?? 0,
    motionActions: document.motion?.length ?? 0,
    uiInteractions: document.interactions?.length ?? 0,
    nativeParityAudit: mode === "static" ? "O pacote StudioPlugin/RoforgeParityAudit.plugin audita os valores nativos no Roblox Studio. Instale-o como Local Plugin, abra a aba Roforge Studio Parity e clique Audit Native UI. Não mede equivalência de pixels." : undefined,
    warnings, nodes: all.map((node) => ({ id: node.id, name: node.name, className: node.className,
      ...(node.editorData?.vectorShape ? { vectorShape: node.editorData.vectorShape } : {}),
      ...(node.editorData?.uploadedImage ? { imageFileName: node.editorData.uploadedImage.fileName } : {}) }))
  });
  const packageRoot = folder("RoforgePackage", [
    ...(workspacePart || hybridWorld ? [folder("Workspace", [...(workspacePart?[workspacePart]:[]),...(hybridWorld?[hybridWorld]:[])])] : []),
    ...(starterGui ? [folder("StarterGui", [starterGui, ...extraStarterGuis])] : []),
    ...(mode === "static" ? [folder("StudioPlugin", [
      { className: "Script", name: "RoforgeParityAudit.plugin", source: studioParityPluginSource },
      ...(studioPlugin ? [{ className: "Script", name: "RoforgeStudioSync.plugin", source: studioPlugin }] : [])
    ])] : []),
    ...(server || staticRig ? [folder("ServerScriptService", [
      ...(server ? [{ className: "Script", name: "RoforgeSurface.server", source: server }] : []),
      ...(staticRig ? [{ className: "Script", name: "RoforgeSpatialRig.server", source: staticRig }] : [])
    ])] : []),
    folder("ReplicatedStorage", [
      folder("RoforgeUI", [folder("Panels", panels), folder("Modules", modules)])
    ]),
    folder("StarterPlayerScripts", [script]),
    { className: "StringValue", name: "InstallationManifest", properties: { Value: manifest } }
  ]);
  const xmlHeader = '<?xml version="1.0" encoding="utf-8"?>\n<roblox xmlns:xmime="http://www.w3.org/2005/05/xmlmime" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:noNamespaceSchemaLocation="http://www.roblox.com/roblox.xsd" version="4"><Meta name="ExplicitAutoJoints">true</Meta>';
  const xmlDocument = xmlHeader + itemXml(packageRoot, { next: 1 }) + '</roblox>';
  const standalonePanel = (starterGui ?? panels[0]) ? xmlHeader + itemXml(starterGui ?? panels[0], { next: 1 }) + '</roblox>' : undefined;
  const files: RbxmxFile[] = [
    ...(mode === "static" ? [{ path: (spatial ? "StarterGui/" : "ReplicatedStorage/RoforgeUI/Panels/") + safePathSegment(document.root.name) + ".rbxmx", className: "ScreenGui" as const, destination: spatial ? "StarterGui" : "ReplicatedStorage", content: standalonePanel }] : []),
    ...extraStarterGuis.map(gui => ({ path: "StarterGui/"+safePathSegment(gui.name)+".rbxmx",
      className: "ScreenGui" as const, destination: "StarterGui",
      content: xmlHeader+itemXml(gui,{next:1})+"</roblox>" })),
    ...(workspacePart ? [{ path: "Workspace/" + safePathSegment(spatial!.partName) + ".rbxmx", className: "Part" as const, destination: "Workspace", content: xmlHeader + itemXml(workspacePart, { next: 1 }) + "</roblox>" }] : []),
    ...(hybridWorld ? [{ path:"Workspace/"+safePathSegment(hybridWorldName)+".rbxmx",className:"Folder" as const,
      destination:"Workspace",content:xmlHeader+itemXml(hybridWorld,{next:1})+"</roblox>" }] : []),
    ...(spatial && mode === "static" ? parts.map(part => ({ path: "Workspace/"+safePathSegment(spatial.partName)+"/"+safePathSegment(part.name)+".rbxmx",
      className: "Part" as const, destination: "Workspace",
      content: xmlHeader+itemXml(secondaryPartItem(spatial,part),{next:1})+"</roblox>" })) : []),
    ...(studioPlugin ? [{ path: "StudioPlugin/RoforgeStudioSync.plugin", className: "Script" as const, destination: "Local Plugin (install manually)", source: studioPlugin }] : []),
    ...(mode === "static" ? [{ path: "StudioPlugin/RoforgeParityAudit.plugin", className: "Script" as const, destination: "Local Plugin (install manually)", source: studioParityPluginSource }] : []),
    ...(server ? [{ path: "ServerScriptService/RoforgeSurface.server", className: "Script" as const, destination: "ServerScriptService", source: server }] : []),
    ...(staticRig ? [{ path: "ServerScriptService/RoforgeSpatialRig.server", className: "Script" as const, destination: "ServerScriptService", source: staticRig }] : []),
    ...modules.map((module) => ({ path: "ReplicatedStorage/RoforgeUI/Modules/" + module.name, className: "ModuleScript" as const, destination: "ReplicatedStorage", source: module.source })),
    { path: "StarterPlayerScripts/RoforgeUI.client", className: "LocalScript", destination: "StarterPlayer/StarterPlayerScripts", source: client },
    { path: "InstallationManifest", className: "StringValue", destination: "RoforgePackage", content: manifest }
  ];
  return { xml: xmlDocument, files, warnings };
}
