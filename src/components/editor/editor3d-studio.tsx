"use client";

import { useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import type { UiSpatial3D } from "@/lib/ui/schema";
import { DEFAULT_SPATIAL3D, SURFACE_FACES, faceTransform, surfaceDimensions } from "@/lib/ui/editor3d";

export type SpatialView = "spatial" | "surface" | "split";

export function Editor3DStudio({
  config, onChange, view, onViewChange
}: {
  config: UiSpatial3D | undefined;
  onChange: (value: UiSpatial3D) => void;
  view: SpatialView;
  onViewChange: (view: SpatialView) => void;
}) {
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
  config, children, onMove
}: {
  config: UiSpatial3D;
  children: ReactNode;
  onMove: (position: UiSpatial3D["position"]) => void;
}) {
  const [orbit, setOrbit] = useState({ x: -14, y: -22 });
  const [zoom, setZoom] = useState(0.72);
  const gesture = useRef<{ id: number; x: number; y: number; start: { x: number; y: number }; kind: "orbit" | "move" } | null>(null);
  const dims = surfaceDimensions(config);
  const units = 55;
  const width = dims.studsWidth * units;
  const height = dims.studsHeight * units;
  const depth = config.size.z * units;
  const panelSize = { width: dims.width, height: dims.height };
  const onDown = (event: ReactPointerEvent<HTMLDivElement>, kind: "orbit" | "move") => {
    if (event.button !== 0 && event.pointerType !== "touch") return;
    gesture.current = {
      id: event.pointerId, x: event.clientX, y: event.clientY,
      start: kind === "orbit" ? { ...orbit } : { x: config.position.x, y: config.position.y },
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
  const partTransform = "translate3d(" + config.position.x * units + "px, " + -config.position.y * units +
    "px, " + config.position.z * units + "px) rotateZ(" + config.rotation.z +
    "deg) rotateY(" + config.rotation.y + "deg) rotateX(" + config.rotation.x + "deg)";
  const surfaceTransform = faceTransform(config, units);
  const baseWidth = config.size.x * units;
  const baseHeight = config.size.y * units;
  return <div className="roforge-3d-scene" role="application" aria-label="Viewport espacial Editor3D: arraste o fundo para orbitar e use o gizmo para mover a Part"
    onPointerDown={(event) => { if (event.target === event.currentTarget) onDown(event, "orbit"); }}
    onPointerMove={onMovePointer} onPointerUp={done} onPointerCancel={done}
    onWheel={(event) => { setZoom((value) => Math.min(1.5, Math.max(0.25, value - Math.sign(event.deltaY) * 0.06))); }}>
    <div className="roforge-3d-background" onPointerDown={(event) => onDown(event, "orbit")} />
    <div className="roforge-3d-axis" aria-hidden="true"><span>X</span><span>Y</span><span>Z</span></div>
    <div className="roforge-3d-scene-controls">
      <button type="button" onClick={() => { setOrbit({ x: -14, y: -22 }); setZoom(0.72); }}>Centralizar câmera</button>
      <span>Zoom: {Math.round(zoom * 100)}%</span>
    </div>
    <div className="roforge-3d-camera" style={{ transform: "rotateX(" + orbit.x + "deg) rotateY(" + orbit.y + "deg) scale(" + zoom + ")" }}>
      <div className="roforge-3d-object" style={{ transform: partTransform }}>
        <div className="roforge-3d-part" style={{ width: baseWidth, height: baseHeight, marginLeft: -baseWidth / 2, marginTop: -baseHeight / 2,
          opacity: 1 - config.transparency, transform: "translateZ(" + -depth / 2 + "px)" }} />
        <div className="roforge-3d-surface-plane" style={{ width, height, marginLeft: -width / 2, marginTop: -height / 2, transform: surfaceTransform }}>
          <div className="roforge-3d-surface-content" style={{ width: panelSize.width, height: panelSize.height, transform: "scale(" + width / panelSize.width + ", " + height / panelSize.height + ")" }}>
            {children}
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
      </div>
    </div>
    <div className="roforge-3d-status">Workspace / {config.partName} / SurfaceGui · {config.face} · {dims.width}×{dims.height}</div>
  </div>;
}
