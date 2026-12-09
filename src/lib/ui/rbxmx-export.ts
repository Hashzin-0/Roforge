import type { UiDocument, UiNode, UiMotionAction, UiResponsiveRule } from "./schema";
import { motionControllerSource } from "./motion-controller-source";
import { responsiveControllerSource } from "./responsive-controller-source";
import { gameUiControllerSource } from "./game-ui-controller-source";
import type { UiInteractionAction } from "./schema";
import type { RobloxPropertyValue } from "./roblox-values";
import { exportLuau } from "./luau-export";
import { robloxEnumToken } from "./roblox-enums";
import { components } from "@/lib/registry/components";
import { UiDocumentSchema } from "./schema";

export type RbxmxExportMode = "static" | "scripted";
export type RbxmxFile = { path: string; className: "ModuleScript" | "LocalScript" | "Script" | "ScreenGui" | "StringValue"; destination: string; source?: string; content?: string };
export type RbxmxExportResult = { xml: string; files: RbxmxFile[]; warnings: string[] };

type Item = { className: string; name: string; properties?: Record<string, RobloxPropertyValue>; source?: string; children?: Item[] };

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
  const properties = { ...node.properties };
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

function enumPatches(root: UiNode): string {
  const entries: string[] = [];
  for (const node of flatten(root)) {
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
function clientSource(mode: RbxmxExportMode, panelName: string): string {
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
export function exportRbxmx(document: UiDocument, mode: RbxmxExportMode = "static"): RbxmxExportResult {
  if (document.root.className !== "ScreenGui") throw new Error("A raiz do documento precisa ser ScreenGui.");
  const all = flatten(document.root);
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
  const warnings = assetWarnings(document.root);
  for (const node of all) for (const [name, value] of Object.entries(node.properties)) {
    if (typeof value === "object" && value.type === "EnumItem" &&
        robloxEnumToken(value.enumType, value.value) === undefined) {
      warnings.push("Enum " + node.name + "." + name + " aplicado apenas em runtime: " + value.enumType + "." + value.value);
    }
  }
  const actions = (document.motion ?? []).filter((action) => ids.has(action.nodeId));
  const panels: Item[] = [];
  if (mode === "static") {
    const gui = uiItem(document.root);
    addIdAttributes(gui, document.root);
    panels.push(gui);
  }
  const builderSource = "return function()\n" + exportLuau(document).split("\n").map((line) => "    " + line).join("\n") +
    "\nend\n";
  const modules: Item[] = [
    moduleScript("MotionController", motionControllerSource),
    moduleScript("ResponsiveController", responsiveControllerSource),
    moduleScript("ResponsiveConfig", responsiveConfig(document.responsive ?? [])),
    moduleScript("MotionConfig", motionConfig(actions)),
    moduleScript("GameUIController", gameUiControllerSource),
    moduleScript("GameUIConfig", gameUiConfig(document.interactions ?? [])),
    moduleScript("EnumProperties", propertyController),
    moduleScript("EnumConfig", enumPatches(document.root)),
    moduleScript("RuntimeSupport", runtimeSupport)
  ];
  if (mode === "scripted") modules.push(moduleScript("PanelFactory", builderSource));
  const client = clientSource(mode, document.root.name);
  const script: Item = { className: "LocalScript", name: "RoforgeUI.client", source: client };
  const manifest = JSON.stringify({
    format: "Roforge-RBXMX-v1", exportMode: mode, panelName: document.root.name,
    destinations: { ReplicatedStorage: "ReplicatedStorage/RoforgeUI", StarterPlayerScripts: "StarterPlayer/StarterPlayerScripts/RoforgeUI.client" },
    instructions: "Importe a pasta RoforgePackage como modelo. Mova o conteúdo das pastas ReplicatedStorage e StarterPlayerScripts para os serviços de mesmo nome. Os scripts só funcionarão após a instalação.",
    responsiveRules: document.responsive?.length ?? 0,
    motionActions: document.motion?.length ?? 0,
    uiInteractions: document.interactions?.length ?? 0,
    warnings, nodes: all.map((node) => ({ id: node.id, name: node.name, className: node.className,
      ...(node.editorData?.vectorShape ? { vectorShape: node.editorData.vectorShape } : {}),
      ...(node.editorData?.uploadedImage ? { imageFileName: node.editorData.uploadedImage.fileName } : {}) }))
  });
  const packageRoot = folder("RoforgePackage", [
    folder("ReplicatedStorage", [
      folder("RoforgeUI", [folder("Panels", panels), folder("Modules", modules)])
    ]),
    folder("StarterPlayerScripts", [script]),
    { className: "StringValue", name: "InstallationManifest", properties: { Value: manifest } }
  ]);
  const xmlHeader = '<?xml version="1.0" encoding="utf-8"?>\n<roblox xmlns:xmime="http://www.w3.org/2005/05/xmlmime" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:noNamespaceSchemaLocation="http://www.roblox.com/roblox.xsd" version="4"><Meta name="ExplicitAutoJoints">true</Meta>';
  const xmlDocument = xmlHeader + itemXml(packageRoot, { next: 1 }) + '</roblox>';
  const standalonePanel = panels[0] ? xmlHeader + itemXml(panels[0], { next: 1 }) + '</roblox>' : undefined;
  const files: RbxmxFile[] = [
    ...(mode === "static" ? [{ path: "ReplicatedStorage/RoforgeUI/Panels/" + safePathSegment(document.root.name) + ".rbxmx", className: "ScreenGui" as const, destination: "ReplicatedStorage", content: standalonePanel }] : []),
    ...modules.map((module) => ({ path: "ReplicatedStorage/RoforgeUI/Modules/" + module.name, className: "ModuleScript" as const, destination: "ReplicatedStorage", source: module.source })),
    { path: "StarterPlayerScripts/RoforgeUI.client", className: "LocalScript", destination: "StarterPlayer/StarterPlayerScripts", source: client },
    { path: "InstallationManifest", className: "StringValue", destination: "RoforgePackage", content: manifest }
  ];
  return { xml: xmlDocument, files, warnings };
}
