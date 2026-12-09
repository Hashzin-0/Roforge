import type { UiSpatial3D } from "./schema";

export const DEFAULT_SPATIAL3D: UiSpatial3D = {
  partName: "PanelPart",
  face: "Front",
  position: { x: 0, y: 4, z: 0 },
  rotation: { x: 0, y: 0, z: 0 },
  size: { x: 12, y: 6.75, z: 0.5 },
  pixelsPerStud: 80,
  anchored: true,
  canCollide: false,
  transparency: 0,
  alwaysOnTop: false,
  lightInfluence: 0
};

export function surfaceDimensions(config: UiSpatial3D): { width: number; height: number; studsWidth: number; studsHeight: number } {
  const { x, y, z } = config.size;
  const isSide = config.face === "Left" || config.face === "Right";
  const isTop = config.face === "Top" || config.face === "Bottom";
  const studsWidth = isSide ? z : x;
  const studsHeight = isTop ? z : y;
  return {
    studsWidth, studsHeight,
    width: Math.max(1, Math.round(studsWidth * config.pixelsPerStud)),
    height: Math.max(1, Math.round(studsHeight * config.pixelsPerStud))
  };
}

export const SURFACE_FACES = ["Front", "Back", "Left", "Right", "Top", "Bottom"] as const;

export function faceTransform(config: UiSpatial3D, scale: number): string {
  const half = (axis: "x" | "y" | "z") => config.size[axis] * scale / 2;
  switch (config.face) {
    case "Front": return "translateZ(" + half("z") + "px)";
    case "Back": return "rotateY(180deg) translateZ(" + half("z") + "px)";
    case "Right": return "rotateY(90deg) translateZ(" + half("x") + "px)";
    case "Left": return "rotateY(-90deg) translateZ(" + half("x") + "px)";
    case "Top": return "rotateX(-90deg) translateZ(" + half("y") + "px)";
    case "Bottom": return "rotateX(90deg) translateZ(" + half("y") + "px)";
  }
}
