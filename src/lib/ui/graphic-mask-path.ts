import { z } from "zod";

/** Independent authoring shape expressed in normalized coordinates. */
const coordinate = z.object({ x: z.number().finite().min(0).max(1), y: z.number().finite().min(0).max(1) }).strict();
const point = coordinate.extend({ inHandle: coordinate.optional(), outHandle: coordinate.optional() }).strict();
export const GraphicMaskPathSchema = z.object({
  points: z.array(point).min(3).max(512),
  contours: z.array(z.array(point).min(3).max(512)).max(32).default([]),
}).strict();
export type GraphicMaskPath = z.infer<typeof GraphicMaskPathSchema>;

export function maskPathSvg(shape: GraphicMaskPath, width: number, height: number): string {
  const segment = (p: { x: number; y: number }) => `${p.x * width} ${p.y * height}`;
  const loop = (points: GraphicMaskPath["points"]) => {
    let path = "M " + segment(points[0]);
    for (let i = 1; i <= points.length; i++) {
      const a = points[i - 1], b = points[i % points.length];
      if (a.outHandle || b.inHandle) path += " C " + segment(a.outHandle ?? a) + " " + segment(b.inHandle ?? b) + " " + segment(b);
      else path += " L " + segment(b);
    }
    return path + " Z";
  };
  return [loop(shape.points), ...shape.contours.map(loop)].join(" ");
}
export function maskPathCss(shape: GraphicMaskPath): string {
  // SVG path is generated only from validated numerical coordinates, never arbitrary input markup.
  // clip-path path() does not support element-relative units, therefore a CSS mask is used in preview.
  const width = 1000, height = 1000;
  return `path("${maskPathSvg(shape,width,height)}")`;
}

export function clipGraphicMask(context: CanvasRenderingContext2D, mask: GraphicMaskPath, width: number, height: number): void {
  const path = new Path2D(maskPathSvg(mask,width,height));
  context.clip(path, "evenodd");
}
