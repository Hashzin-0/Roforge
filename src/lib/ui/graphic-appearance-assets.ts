import { GraphicAppearanceSchema, type GraphicAppearance, type GraphicFill, type GraphicFilter } from "./graphic-appearance";
import { requiresBakedAppearance } from "./graphic-appearance-preview";

function transparentCanvas(size: number): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = size; canvas.height = size;
  return canvas;
}
function ctx2d(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("Canvas2D indisponível.");
  return ctx;
}
function fillStyle(context: CanvasRenderingContext2D, fill: Exclude<GraphicFill, {kind:"solid"|"pattern"}>, size: number): CanvasGradient {
  let gradient: CanvasGradient;
  if (fill.kind === "linear") {
    const theta = (fill.angle - 90) * Math.PI / 180, rx = Math.cos(theta) * size / 2, ry = Math.sin(theta) * size / 2;
    gradient = context.createLinearGradient(size / 2 - rx, size / 2 - ry, size / 2 + rx, size / 2 + ry);
  } else if (fill.kind === "radial") {
    const x = fill.centerX * size, y = fill.centerY * size;
    gradient = context.createRadialGradient(x, y, 0, x, y, size * 0.75);
  } else {
    gradient = context.createConicGradient((fill.angle - 90) * Math.PI / 180, size / 2, size / 2);
  }
  for (const stop of fill.stops) {
    const r = parseInt(stop.color.slice(1,3),16),g = parseInt(stop.color.slice(3,5),16),b = parseInt(stop.color.slice(5,7),16);
    gradient.addColorStop(stop.at, `rgba(${r},${g},${b},${stop.opacity})`);
  }
  return gradient;
}
function drawPattern(ctx: CanvasRenderingContext2D, fill: Extract<GraphicFill, {kind:"pattern"}>, size: number): void {
  const spacing = Math.max(2, Math.round(fill.spacing));
  const tile = transparentCanvas(spacing * (fill.pattern === "checker" ? 2 : 1));
  const c = ctx2d(tile);
  c.fillStyle = fill.background; c.fillRect(0, 0, tile.width, tile.height);
  c.fillStyle = fill.color; c.strokeStyle = fill.color;
  if (fill.pattern === "dots") {
    c.beginPath(); c.arc(spacing/2,spacing/2,Math.max(0.5,spacing/9),0,Math.PI*2); c.fill();
  } else if (fill.pattern === "lines") {
    c.fillRect(0,0,Math.max(1,spacing/10),tile.height);
  } else if (fill.pattern === "grid") {
    c.fillRect(0,0,1,spacing); c.fillRect(0,0,spacing,1);
  } else if (fill.pattern === "checker") {
    c.fillRect(0,0,spacing,spacing); c.fillRect(spacing,spacing,spacing,spacing);
  } else {
    for (let y=0;y<spacing;y++) for (let x=0;x<spacing;x++) {
      const hash = ((x * 73856093) ^ (y * 19349663)) >>> 0;
      if (hash % 11 === 0) c.fillRect(x,y,1,1);
    }
  }
  const pattern = ctx.createPattern(tile, "repeat");
  if (pattern) { ctx.fillStyle = pattern; ctx.fillRect(0,0,size,size); }
}
function paintFill(ctx: CanvasRenderingContext2D, fill: GraphicFill, size: number): void {
  ctx.save();
  ctx.globalAlpha = fill.opacity;
  if (fill.kind === "solid") {
    ctx.fillStyle = fill.color; ctx.fillRect(0,0,size,size);
  } else if (fill.kind === "pattern") {
    drawPattern(ctx,fill,size);
  } else {
    ctx.fillStyle = fillStyle(ctx,fill,size); ctx.fillRect(0,0,size,size);
  }
  ctx.restore();
}
function applyFilter(input: HTMLCanvasElement, effect: GraphicFilter): HTMLCanvasElement {
  const size = input.width, output = transparentCanvas(size), ctx = ctx2d(output);
  if (effect.kind === "blur") {
    ctx.filter = `blur(${effect.radius}px)`;
    ctx.drawImage(input,0,0);
  } else if (effect.kind === "glow") {
    ctx.shadowColor = effect.color;
    ctx.shadowBlur = effect.radius * effect.strength;
    ctx.drawImage(input,0,0);
    ctx.shadowBlur = 0;
    ctx.drawImage(input,0,0);
  } else if (effect.kind === "bevel") {
    const offset = Math.max(0.5,effect.depth/3), radians = effect.angle * Math.PI/180;
    ctx.shadowColor = effect.shadow; ctx.shadowBlur = Math.max(1,effect.depth/2);
    ctx.shadowOffsetX = Math.cos(radians)*offset; ctx.shadowOffsetY = Math.sin(radians)*offset;
    ctx.drawImage(input,0,0);
    ctx.shadowColor = effect.highlight;
    ctx.shadowOffsetX = -Math.cos(radians)*offset; ctx.shadowOffsetY = -Math.sin(radians)*offset;
    ctx.drawImage(input,0,0);
  } else {
    ctx.drawImage(input,0,0);
    const data=ctx.getImageData(0,0,size,size);
    const step = Math.max(1,Math.floor(effect.scale));
    for(let y=0;y<size;y+=step) for(let x=0;x<size;x+=step){
      const hash=((x*73856093)^(y*19349663))>>>0;
      const noise=((hash%256)-128)*effect.amount*0.25;
      for(let yy=y;yy<Math.min(size,y+step);yy++)for(let xx=x;xx<Math.min(size,x+step);xx++){
        const index=(yy*size+xx)*4;
        if(data.data[index+3] === 0)continue;
        for(let channel=0;channel<3;channel++) data.data[index+channel]=Math.max(0,Math.min(255,data.data[index+channel]+noise));
      }
    }
    ctx.putImageData(data,0,0);
  }
  return output;
}
/** Renders only the appearance layer; the source GuiObject, text and button remain native. */
export async function appearancePng(input: GraphicAppearance, pixels = 512, baseColor?: string): Promise<Uint8Array> {
  const appearance = GraphicAppearanceSchema.parse(input);
  const size = Math.max(64,Math.min(1024,Math.round(pixels)));
  let canvas = transparentCanvas(size);
  const ctx = ctx2d(canvas);
  if (!appearance.fills.length && baseColor && /^#[0-9a-fA-F]{6}$/.test(baseColor)) {
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, size, size);
  }
  // The bottom-most layer is rendered normally. Blending only affects higher fills,
  // never a user's button label or other Roblox siblings.
  for (const [index, fill] of [...appearance.fills].reverse().entries()) {
    ctx.globalCompositeOperation = index > 0 && appearance.blendMode !== "normal" ? appearance.blendMode : "source-over";
    paintFill(ctx,fill,size);
  }
  ctx.globalCompositeOperation = "source-over";
  for (const effect of appearance.filters) canvas = applyFilter(canvas,effect);
  if (appearance.mask === "shape") {
    // Render a rounded native-equivalent clip for the appearance layer only.
    const masked = transparentCanvas(size), target = ctx2d(masked);
    target.beginPath(); target.roundRect(0,0,size,size,Math.max(0,size*0.075)); target.clip();
    target.drawImage(canvas,0,0); canvas=masked;
  }
  // Alpha masking uses the composed alpha of the effect itself. It never changes
  // the hitbox or click routing of the original Roblox GuiObject.
  if (appearance.mask === "alpha") {
    const masked = transparentCanvas(size), target = ctx2d(masked);
    target.drawImage(canvas,0,0);
    canvas=masked;
  }
  if (appearance.opacity !== 1) {
    const dimmed = transparentCanvas(size), target = ctx2d(dimmed);
    target.globalAlpha = appearance.opacity; target.drawImage(canvas,0,0);
    canvas = dimmed;
  }
  const blob = await new Promise<Blob>((resolve,reject)=>canvas.toBlob(out=>
    out ? resolve(out) : reject(new Error("PNG não gerado.")), "image/png"));
  return new Uint8Array(await blob.arrayBuffer());
}
export function appearanceSignature(input: GraphicAppearance, baseColor?: string): string {
  return JSON.stringify({ appearance: GraphicAppearanceSchema.parse(input), baseColor: baseColor ?? null });
}

export function hasGraphicTexture(appearance?: GraphicAppearance): boolean {
  return requiresBakedAppearance(appearance) && Boolean(appearance?.fills.length || appearance?.filters.length);
}
