"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import {
  AlignLeft, ArrowDownToLine, ChevronDown, Code2, Copy,
  FileJson, Frame, Hand, Image as ImageIcon, Layers3, MousePointer2,
  Plus, Redo2, Search, Settings2, Shapes, Trash2, Type, Undo2, X, ZoomIn, ZoomOut
} from "lucide-react";
import { components, getComponentProperties } from "@/lib/registry/components";
import type { RobloxPropertyValue } from "@/lib/ui/roblox-values";
import {
  addChild, createDefaultDocument, createNodeForClass, findNode, findParentId,
  removeNode, renameNode, reorderNode, updateNodeProperty
} from "@/lib/ui/editor-document";
import { exportLuau } from "@/lib/ui/luau-export";
import { UiDocumentSchema } from "@/lib/ui/schema";
import type { UiDocument, UiNode } from "@/lib/ui/schema";

type DragState = {
  nodeId: string;
  mode: "move" | "resize";
  startX: number;
  startY: number;
  zoom: number;
  startDocument: UiDocument;
  startValue: { x: { scale: number; offset: number }; y: { scale: number; offset: number } };
};

const containerClasses = new Set(["ScreenGui", "Frame", "ScrollingFrame", "CanvasGroup"]);
const colorDefault = { type: "Color3" as const, r: 0.2, g: 0.25, b: 0.2 };

type TypedRobloxValue = Exclude<RobloxPropertyValue, string | number | boolean>;

function isTyped<T extends TypedRobloxValue["type"]>(value: RobloxPropertyValue | undefined, type: T): value is Extract<TypedRobloxValue, { type: T }> {
  return typeof value === "object" && value !== null && "type" in value && value.type === type;
}

function colorToHex(value: RobloxPropertyValue | undefined): string {
  if (!isTyped(value, "Color3")) return "#334033";
  const channel = (number: number) => Math.round(number * 255).toString(16).padStart(2, "0");
  return `#${channel(value.r)}${channel(value.g)}${channel(value.b)}`;
}

function hexToColor(hex: string): RobloxPropertyValue {
  const normalized = hex.replace("#", "");
  return {
    type: "Color3",
    r: parseInt(normalized.slice(0, 2), 16) / 255,
    g: parseInt(normalized.slice(2, 4), 16) / 255,
    b: parseInt(normalized.slice(4, 6), 16) / 255
  };
}

function dimension(value: RobloxPropertyValue | undefined, axis: "x" | "y"): string | undefined {
  if (!isTyped(value, "UDim2")) return undefined;
  const part = value[axis];
  return `calc(${part.scale * 100}% + ${part.offset}px)`;
}

function colorCss(value: RobloxPropertyValue | undefined, transparency: number): string {
  if (!isTyped(value, "Color3")) return `rgba(51, 64, 51, ${1 - transparency})`;
  return `rgba(${Math.round(value.r * 255)}, ${Math.round(value.g * 255)}, ${Math.round(value.b * 255)}, ${1 - transparency})`;
}

function getNumber(value: RobloxPropertyValue | undefined, fallback = 0): number {
  return typeof value === "number" ? value : fallback;
}

function getBoolean(value: RobloxPropertyValue | undefined, fallback = true): boolean {
  return typeof value === "boolean" ? value : fallback;
}

