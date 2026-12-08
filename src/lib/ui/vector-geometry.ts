import type { VectorShape } from "./schema";

export function buildVectorPath(shape: VectorShape): string {
  const points = shape.points;
  if (!points.length) return "";
  const coord = (point: { x: number; y: number }) => (point.x * 1000) + " " + (point.y * 1000);
  let path = "M " + coord(points[0]);
  const appendSegment = (from: typeof points[number], to: typeof points[number]) => {
    if (from.outHandle || to.inHandle) path += " C " + coord(from.outHandle ?? from) + " " + coord(to.inHandle ?? to) + " " + coord(to);
    else path += " L " + coord(to);
  };
  for (let index = 1; index < points.length; index += 1) appendSegment(points[index - 1], points[index]);
  if (shape.closed !== false && points.length > 2) {
    appendSegment(points[points.length - 1], points[0]);
    path += " Z";
  }
  return path;
}

export function isVectorShapeClosed(shape: VectorShape): boolean {
  return shape.closed !== false;
}
