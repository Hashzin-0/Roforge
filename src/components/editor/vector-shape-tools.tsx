"use client";

import { useRef, useState, type PointerEvent } from "react";
import { Circle, MousePointer2, Pencil, Pentagon, Square, Triangle } from "lucide-react";
import type { VectorShape } from "@/lib/ui/schema";

export type VectorShapeTool = "select" | "rect" | "ellipse" | "triangle" | "trapezoid" | "polygon" | "freeform";
export type VectorShapeBounds = { left: number; top: number; width: number; height: number };

const toolButtons: Array<{ id: VectorShapeTool; label: string; icon: typeof MousePointer2 }> = [
  { id: "select", label: "Selecionar", icon: MousePointer2 },
  { id: "rect", label: "Retângulo", icon: Square },
  { id: "ellipse", label: "Elipse", icon: Circle },
  { id: "triangle", label: "Triângulo", icon: Triangle },
  { id: "trapezoid", label: "Trapézio", icon: Pentagon },
  { id: "polygon", label: "Polígono", icon: Pentagon },
  { id: "freeform", label: "Laço / forma livre", icon: Pencil }
];

type Point = { x: number; y: number };
type Draft = { tool: Exclude<VectorShapeTool, "select">; points: Point[]; current: Point };

function normalizedPoints(tool: Draft["tool"], points: Point[], bounds: VectorShapeBounds): Point[] {
  if (tool === "freeform") {
    return points.map((point) => ({
      x: Math.min(1, Math.max(0, (point.x - bounds.left) / bounds.width)),
      y: Math.min(1, Math.max(0, (point.y - bounds.top) / bounds.height))
    }));
  }
  if (tool === "ellipse") return Array.from({ length: 48 }, (_, index) => {
    const angle = (index / 48) * Math.PI * 2;
    return { x: 0.5 + Math.cos(angle) * 0.5, y: 0.5 + Math.sin(angle) * 0.5 };
  });
  if (tool === "triangle") return [{ x: 0.5, y: 0 }, { x: 1, y: 1 }, { x: 0, y: 1 }];
  if (tool === "trapezoid") return [{ x: 0.2, y: 0 }, { x: 0.8, y: 0 }, { x: 1, y: 1 }, { x: 0, y: 1 }];
  if (tool === "polygon") return Array.from({ length: 6 }, (_, index) => {
    const angle = -Math.PI / 2 + (index / 6) * Math.PI * 2;
    return { x: 0.5 + Math.cos(angle) * 0.5, y: 0.5 + Math.sin(angle) * 0.5 };
  });
  return [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: 1 }, { x: 0, y: 1 }];
}

export function VectorShapeToolbar({ activeTool, onChange }: {
  activeTool: VectorShapeTool;
  onChange: (tool: VectorShapeTool) => void;
}) {
  return <div className="roforge-vector-tools" aria-label="Ferramentas vetoriais">
    {toolButtons.map(({ id, label, icon: Icon }) => (
      <button key={id} type="button" title={label} aria-label={label}
        className={activeTool === id ? "tool-active" : ""}
        aria-pressed={activeTool === id} onClick={() => onChange(id)}>
        <Icon size={14} />
      </button>
    ))}
  </div>;
}

export function VectorShapeOverlay({ activeTool, zoom, onCreate }: {
  activeTool: VectorShapeTool;
  zoom: number;
  onCreate: (shape: VectorShape, bounds: VectorShapeBounds) => void;
}) {
  const [draft, setDraft] = useState<Draft | null>(null);
  const startRef = useRef<Draft | null>(null);
  if (activeTool === "select") return null;

  const pointFromEvent = (event: PointerEvent<HTMLDivElement>): Point => {
    const rect = event.currentTarget.getBoundingClientRect();
    return {
      x: Math.min(960, Math.max(0, (event.clientX - rect.left) / zoom)),
      y: Math.min(540, Math.max(0, (event.clientY - rect.top) / zoom))
    };
  };

  const finish = (event: PointerEvent<HTMLDivElement>) => {
    const current = startRef.current;
    if (!current) return;
    const last = pointFromEvent(event);
    const points = current.tool === "freeform" ? [...current.points, last] : [current.points[0], last];
    const xs = points.map((point) => point.x);
    const ys = points.map((point) => point.y);
    const left = Math.min(...xs), top = Math.min(...ys);
    const width = Math.max(8, Math.max(...xs) - left);
    const height = Math.max(8, Math.max(...ys) - top);
    if (current.tool === "freeform" && points.length < 3) { startRef.current = null; setDraft(null); return; }
    const bounds = { left, top, width, height };
    onCreate({
      kind: current.tool === "freeform" ? "freeform" : "polygon",
      points: normalizedPoints(current.tool, points, bounds),
      fill: "#9fc875",
      stroke: "#d8edc1",
      strokeWidth: 2
    }, bounds);
    startRef.current = null;
    setDraft(null);
  };

  const previewBounds = draft ? {
    left: Math.min(draft.points[0].x, draft.current.x),
    top: Math.min(draft.points[0].y, draft.current.y),
    width: Math.max(8, Math.abs(draft.current.x - draft.points[0].x)),
    height: Math.max(8, Math.abs(draft.current.y - draft.points[0].y))
  } : null;
  const previewPoints = draft && previewBounds ? normalizedPoints(draft.tool,
    draft.tool === "freeform" ? [...draft.points, draft.current] : [draft.points[0], draft.current],
    previewBounds) : [];

  return <div className="roforge-vector-overlay"
    onPointerDown={(event) => {
      event.preventDefault();
      const point = pointFromEvent(event);
      const next: Draft = { tool: activeTool, points: [point], current: point };
      startRef.current = next;
      setDraft(next);
      event.currentTarget.setPointerCapture(event.pointerId);
    }}
    onPointerMove={(event) => {
      const current = startRef.current;
      if (!current) return;
      const point = pointFromEvent(event);
      const points = current.tool === "freeform" && Math.hypot(point.x - current.current.x, point.y - current.current.y) >= 2
        ? [...current.points, point] : current.points;
      const next = { ...current, points, current: point };
      startRef.current = next;
      setDraft(next);
    }}
    onPointerUp={finish}
    onPointerCancel={() => { startRef.current = null; setDraft(null); }}
    aria-label="Desenhar forma no canvas">
    {draft && previewBounds ? <svg viewBox="0 0 960 540" preserveAspectRatio="none" className="roforge-vector-draft">
      <polygon points={previewPoints.map((point) =>
        `${previewBounds.left + point.x * previewBounds.width} ${previewBounds.top + point.y * previewBounds.height}`
      ).join(" ")} fill="#9fc875" fillOpacity=".32" stroke="#d8edc1" strokeWidth="2" />
    </svg> : null}
  </div>;
}