function getText(value: RobloxPropertyValue | undefined, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function getUdim2(value: RobloxPropertyValue | undefined) {
  return isTyped(value, "UDim2") ? value : {
    type: "UDim2" as const,
    x: { scale: 0, offset: 240 },
    y: { scale: 0, offset: 140 }
  };
}

function updateAxis(
  document: UiDocument,
  nodeId: string,
  property: "Position" | "Size",
  axis: "x" | "y",
  field: "scale" | "offset",
  nextValue: number
): UiDocument {
  const node = findNode(document.root, nodeId);
  const current = getUdim2(node?.properties[property]);
  return updateNodeProperty(document, nodeId, property, {
    type: "UDim2",
    x: axis === "x" ? { ...current.x, [field]: nextValue } : current.x,
    y: axis === "y" ? { ...current.y, [field]: nextValue } : current.y
  });
}

function flattenNodes(node: UiNode, depth = 0): Array<{ node: UiNode; depth: number }> {
  return [{ node, depth }, ...node.children.flatMap((child) => flattenNodes(child, depth + 1))];
}

function downloadFile(name: string, content: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = name;
  anchor.click();
  URL.revokeObjectURL(url);
}

function alignment(value: string): "flex-start" | "center" | "flex-end" | "stretch" {
  if (value === "Left" || value === "Top" || value === "Start") return "flex-start";
  if (value === "Right" || value === "Bottom" || value === "End") return "flex-end";
  if (value === "Fill") return "stretch";
  return "center";
}

function RenderNode({
  node, selectedId, selectedIds, onSelect, onPointerStart, managedByLayout = false
}: {
  node: UiNode;
  selectedId: string;
  selectedIds: string[];
  onSelect: (id: string) => void;
  onPointerStart: (event: PointerEvent<HTMLElement>, node: UiNode, mode: "move" | "resize") => void;
  managedByLayout?: boolean;
}) {
  if (["UIListLayout", "UIGridLayout", "UIPageLayout", "UICorner", "UIStroke", "UIShadow", "UIGradient", "UIPadding", "UIAspectRatioConstraint", "UISizeConstraint", "UITextSizeConstraint", "UIScale"].includes(node.className)) return null;
  const isSelected = selectedIds.includes(node.id);
  const position = node.properties.Position;
  const size = node.properties.Size;
  const anchor = node.properties.AnchorPoint;
  const transparency = Math.min(1, Math.max(0, getNumber(node.properties.BackgroundTransparency)));
  const corner = node.children.find((child) => child.className === "UICorner");
  const stroke = node.children.find((child) => child.className === "UIStroke");
  const shadow = node.children.filter((child) => child.className === "UIShadow" && getBoolean(child.properties.Enabled));
  const gradient = node.children.find((child) => child.className === "UIGradient" && getBoolean(child.properties.Enabled));
  const padding = node.children.find((child) => child.className === "UIPadding");
  const aspect = node.children.find((child) => child.className === "UIAspectRatioConstraint");
  const scaleModifier = node.children.find((child) => child.className === "UIScale");
  const listLayout = node.children.find((child) => child.className === "UIListLayout");
  const gridLayout = node.children.find((child) => child.className === "UIGridLayout");
  const pageLayout = node.children.find((child) => child.className === "UIPageLayout");
  const cornerRadius = corner ? getNumber(corner.properties.CornerRadius && isTyped(corner.properties.CornerRadius, "UDim") ? corner.properties.CornerRadius.offset : undefined, 8) : 0;
  const strokeWidth = stroke ? getNumber(stroke.properties.Thickness, 1) : 0;
  const strokeColor = stroke ? colorToHex(stroke.properties.Color) : "#8ebc70";
  const shadowCss = shadow.map((item) => {
    const offset = getUdim2(item.properties.Offset);
    const spread = getUdim2(item.properties.Spread);
    const blur = isTyped(item.properties.BlurRadius, "UDim") ? item.properties.BlurRadius.offset : 0;
    const color = colorToHex(item.properties.Color);
    const alpha = 1 - getNumber(item.properties.Transparency);
    const inset = getBoolean(item.properties.Inset) ? " inset" : "";
    return `${offset.x.offset}px ${offset.y.offset}px ${Math.max(0, blur)}px ${Math.min(spread.x.offset, spread.y.offset)}px ${color}${inset}`.replace(color, `color-mix(in srgb, ${color} ${Math.round(alpha * 100)}%, transparent)`);
  }).join(", ");
  const gradientCss = gradient && isTyped(gradient.properties.Color, "ColorSequence")
    ? `linear-gradient(${getNumber(gradient.properties.Rotation)}deg, ${gradient.properties.Color.keypoints.map((point) => `rgb(${Math.round(point.color.r*255)} ${Math.round(point.color.g*255)} ${Math.round(point.color.b*255)}) ${Math.round(point.time*100)}%`).join(", ")})`
    : undefined;
  const udimCss = (value: RobloxPropertyValue | undefined) => isTyped(value, "UDim") ? `calc(${value.scale * 100}% + ${value.offset}px)` : "0px";
  const anchorX = isTyped(anchor, "Vector2") ? anchor.x : 0;
  const anchorY = isTyped(anchor, "Vector2") ? anchor.y : 0;
  const activeFlowLayout = listLayout ?? pageLayout;
  const layoutDirection = activeFlowLayout && isTyped(activeFlowLayout.properties.FillDirection, "EnumItem") && activeFlowLayout.properties.FillDirection.value === "Horizontal" ? "row" : "column";
  const horizontalAlignment = listLayout && isTyped(listLayout.properties.HorizontalAlignment, "EnumItem") ? listLayout.properties.HorizontalAlignment.value : "Center";
  const verticalAlignment = listLayout && isTyped(listLayout.properties.VerticalAlignment, "EnumItem") ? listLayout.properties.VerticalAlignment.value : "Center";
  const layoutPadding = listLayout && isTyped(listLayout.properties.Padding, "UDim") ? listLayout.properties.Padding.offset : 8;
  const isText = node.className === "TextLabel" || node.className === "TextButton";
  const isImage = node.className === "ImageLabel" || node.className === "ImageButton";
  const style: CSSProperties = {
    position: managedByLayout ? "relative" : "absolute",
    left: managedByLayout ? 0 : dimension(position, "x") ?? "32px",
    top: managedByLayout ? 0 : dimension(position, "y") ?? "32px",
    width: dimension(size, "x") ?? "240px",
    height: dimension(size, "y") ?? "140px",
    transform: managedByLayout ? "none" : `translate(${-anchorX * 100}%, ${-anchorY * 100}%)`,
    display: getBoolean(node.properties.Visible) ? (gridLayout ? "grid" : "flex") : "none",
    flexDirection: layoutDirection,
    gridAutoFlow: gridLayout && isTyped(gridLayout.properties.FillDirection, "EnumItem") && gridLayout.properties.FillDirection.value === "Vertical" ? "column" : "row",
    gridTemplateColumns: gridLayout ? `repeat(${getNumber(gridLayout.properties.FillDirectionMaxCells) > 0 ? getNumber(gridLayout.properties.FillDirectionMaxCells) : "auto-fit"}, ${dimension(gridLayout.properties.CellSize, "x") ?? "100px"})` : undefined,
    gridAutoRows: gridLayout ? dimension(gridLayout.properties.CellSize, "y") ?? "100px" : undefined,
    columnGap: gridLayout && isTyped(gridLayout.properties.CellPadding, "UDim2") ? dimension(gridLayout.properties.CellPadding, "x") : undefined,
    rowGap: gridLayout && isTyped(gridLayout.properties.CellPadding, "UDim2") ? dimension(gridLayout.properties.CellPadding, "y") : undefined,
    alignItems: layoutDirection === "row" ? alignment(verticalAlignment) : alignment(horizontalAlignment),
    justifyContent: layoutDirection === "row" ? alignment(horizontalAlignment) : alignment(verticalAlignment),
    gap: listLayout ? layoutPadding : 0,
    flexShrink: 0,
    overflow: node.className === "ScrollingFrame" ? "auto" : node.className === "CanvasGroup" || getBoolean(node.properties.ClipsDescendants, false) ? "hidden" : "visible",
    backgroundColor: colorCss(node.className === "CanvasGroup" ? node.properties.GroupColor3 : node.properties.BackgroundColor3, node.className === "CanvasGroup" ? 0 : transparency),
    backgroundImage: gradientCss,
    opacity: node.className === "CanvasGroup" ? 1 - getNumber(node.properties.GroupTransparency) : 1,
    boxShadow: shadowCss || (isSelected ? "0 0 0 1px #a3d977, 0 0 0 4px rgba(132,190,91,.18)" : "none"),
    padding: padding ? `${udimCss(padding.properties.PaddingTop)} ${udimCss(padding.properties.PaddingRight)} ${udimCss(padding.properties.PaddingBottom)} ${udimCss(padding.properties.PaddingLeft)}` : undefined,
    aspectRatio: aspect ? getNumber(aspect.properties.AspectRatio, 1) : undefined,
    scale: scaleModifier ? getNumber(scaleModifier.properties.Scale, 1) : undefined,
    borderRadius: cornerRadius,
    border: stroke ? `${strokeWidth}px solid ${strokeColor}` : "1px solid rgba(255,255,255,.12)",
    color: colorToHex(node.properties.TextColor3),
    fontSize: `${getNumber(node.properties.TextSize, 16)}px`,
    fontWeight: node.className === "TextButton" ? 600 : 400,
    textAlign: "center",
    cursor: "move",
    userSelect: "none"
  };

  const text = getText(node.properties.Text, node.name);
  const imageUrl = getText(node.properties.Image);
  const validImageUrl = /^https?:\/\//i.test(imageUrl);

  return (
    <div
      data-node-id={node.id}
      className={`roforge-canvas-node ${isSelected ? "is-selected" : ""}`}
      style={style}
      onPointerDown={(event) => { if (!event.shiftKey && !selectedIds.includes(node.id)) onSelect(node.id); onPointerStart(event, node, "move"); }}
      
      role="application"
      tabIndex={0}
      aria-label={`${node.name}, ${node.className}`}
      onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onSelect(node.id); } }}
    >
      {isText ? text : null}
      {isImage ? (validImageUrl
        ? <img src={imageUrl} alt="" draggable={false} className="h-full w-full object-contain" />
        : <div className="flex flex-col items-center gap-2 text-[11px] text-white/45"><ImageIcon size={22} />ImageLabel</div>) : null}
      {node.className === "ScrollingFrame" ? <div className="pointer-events-none absolute left-2 top-2 text-[10px] text-white/40">ScrollingFrame</div> : null}
      {node.children.map((child) => (
        <RenderNode key={child.id} node={child} selectedId={selectedId} selectedIds={selectedIds} onSelect={onSelect} onPointerStart={onPointerStart} managedByLayout={Boolean(listLayout || gridLayout || pageLayout)} />
      ))}
      {isSelected ? (
        <>
          <span className="roforge-selection-tag">{node.name}</span>
          <button
            type="button"
            aria-label="Redimensionar elemento"
            className="roforge-resize-handle"
            onPointerDown={(event) => { event.stopPropagation(); onPointerStart(event, node, "resize"); }}
            onClick={(event) => event.stopPropagation()}
          />
        </>
      ) : null}
    </div>
  );
}

