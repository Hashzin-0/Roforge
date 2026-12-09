"use client";

import { useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import type { UiSpatial3D } from "@/lib/ui/schema";
import { components } from "@/lib/registry/components";
import { DEFAULT_SPATIAL3D, SURFACE_FACES, faceTransform, surfaceDimensions } from "@/lib/ui/editor3d";
import { clientPointOnSurface, type SurfacePoint, type SurfaceQuad } from "@/lib/ui/surface-projection";

export type SpatialView = "spatial" | "surface" | "split";

export function Editor3DStudio({
  config, onChange, view, onViewChange, onAddComponent, onImportImage
}: {
  config: UiSpatial3D | undefined;
  onChange: (value: UiSpatial3D) => void;
  view: SpatialView;
  onViewChange: (view: SpatialView) => void;
  onAddComponent: (className: string) => void;
  onImportImage: () => void;
}) {
  const [componentQuery, setComponentQuery] = useState("");
  const spatial = config ?? DEFAULT_SPATIAL3D;
  const dims = surfaceDimensions(spatial);
  const vector = (key: "position" | "rotation" | "size", label: string, step: number) => (
    <fieldset className="roforge-3d-fieldset">
      <legend>{label}</legend>
      <div className="roforge-3d-vector">
        {(["x", "y", "z"] as const).map((axis) => (
          <label key={axis}>{axis.toUpperCase()}
            <input type="number" value={spatial[key][axis]} step={step} min={key === "size" ? 0.05 : key === "position" ? -512 : -360}
              max={key === "size" ? 512 : key === "position" ? 512 : 360}
              onChange={(event) => {
                const value = Number(event.target.value);
                if (!Number.isFinite(value)) return;
                const bounded = Math.min(key === "size" ? 512 : key === "position" ? 512 : 360,
                  Math.max(key === "size" ? 0.05 : key === "position" ? -512 : -360, value));
                onChange({ ...spatial, [key]: { ...spatial[key], [axis]: bounded } });
              }} />
          </label>
        ))}
      </div>
    </fieldset>
  );
  return <div className="roforge-3d-editor">
    <div className="roforge-panel-heading">Editor3D <span>SurfaceGui</span></div>
    <p className="roforge-inspector-description">A Part define a superfície física. A mesma hierarquia de componentes da ScreenGui é projetada na face selecionada.</p>
    {!config ? <button type="button" className="roforge-image-import" onClick={() => onChange({ ...DEFAULT_SPATIAL3D })}>Criar PanelPart + SurfaceGui</button> : null}

    <div className="roforge-3d-component-panel">
      <div className="roforge-panel-heading">Elementos da SurfaceGui <span>nativos</span></div>
      <button type="button" className="roforge-image-import" onClick={onImportImage}>Importar imagem</button>
      <label>Buscar componente
        <input value={componentQuery} onChange={(event) => setComponentQuery(event.target.value)}
          placeholder="Frame, TextButton, UICorner..." aria-label="Buscar componente da Editor3D" />
      </label>
      <div className="roforge-3d-component-list">
        {components.filter((item) => item.className !== "ScreenGui" &&
          (item.className.toLowerCase().includes(componentQuery.toLowerCase()) ||
            item.category.toLowerCase().includes(componentQuery.toLowerCase())))
          .map((item) => <button key={item.className} type="button" onClick={() => onAddComponent(item.className)}
            className="roforge-3d-component-item" title={item.description}>
            <strong>{item.className}</strong><small>{item.category}</small>
          </button>)}
      </div>
      <p className="roforge-inspector-description">Selecione o contêiner na superfície ou na árvore Camadas para inserir elementos filhos. Para arrasto preciso, utilize Superfície 2D.</p>
    </div>

    <div className="roforge-export-tabs" role="group" aria-label="Visualização Editor3D">
      <button type="button" className={view === "spatial" ? "active" : ""} onClick={() => onViewChange("spatial")}>Espacial</button>
      <button type="button" className={view === "surface" ? "active" : ""} onClick={() => onViewChange("surface")}>Superfície 2D</button>
      <button type="button" className={view === "split" ? "active" : ""} onClick={() => onViewChange("split")}>Dividida</button>
    </div>
    <label>Nome da Part
      <input value={spatial.partName} maxLength={100} onChange={(event) => onChange({ ...spatial, partName: event.target.value })} />
    </label>
    <label>Face da SurfaceGui
      <select value={spatial.face} onChange={(event) => onChange({ ...spatial, face: event.target.value as UiSpatial3D["face"] })}>
        {SURFACE_FACES.map((face) => <option key={face} value={face}>{face}</option>)}
      </select>
    </label>
    {vector("position", "Position (studs)", 0.25)}
    {vector("rotation", "Orientation (graus)", 5)}
    {vector("size", "Size (studs)", 0.25)}
    <label>PixelsPerStud
      <input type="number" min={8} max={256} step={1} value={spatial.pixelsPerStud}
        onChange={(event) => {
          const value = Number(event.target.value);
          if (Number.isFinite(value)) onChange({ ...spatial, pixelsPerStud: Math.min(256, Math.max(8, Math.round(value))) });
        }} />
    </label>
    <p className="roforge-inspector-description">Canvas: {dims.width} × {dims.height} pixels (face {spatial.face}).</p>
    <label>Transparência da Part
      <input type="range" min={0} max={1} step={0.05} value={spatial.transparency}
        onChange={(event) => onChange({ ...spatial, transparency: Number(event.target.value) })} />
      <span>{spatial.transparency.toFixed(2)}</span>
    </label>
    <label>LightInfluence
      <input type="range" min={0} max={1} step={0.05} value={spatial.lightInfluence}
        onChange={(event) => onChange({ ...spatial, lightInfluence: Number(event.target.value) })} />
    </label>
    <label className="roforge-3d-checkbox"><input type="checkbox" checked={spatial.anchored} onChange={(event) => onChange({ ...spatial, anchored: event.target.checked })} /> Anchored</label>
    <label className="roforge-3d-checkbox"><input type="checkbox" checked={spatial.canCollide} onChange={(event) => onChange({ ...spatial, canCollide: event.target.checked })} /> CanCollide</label>
    <label className="roforge-3d-checkbox"><input type="checkbox" checked={spatial.alwaysOnTop} onChange={(event) => onChange({ ...spatial, alwaysOnTop: event.target.checked })} /> AlwaysOnTop</label>
    <button type="button" className="roforge-image-import" onClick={() => onChange({ ...DEFAULT_SPATIAL3D })}>Restaurar Part</button>
    <p className="roforge-inspector-description">No modo estático, o pacote inclui a ScreenGui original no StarterGui, a Part com SurfaceGui no Workspace e um plugin de sincronização opcional para o Studio. No modo script, tudo é construído em Luau.</p>
  </div>;
}

export function Editor3DViewport({
  config, children, onMove, onSurfacePointerMove, onSurfacePointerEnd, onSurfaceDrop
}: {
  config: UiSpatial3D;
  children: (pointFromClient: (clientX: number, clientY: number) => SurfacePoint | null) => ReactNode;
  onMove: (position: UiSpatial3D["position"]) => void;
  onSurfacePointerMove?: (event: ReactPointerEvent<HTMLDivElement>) => void;
  onSurfacePointerEnd?: () => void;
  onSurfaceDrop?: (className: string, point: SurfacePoint) => void;
}) {
  const cornerRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [orbit, setOrbit] = useState({ x: -14, y: -22 });
  const [zoom, setZoom] = useState(0.72);
  const [focus, setFocus] = useState(() => ({ ...config.position }));
  const gesture = useRef<{ id: number; x: number; y: number; start: { x: number; y: number; z: number }; kind: "orbit" | "move" | "moveZ" } | null>(null);
  const dims = surfaceDimensions(config);
  const units = 55;
  const width = dims.studsWidth * units;
  const height = dims.studsHeight * units;
  const depth = config.size.z * units;
  // The shared Editor2D document is authored in a 960x540 local coordinate system.
  // Map those coordinates onto the physical face; do not base editing on a projected bounding box.
  const panelSize = { width: 960, height: 540 };
  const pointFromClient = (clientX: number, clientY: number): SurfacePoint | null => {
    const corners = cornerRefs.current.map((element) => element?.getBoundingClientRect());
    if (corners.length !== 4 || corners.some((rect) => !rect)) return null;
    const quad = corners.map((rect) => ({ x: rect!.left, y: rect!.top })) as unknown as SurfaceQuad;
    return clientPointOnSurface(quad, { x: clientX, y: clientY }, panelSize);
  };
  const onDown = (event: ReactPointerEvent<HTMLDivElement>, kind: "orbit" | "move" | "moveZ") => {
    if (event.button !== 0 && event.pointerType !== "touch") return;
    gesture.current = {
      id: event.pointerId, x: event.clientX, y: event.clientY,
      start: kind === "orbit" ? { ...orbit, z: 0 } : { ...config.position },
      kind
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    event.preventDefault();
    event.stopPropagation();
  };
  const onMovePointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    const current = gesture.current;
    if (!current || current.id !== event.pointerId) return;
    const dx = event.clientX - current.x;
    const dy = event.clientY - current.y;
    if (current.kind === "orbit") {
      setOrbit({ x: Math.min(80, Math.max(-80, current.start.x - dy * 0.35)), y: current.start.y + dx * 0.35 });
    } else if (current.kind === "moveZ") {
      onMove({ ...config.position,
        z: Math.round(Math.min(512, Math.max(-512, current.start.z + dy / (units * zoom))) * 4) / 4 });
    } else {
      onMove({
        ...config.position,
        x: Math.round(Math.min(512, Math.max(-512, current.start.x + dx / (units * zoom))) * 4) / 4,
        y: Math.round(Math.min(512, Math.max(-512, current.start.y - dy / (units * zoom))) * 4) / 4
      });
    }
  };
  const done = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (gesture.current?.id === event.pointerId) gesture.current = null;
  };
  const partTransform = "translate3d(" + (config.position.x - focus.x) * units + "px, " + -(config.position.y - focus.y) * units +
    "px, " + -(config.position.z - focus.z) * units + "px) rotateZ(" + config.rotation.z +
    "deg) rotateY(" + config.rotation.y + "deg) rotateX(" + config.rotation.x + "deg)";
  const surfaceTransform = faceTransform(config, units);
  const baseWidth = config.size.x * units;
  const baseHeight = config.size.y * units;
  const faces = [
    { id: "front", width: baseWidth, height: baseHeight, transform: "translateZ(" + depth / 2 + "px)" },
    { id: "back", width: baseWidth, height: baseHeight, transform: "rotateY(180deg) translateZ(" + depth / 2 + "px)" },
    { id: "right", width: depth, height: baseHeight, transform: "rotateY(90deg) translateZ(" + baseWidth / 2 + "px)" },
    { id: "left", width: depth, height: baseHeight, transform: "rotateY(-90deg) translateZ(" + baseWidth / 2 + "px)" },
    { id: "top", width: baseWidth, height: depth, transform: "rotateX(90deg) translateZ(" + baseHeight / 2 + "px)" },
    { id: "bottom", width: baseWidth, height: depth, transform: "rotateX(-90deg) translateZ(" + baseHeight / 2 + "px)" }
  ];
  return <div className="roforge-3d-scene" role="application" aria-label="Viewport espacial Editor3D: arraste o fundo para orbitar e use o gizmo para mover a Part"
    onPointerDown={(event) => { if (event.target === event.currentTarget) onDown(event, "orbit"); }}
    onPointerMove={(event) => { onMovePointer(event); onSurfacePointerMove?.(event); }}
    onPointerUp={(event) => { done(event); onSurfacePointerEnd?.(); }}
    onPointerCancel={(event) => { done(event); onSurfacePointerEnd?.(); }}
    onDragOver={(event) => { if (onSurfaceDrop) event.preventDefault(); }}
    onDrop={(event) => {
      event.preventDefault();
      const className = event.dataTransfer.getData("application/x-roforge-class");
      if (!className || className === "ScreenGui") return;
      const point = pointFromClient(event.clientX, event.clientY);
      if (point) onSurfaceDrop?.(className, point);
    }}
    onWheel={(event) => { setZoom((value) => Math.min(1.5, Math.max(0.25, value - Math.sign(event.deltaY) * 0.06))); }}>
    <div className="roforge-3d-background" onPointerDown={(event) => onDown(event, "orbit")} />
    <div className="roforge-3d-axis" aria-hidden="true"><span>X</span><span>Y</span><span>Z</span></div>
    <div className="roforge-3d-scene-controls">
      <button type="button" onClick={() => { setOrbit({ x: -14, y: -22 }); setZoom(0.72); setFocus({ ...config.position }); }}>Centralizar câmera</button>
      <span>Zoom: {Math.round(zoom * 100)}%</span>
    </div>
    <div className="roforge-3d-camera" style={{ transform: "rotateX(" + orbit.x + "deg) rotateY(" + orbit.y + "deg) scale(" + zoom + ")" }}>
      <div className="roforge-3d-object" style={{ transform: partTransform }}>
        {faces.map((face) => <div key={face.id} className="roforge-3d-part" style={{ width: face.width, height: face.height,
          marginLeft: -face.width / 2, marginTop: -face.height / 2,
          opacity: 1 - config.transparency, transform: face.transform }} />)}
        <div className="roforge-3d-surface-plane" style={{ width, height, marginLeft: -width / 2, marginTop: -height / 2, transform: surfaceTransform }}>
          <div className="roforge-3d-surface-content" style={{ width: panelSize.width, height: panelSize.height, transform: "scale(" + width / panelSize.width + ", " + height / panelSize.height + ")" }}>
            {[
              { left: 0, top: 0 }, { left: panelSize.width, top: 0 },
              { left: panelSize.width, top: panelSize.height }, { left: 0, top: panelSize.height }
            ].map((corner, index) => <span key={index} aria-hidden="true" className="roforge-3d-corner-probe"
              ref={(element) => { cornerRefs.current[index] = element; }}
              style={{ left: corner.left, top: corner.top }} />)}
            {children(pointFromClient)}
          </div>
        </div>
        <div className="roforge-3d-move-gizmo" role="button" tabIndex={0} aria-label="Mover Part nos eixos X e Y"
          onPointerDown={(event) => onDown(event, "move")} onPointerMove={onMovePointer} onPointerUp={done} onPointerCancel={done}
          onKeyDown={(event) => {
            const delta = event.shiftKey ? 1 : 0.25;
            if (event.key === "ArrowRight") onMove({ ...config.position, x: config.position.x + delta });
            if (event.key === "ArrowLeft") onMove({ ...config.position, x: config.position.x - delta });
            if (event.key === "ArrowUp") onMove({ ...config.position, y: config.position.y + delta });
            if (event.key === "ArrowDown") onMove({ ...config.position, y: config.position.y - delta });
          }}>✥</div>
        <div className="roforge-3d-move-z" role="button" tabIndex={0} aria-label="Mover Part no eixo Z"
          onPointerDown={(event) => onDown(event, "moveZ")}
          onKeyDown={(event) => {
            if (event.key === "PageUp" || event.key === "PageDown") {
              event.preventDefault();
              const delta = event.shiftKey ? 1 : 0.25;
              onMove({ ...config.position, z: Math.min(512, Math.max(-512, config.position.z + (event.key === "PageUp" ? delta : -delta))) });
            }
          }}>Z</div>
      </div>
    </div>
    <div className="roforge-3d-status">Workspace / {config.partName} / SurfaceGui · {config.face} · {dims.width}×{dims.height}</div>
  </div>;
}
