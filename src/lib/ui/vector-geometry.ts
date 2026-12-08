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


export type VectorCornerRadii = {
  topLeft?: number;
  topRight?: number;
  bottomRight?: number;
  bottomLeft?: number;
};

/** Rounds polygon vertices for vector previews and raster export.
 * Paths with Bézier handles retain their authored geometry.
 */
export function buildRoundedVectorPath(shape: VectorShape, radii: VectorCornerRadii): string {
  if (shape.closed === false || shape.points.length < 3 ||
      shape.points.some((point) => point.inHandle || point.outHandle)) return buildVectorPath(shape);
  const points = shape.points;
  const centerX = points.reduce((sum, point) => sum + point.x, 0) / points.length;
  const centerY = points.reduce((sum, point) => sum + point.y, 0) / points.length;
  const rounded = points.map((point, index) => {
    const previous = points[(index - 1 + points.length) % points.length];
    const next = points[(index + 1) % points.length];
    const previousLength = Math.hypot(point.x - previous.x, point.y - previous.y);
    const nextLength = Math.hypot(next.x - point.x, next.y - point.y);
    const radius = point.x <= centerX
      ? (point.y <= centerY ? radii.topLeft : radii.bottomLeft)
      : (point.y <= centerY ? radii.topRight : radii.bottomRight);
    const distance = Math.max(0, Math.min(radius ?? 0, previousLength * 0.45, nextLength * 0.45));
    const beforeRatio = previousLength ? distance / previousLength : 0;
    const afterRatio = nextLength ? distance / nextLength : 0;
    return {
      corner: point,
      before: { x: point.x + (previous.x - point.x) * beforeRatio, y: point.y + (previous.y - point.y) * beforeRatio },
      after: { x: point.x + (next.x - point.x) * afterRatio, y: point.y + (next.y - point.y) * afterRatio }
    };
  });
  if (rounded.every((point) => point.before.x === point.corner.x && point.before.y === point.corner.y)) return buildVectorPath(shape);
  const first = rounded[0];
  let path = "M " + first.after.x * 1000 + " " + first.after.y * 1000;
  for (let index = 1; index < rounded.length; index += 1) {
    const point = rounded[index];
    path += " L " + point.before.x * 1000 + " " + point.before.y * 1000;
    path += " Q " + point.corner.x * 1000 + " " + point.corner.y * 1000 + " " + point.after.x * 1000 + " " + point.after.y * 1000;
  }
  path += " L " + first.before.x * 1000 + " " + first.before.y * 1000;
  path += " Q " + first.corner.x * 1000 + " " + first.corner.y * 1000 + " " + first.after.x * 1000 + " " + first.after.y * 1000 + " Z";
  return path;
}