function PropertyRow({ label, children }: { label: string; children: ReactNode }) {
  return <label className="roforge-property-row"><span>{label}</span><div>{children}</div></label>;
}

export default function VisualEditor() {
  const [document, setDocument] = useState<UiDocument>(createDefaultDocument);
  const [selectedId, setSelectedId] = useState("screen-root");
  const [query, setQuery] = useState("");
  const [activeLeftTab, setActiveLeftTab] = useState<"layers" | "assets">("assets");
  const [zoom, setZoom] = useState(0.8);
  const [selectedIds, setSelectedIds] = useState<string[]>(["screen-root"]);
  const [snapEnabled, setSnapEnabled] = useState(true);
  const [guidesEnabled, setGuidesEnabled] = useState(true);
  const spacePressedRef = useRef(false);
  const panRef = useRef<{ pointerId: number; x: number; y: number; scrollLeft: number; scrollTop: number } | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const treeDragIdRef = useRef<string | null>(null);
  const [exportOpen, setExportOpen] = useState(false);
  const [exportMode, setExportMode] = useState<"luau" | "json">("luau");
  const [past, setPast] = useState<UiDocument[]>([]);
  const [future, setFuture] = useState<UiDocument[]>([]);
  const dragRef = useRef<DragState | null>(null);
  const selected = useMemo(() => findNode(document.root, selectedId), [document, selectedId]);
  const activeComponent = components.find((item) => item.className === selected?.className);
  const filteredComponents = useMemo(() => components.filter((item) =>
    item.className.toLowerCase().includes(query.toLowerCase()) ||
    item.description.toLowerCase().includes(query.toLowerCase())
  ), [query]);
  const validation = useMemo(() => UiDocumentSchema.safeParse(document), [document]);
  const exportContent = exportMode === "luau" ? exportLuau(document) : JSON.stringify(document, null, 2);

  const commit = (next: UiDocument) => {
    setPast((items) => [...items.slice(-49), document]);
    setFuture([]);
    setDocument(next);
  };

  const insertComponent = (className: string, point?: { x: number; y: number }) => {
    if (className === "ScreenGui") return;
    const id = `node-${globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36)}`;
    let node = createNodeForClass(className, id);
    if (point && node.properties.Position) {
      const position = getUdim2(node.properties.Position);
      node = {
        ...node,
        properties: {
          ...node.properties,
          Position: { type: "UDim2", x: { ...position.x, offset: point.x }, y: { ...position.y, offset: point.y } }
        }
      };
    }
    const target = selected && containerClasses.has(selected.className)
      ? selected.id
      : findParentId(document.root, selectedId) ?? document.root.id;
    commit(addChild(document, target, node));
    setSelectedId(id);
    setSelectedIds([id]);
    setActiveLeftTab("layers");
  };

  const addComponent = (className: string) => insertComponent(className);

  const deleteSelected = () => {
    if (selectedId === document.root.id) return;
    const parent = findParentId(document.root, selectedId) ?? document.root.id;
    commit(removeNode(document, selectedId));
    setSelectedId(parent);
    setSelectedIds([parent]);
  };

  const undo = () => {
    const previous = past[past.length - 1];
    if (!previous) return;
    setFuture((items) => [document, ...items]);
    setPast((items) => items.slice(0, -1));
    setDocument(previous);
    setSelectedId(previous.root.id);
    setSelectedIds([previous.root.id]);
  };

  const redo = () => {
    const next = future[0];
    if (!next) return;
    setPast((items) => [...items, document]);
    setFuture((items) => items.slice(1));
    setDocument(next);
    setSelectedId(next.root.id);
    setSelectedIds([next.root.id]);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const editing = target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
      if (event.code === "Space" && !editing) { spacePressedRef.current = true; }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "z" && !editing) {
        event.preventDefault();
        if (event.shiftKey) redo(); else undo();
      }
      if ((event.key === "Delete" || event.key === "Backspace") && !editing && selectedId !== document.root.id) {
        event.preventDefault();
        deleteSelected();
      }
    };
    const onKeyUp = (event: KeyboardEvent) => { if (event.code === "Space") spacePressedRef.current = false; };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => { window.removeEventListener("keydown", onKeyDown); window.removeEventListener("keyup", onKeyUp); };
  });

  const beginPointer = (event: PointerEvent<HTMLElement>, node: UiNode, mode: "move" | "resize") => {
    if (node.id === document.root.id) return;
    event.preventDefault();
    event.stopPropagation();
    const value = getUdim2(node.properties[mode === "move" ? "Position" : "Size"]);
    dragRef.current = {
      nodeId: node.id,
      mode,
      startX: event.clientX,
      startY: event.clientY,
      zoom,
      startDocument: document,
      startValue: value
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    setSelectedId(node.id);
    setSelectedIds((ids) => event.shiftKey ? (ids.includes(node.id) ? ids.filter((id) => id !== node.id) : [...ids, node.id]) : [node.id]);
  };

  const movePointer = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    let dx = (event.clientX - drag.startX) / drag.zoom;
    let dy = (event.clientY - drag.startY) / drag.zoom;
    if (snapEnabled && drag.mode === "move") {
      dx = Math.round((drag.startValue.x.offset + dx) / 8) * 8 - drag.startValue.x.offset;
      dy = Math.round((drag.startValue.y.offset + dy) / 8) * 8 - drag.startValue.y.offset;
    }
    const property = drag.mode === "move" ? "Position" : "Size";
    setDocument((current) => {
      const base = drag.startValue;
      return updateNodeProperty(current, drag.nodeId, property, {
        type: "UDim2",
        x: { ...base.x, offset: drag.mode === "move" ? base.x.offset + dx : Math.max(8, base.x.offset + dx) },
        y: { ...base.y, offset: drag.mode === "move" ? base.y.offset + dy : Math.max(8, base.y.offset + dy) }
      });
    });
  };

  const endPointer = () => {
    const drag = dragRef.current;
    if (!drag) return;
    setPast((items) => [...items.slice(-49), drag.startDocument]);
    setFuture([]);
    dragRef.current = null;
  };

  const changeProperty = (property: string, value: RobloxPropertyValue) => {
    if (!selected) return;
    commit(updateNodeProperty(document, selected.id, property, value));
  };

  const renderTree = (node: UiNode, depth = 0): ReactNode => (
    <div key={node.id}>
      <button
        type="button"
        className={`roforge-layer ${selectedIds.includes(node.id) ? "active" : ""}`}
        style={{ paddingLeft: 10 + depth * 15 }}
        draggable={node.id !== document.root.id}
        onDragStart={(event) => { treeDragIdRef.current = node.id; event.dataTransfer.setData("text/plain", node.id); event.dataTransfer.effectAllowed = "move"; }}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          const movingId = treeDragIdRef.current;
          treeDragIdRef.current = null;
          if (!movingId || movingId === node.id) return;
          const targetParent = findParentId(document.root, node.id) ?? document.root.id;
          const siblings = findNode(document.root, targetParent)?.children ?? [];
          const index = siblings.findIndex((child) => child.id === node.id);
          commit(reorderNode(document, movingId, targetParent, Math.max(0, index)));
        }}
        onClick={(event) => {
          if (event.shiftKey) setSelectedIds((ids) => ids.includes(node.id) ? ids.filter((id) => id !== node.id) : [...ids, node.id]);
          else setSelectedIds([node.id]);
          setSelectedId(node.id);
        }}
      >
        {node.children.length ? <ChevronDown size={12} /> : <span className="w-3" />}
        {node.className.includes("Text") ? <Type size={13} /> : node.className.includes("Image") ? <ImageIcon size={13} /> : <Frame size={13} />}
        <span className="truncate">{node.name}</span>
        <span className="roforge-layer-class">{node.className}</span>
      </button>
      {node.children.map((child) => renderTree(child, depth + 1))}
    </div>
  );

  const renderPropertyEditor = (name: string, value: RobloxPropertyValue) => {
    if (typeof value === "string") {
      return <input value={value} onChange={(event) => changeProperty(name, event.target.value)} />;
    }
    if (typeof value === "number") {
      return <input type="number" value={value} step="any" onChange={(event) => changeProperty(name, Number(event.target.value))} />;
    }
    if (typeof value === "boolean") {
      return <input type="checkbox" checked={value} onChange={(event) => changeProperty(name, event.target.checked)} />;
    }
    if (value.type === "Color3") {
      return <input aria-label={`Cor ${name}`} type="color" value={colorToHex(value)} onChange={(event) => changeProperty(name, hexToColor(event.target.value))} />;
    }
    if (value.type === "UDim2") {
      return <div className="grid grid-cols-4 gap-1">
        {(["x", "y"] as const).flatMap((axis) => (["scale", "offset"] as const).map((field) => (
          <input key={axis + field} aria-label={`${name} ${axis} ${field}`} type="number" step="any" value={value[axis][field]} onChange={(event) => {
            const next = { type: "UDim2" as const, x: axis === "x" ? { ...value.x, [field]: Number(event.target.value) } : value.x, y: axis === "y" ? { ...value.y, [field]: Number(event.target.value) } : value.y };
            changeProperty(name, next);
          }} />
        )))}
      </div>;
    }
    if (value.type === "UDim") {
      return <div className="grid grid-cols-2 gap-1">
        {(["scale", "offset"] as const).map((field) => <input key={field} aria-label={`${name} ${field}`} type="number" step="any" value={value[field]} onChange={(event) => changeProperty(name, { ...value, [field]: Number(event.target.value) })} />)}
      </div>;
    }
    if (value.type === "Vector2") {
      return <div className="grid grid-cols-2 gap-1">
        {(["x", "y"] as const).map((field) => <input key={field} aria-label={`${name} ${field}`} type="number" step="any" value={value[field]} onChange={(event) => changeProperty(name, { ...value, [field]: Number(event.target.value) })} />)}
      </div>;
    }
    if (value.type === "EnumItem") {
      return <input value={value.value} aria-label={`Membro de ${value.enumType}`} onChange={(event) => {
        if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(event.target.value)) changeProperty(name, { ...value, value: event.target.value });
      }} />;
    }
    return <span className="text-[10px] text-white/35">Tipo avançado · edição estruturada pendente</span>;
  };

  const changeUdim2 = (property: "Position" | "Size", axis: "x" | "y", field: "scale" | "offset", value: number) => {
    if (!selected) return;
    commit(updateAxis(document, selected.id, property, axis, field, value));
  };

  const layoutValue = getUdim2(selected?.properties.Position);
  const sizeValue = getUdim2(selected?.properties.Size);

  return (
    <main className="roforge-editor">
      <header className="roforge-topbar">
        <div className="flex min-w-0 items-center gap-3">
          <div className="roforge-brand-mark"><Shapes size={19} /></div>
          <div className="min-w-0"><div className="roforge-brand">ROFORGE</div><div className="roforge-subtitle">Roblox UI Forge</div></div>
          <span className="roforge-divider" />
          <input aria-label="Nome do documento" className="roforge-document-name" value={document.name} onChange={(event) => commit({ ...document, name: event.target.value })} />
          <span className="roforge-save-state">Local</span>
        </div>
        <div className="roforge-toolbar">
          <button type="button" title="Desfazer (Ctrl+Z)" onClick={undo} disabled={!past.length}><Undo2 size={16} /></button>
          <button type="button" title="Refazer (Ctrl+Shift+Z)" onClick={redo} disabled={!future.length}><Redo2 size={16} /></button>
          <span className="roforge-divider" />
          <button type="button" title="Diminuir zoom" onClick={() => setZoom((value) => Math.max(0.35, value - 0.1))}><ZoomOut size={16} /></button>
          <span className="roforge-zoom-label">{Math.round(zoom * 100)}%</span>
          <button type="button" title="Aumentar zoom" onClick={() => setZoom((value) => Math.min(1.5, value + 0.1))}><ZoomIn size={16} /></button>
          <button type="button" title="Ajustar zoom" onClick={() => { setZoom(0.8); if (scrollRef.current) { scrollRef.current.scrollLeft = 0; scrollRef.current.scrollTop = 0; } }}><Hand size={15} /></button>
          <button type="button" title="Ativar/desativar snapping de 8 px" className={snapEnabled ? "tool-active" : ""} onClick={() => setSnapEnabled((value) => !value)}>Snap</button>
          <button type="button" title="Mostrar/ocultar guias centrais" className={guidesEnabled ? "tool-active" : ""} onClick={() => setGuidesEnabled((value) => !value)}>Guias</button>
          <span className="roforge-divider" />
          <button type="button" className="roforge-export-button" disabled={!validation.success} onClick={() => { setExportMode("luau"); setExportOpen(true); }}><Code2 size={15} /> Exportar</button>
        </div>
      </header>

      <div className="roforge-workspace">
        <aside className="roforge-left-panel">
          <div className="roforge-panel-tabs">
            <button type="button" className={activeLeftTab === "assets" ? "active" : ""} onClick={() => setActiveLeftTab("assets")}><Shapes size={14} /> Elementos</button>
            <button type="button" className={activeLeftTab === "layers" ? "active" : ""} onClick={() => setActiveLeftTab("layers")}><Layers3 size={14} /> Camadas</button>
          </div>
          {activeLeftTab === "assets" ? <>
            <div className="roforge-panel-heading">Catálogo Roblox <span>{components.length}</span></div>
            <label className="roforge-search"><Search size={14} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar elemento..." /></label>
            <div className="roforge-assets-list">
              {filteredComponents.map((item) => (
                <button type="button" className="roforge-asset" key={item.className} draggable={item.className !== "ScreenGui"} onDragStart={(event) => { event.dataTransfer.setData("application/x-roforge-class", item.className); event.dataTransfer.effectAllowed = "copy"; }} onClick={() => addComponent(item.className)} disabled={item.className === "ScreenGui"} title={item.className === "ScreenGui" ? "ScreenGui é a raiz do documento" : item.description}>
                  <span className="roforge-asset-icon">{item.category === "text" ? <Type size={16} /> : item.category === "image" ? <ImageIcon size={16} /> : item.category === "layout" ? <AlignLeft size={16} /> : <Frame size={16} />}</span>
                  <span><strong>{item.className}</strong><small>{item.category}</small></span>
                  <Plus size={14} className="roforge-asset-add" />
                </button>
              ))}
              {!filteredComponents.length ? <p className="roforge-empty">Nenhum elemento encontrado.</p> : null}
            </div>
          </> : <>
            <div className="roforge-panel-heading">Hierarquia <span>{flattenNodes(document.root).length}</span></div>
            <div className="roforge-tree">{renderTree(document.root)}</div>
            <div className="roforge-panel-footer"><button type="button" onClick={deleteSelected} disabled={selectedId === document.root.id}><Trash2 size={13} /> Excluir selecionado</button></div>
          </>}
        </aside>

        <section className="roforge-canvas-area">
          <div className="roforge-canvas-toolbar">
            <div><MousePointer2 size={14} /><span>Design</span><span className="roforge-canvas-separator">/</span><span className="text-white/45">ScreenGui</span></div>
            <div><span className="roforge-dimension-label">960 × 540</span><span className="roforge-canvas-separator">·</span><span className="roforge-canvas-hint">Arraste para mover · canto para redimensionar</span></div>
          </div>
          <div className="roforge-canvas-scroll" ref={scrollRef}>
            <div className="roforge-artboard-wrap" style={{ width: 960 * zoom, height: 540 * zoom }}>
              <div
                className={`roforge-artboard ${spacePressedRef.current ? "pan-ready" : ""}` }
                style={{ transform: `scale(${zoom})` }}
                onPointerMove={(event) => {
                  if (panRef.current && scrollRef.current) {
                    const pan = panRef.current;
                    scrollRef.current.scrollLeft = pan.scrollLeft - (event.clientX - pan.x);
                    scrollRef.current.scrollTop = pan.scrollTop - (event.clientY - pan.y);
                    return;
                  }
                  movePointer(event);
                }}
                onPointerDownCapture={(event) => {
                  if (event.button === 1 || spacePressedRef.current) {
                    event.preventDefault();
                    panRef.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, scrollLeft: scrollRef.current?.scrollLeft ?? 0, scrollTop: scrollRef.current?.scrollTop ?? 0 };
                    event.currentTarget.setPointerCapture(event.pointerId);
                  }
                }}
                onPointerDown={(event) => { if (event.target === event.currentTarget) { setSelectedId(document.root.id); setSelectedIds([document.root.id]); } }}
                onPointerUp={(event) => { if (panRef.current?.pointerId === event.pointerId) { panRef.current = null; dragRef.current = null; } else endPointer(); }}
                onPointerCancel={() => { if (panRef.current) { panRef.current = null; dragRef.current = null; } else endPointer(); }}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  const className = event.dataTransfer.getData("application/x-roforge-class");
                  if (!className || className === "ScreenGui") return;
                  const rect = event.currentTarget.getBoundingClientRect();
                  insertComponent(className, { x: (event.clientX - rect.left) / zoom, y: (event.clientY - rect.top) / zoom });
                }}
                role="application"
                tabIndex={0}
                onKeyDown={(event) => { if (event.key === "Escape") setSelectedId(document.root.id); }}
                aria-label="Canvas de edição da interface Roblox"
              >
                <div className="roforge-artboard-label">SCREEN GUI · 960 × 540</div>
                {guidesEnabled ? <div className="roforge-guide-x" /><div className="roforge-guide-y" /> : null}
                {document.root.children.map((node) => (
                  <RenderNode key={node.id} node={node} selectedId={selectedId} selectedIds={selectedIds} onSelect={(id) => { setSelectedId(id); setSelectedIds((ids) => ids.includes(id) ? ids : [id]); }} onPointerStart={beginPointer} />
                ))}
                {!document.root.children.length ? (
                  <div className="roforge-empty-canvas"><div><Plus size={24} /><strong>Comece adicionando um elemento</strong><span>Escolha Frame, TextLabel, Button ou outro componente no painel esquerdo.</span></div></div>
                ) : null}
              </div>
            </div>
          </div>
          <div className="roforge-statusbar">
            <span><span className={`roforge-status-dot ${validation.success ? "" : "invalid"}`} /> {validation.success ? "Documento válido" : "Documento contém propriedades inválidas"}</span>
            <span>{flattenNodes(document.root).length} instâncias · Schema 1.0</span>
          </div>
        </section>

        <aside className="roforge-right-panel">
          <div className="roforge-inspector-header"><Settings2 size={15} /> <strong>Inspetor</strong><span>{selected?.className}</span></div>
          {selected ? <>
            <section className="roforge-inspector-section">
              <div className="roforge-section-title">Identidade</div>
              <PropertyRow label="Nome"><input value={selected.name} onChange={(event) => commit(renameNode(document, selected.id, event.target.value))} /></PropertyRow>
              <PropertyRow label="Classe"><span className="roforge-class-value">{selected.className}</span></PropertyRow>
              {selected.id !== document.root.id ? <PropertyRow label="Visível"><input type="checkbox" checked={getBoolean(selected.properties.Visible)} onChange={(event) => changeProperty("Visible", event.target.checked)} /></PropertyRow> : null}
            </section>

            {selected.id !== document.root.id && selected.properties.Position ? (
              <section className="roforge-inspector-section">
                <div className="roforge-section-title">Posição</div>
                <div className="roforge-xy-grid">
                  <span>X scale</span><input type="number" step="any" value={layoutValue.x.scale} onChange={(event) => changeUdim2("Position", "x", "scale", Number(event.target.value))} />
                  <span>X px</span><input type="number" value={layoutValue.x.offset} onChange={(event) => changeUdim2("Position", "x", "offset", Number(event.target.value))} />
                  <span>Y scale</span><input type="number" step="any" value={layoutValue.y.scale} onChange={(event) => changeUdim2("Position", "y", "scale", Number(event.target.value))} />
                  <span>Y px</span><input type="number" value={layoutValue.y.offset} onChange={(event) => changeUdim2("Position", "y", "offset", Number(event.target.value))} />
                </div>
                <div className="roforge-section-title mt-4">Dimensões</div>
                <div className="roforge-xy-grid">
                  <span>W scale</span><input type="number" step="any" value={sizeValue.x.scale} onChange={(event) => changeUdim2("Size", "x", "scale", Number(event.target.value))} />
                  <span>W px</span><input type="number" value={sizeValue.x.offset} onChange={(event) => changeUdim2("Size", "x", "offset", Number(event.target.value))} />
                  <span>H scale</span><input type="number" step="any" value={sizeValue.y.scale} onChange={(event) => changeUdim2("Size", "y", "scale", Number(event.target.value))} />
                  <span>H px</span><input type="number" value={sizeValue.y.offset} onChange={(event) => changeUdim2("Size", "y", "offset", Number(event.target.value))} />
                </div>
              </section>
            ) : null}

            {selected.properties.BackgroundColor3 !== undefined ? (
              <section className="roforge-inspector-section">
                <div className="roforge-section-title">Aparência</div>
                <PropertyRow label="Cor de fundo"><input type="color" value={colorToHex(selected.properties.BackgroundColor3)} onChange={(event) => changeProperty("BackgroundColor3", hexToColor(event.target.value))} /></PropertyRow>
                <PropertyRow label="Transparência"><input type="range" min="0" max="1" step="0.01" value={getNumber(selected.properties.BackgroundTransparency)} onChange={(event) => changeProperty("BackgroundTransparency", Number(event.target.value))} /></PropertyRow>
              </section>
            ) : null}

            {selected.properties.Text !== undefined ? (
              <section className="roforge-inspector-section">
                <div className="roforge-section-title">Texto</div>
                <PropertyRow label="Conteúdo"><textarea rows={3} value={getText(selected.properties.Text)} onChange={(event) => changeProperty("Text", event.target.value)} /></PropertyRow>
                {selected.properties.TextSize !== undefined ? <PropertyRow label="Tamanho"><input type="number" min="1" max="200" value={getNumber(selected.properties.TextSize, 18)} onChange={(event) => changeProperty("TextSize", Number(event.target.value))} /></PropertyRow> : null}
                {selected.properties.TextColor3 !== undefined ? <PropertyRow label="Cor do texto"><input type="color" value={colorToHex(selected.properties.TextColor3)} onChange={(event) => changeProperty("TextColor3", hexToColor(event.target.value))} /></PropertyRow> : null}
              </section>
            ) : null}

            {activeComponent ? (
              <section className="roforge-inspector-section">
                <div className="roforge-section-title">Propriedades Roblox</div>
                <p className="roforge-inspector-description">{activeComponent.description}</p>
                {getComponentProperties(activeComponent.className).filter((property) => !["Visible", "BackgroundColor3", "BackgroundTransparency", "Text", "TextSize", "TextColor3"].includes(property.name)).map((property) => {
                  const value = selected.properties[property.name];
                  if (value === undefined) return <div key={property.name} className="roforge-undefined-property"><span>{property.name}</span><small>{property.type} · não definida</small></div>;
                  return <PropertyRow key={property.name} label={property.name}>{renderPropertyEditor(property.name, value)}</PropertyRow>;
                })}
                <a className="roforge-doc-link" href={activeComponent.sourceUrl} target="_blank" rel="noreferrer">Documentação oficial Roblox <ArrowDownToLine size={12} /></a>
              </section>
            ) : null}
          </> : <div className="roforge-empty">Selecione uma instância para editar suas propriedades.</div>}
        </aside>
      </div>

      {exportOpen ? (
        <div className="roforge-modal-backdrop" role="presentation" onClick={() => setExportOpen(false)}>
          <section className="roforge-export-modal" role="dialog" aria-modal="true" aria-label="Exportar documento" onClick={(event) => event.stopPropagation()}>
            <header><div><strong>Exportar interface</strong><span>Documento Roblox estruturado</span></div><button type="button" onClick={() => setExportOpen(false)} aria-label="Fechar"><X size={18} /></button></header>
            <div className="roforge-export-tabs">
              <button type="button" className={exportMode === "luau" ? "active" : ""} onClick={() => setExportMode("luau")}><Code2 size={14} /> Luau</button>
              <button type="button" className={exportMode === "json" ? "active" : ""} onClick={() => setExportMode("json")}><FileJson size={14} /> JSON</button>
            </div>
            <pre>{exportContent}</pre>
            <footer>
              <button type="button" onClick={() => downloadFile(exportMode === "luau" ? "roforge-ui.lua" : "roforge-ui.json", exportContent, exportMode === "luau" ? "text/plain" : "application/json")}><ArrowDownToLine size={14} /> Baixar arquivo</button>
              <button type="button" className="primary" onClick={() => { void navigator.clipboard?.writeText(exportContent); }}><Copy size={14} /> Copiar</button>
            </footer>
          </section>
        </div>
      ) : null}
    </main>
  );
}
