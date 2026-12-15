import { GraphicAppearanceSchema, type GraphicAppearance } from "./graphic-appearance";
import { fillCss } from "./graphic-appearance-preview";
import { requiresBakedAppearance } from "./graphic-appearance-preview";

export function appearanceSvg(appearance: GraphicAppearance, width = 512, height = 512): string {
  const valid = GraphicAppearanceSchema.parse(appearance);
  const definitions: string[] = [];
  const layers: string[] = [];
  const solid = (hex: string, opacity: number) => `fill="${hex}" opacity="${opacity}"`;
  valid.fills.forEach((fill, index) => {
    if (fill.kind === "solid") {
      layers.push(`<rect width="${width}" height="${height}" ${solid(fill.color, fill.opacity)}/>`);
    } else if (fill.kind === "pattern") {
      const size = Math.max(2, fill.spacing);
      const pattern = fill.pattern === "dots" || fill.pattern === "noise"
        ? `<circle cx="${size / 2}" cy="${size / 2}" r="${fill.pattern === "noise" ? 0.5 : 1.5}" fill="${fill.color}"/>`
        : fill.pattern === "checker"
          ? `<rect width="${size}" height="${size}" fill="${fill.color}"/>`
          : `<path d="M 0 0 H ${size} M 0 0 V ${size}" fill="none" stroke="${fill.color}" stroke-width="1"/>`;
      definitions.push(`<pattern id="p${index}" width="${size * (fill.pattern === "checker" ? 2 : 1)}" height="${size * (fill.pattern === "checker" ? 2 : 1)}" patternUnits="userSpaceOnUse"><rect width="100%" height="100%" fill="${fill.background}"/>${pattern}</pattern>`);
      layers.push(`<rect width="${width}" height="${height}" fill="url(#p${index})" opacity="${fill.opacity}"/>`);
    } else {
      const gradientTag = fill.kind === "linear" ? "linearGradient" : "radialGradient";
      const offset = fill.kind === "linear" ? ` gradientTransform="rotate(${fill.angle} .5 .5)"` : ` cx="${fill.centerX}" cy="${fill.centerY}" r="0.75"`;
      const stops = fill.stops.map(stop => `<stop offset="${stop.at * 100}%" stop-color="${stop.color}" stop-opacity="${stop.opacity}"/>`).join("");
      definitions.push(`<${gradientTag} id="g${index}" ${fill.kind === "linear" ? 'x1="0" y1="0" x2="1" y2="0"' : ""}${offset}>${stops}</${gradientTag}>`);
      layers.push(`<rect width="${width}" height="${height}" fill="url(#g${index})" opacity="${fill.opacity}"/>`);
    }
  });
  const filterNodes: string[] = [];
  for (const effect of valid.filters) {
    if (effect.kind === "blur") filterNodes.push(`<feGaussianBlur stdDeviation="${effect.radius}"/>`);
    if (effect.kind === "glow") filterNodes.push(`<feDropShadow dx="0" dy="0" stdDeviation="${effect.radius / 2}" flood-color="${effect.color}" flood-opacity="${effect.strength}"/>`);
    if (effect.kind === "bevel") filterNodes.push(`<feDropShadow dx="${effect.depth}" dy="${effect.depth}" stdDeviation="1" flood-color="${effect.shadow}"/>`);
  }
  if (filterNodes.length) definitions.push(`<filter id="fx" x="-30%" y="-30%" width="160%" height="160%">${filterNodes.join("")}</filter>`);
  const filter = filterNodes.length ? ' filter="url(#fx)"' : "";
  const content = layers.length ? layers.join("") : `<rect width="${width}" height="${height}" fill="transparent"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs>${definitions.join("")}</defs><g opacity="${valid.opacity}"${filter}>${content}</g></svg>`;
}

/** The PNG is generated locally in the browser from trusted, Zod-validated SVG only. */
export async function appearancePng(appearance: GraphicAppearance, pixels = 512): Promise<Uint8Array> {
  const svg = appearanceSvg(appearance, pixels, pixels);
  const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));
  try {
    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const element = new Image();
      element.onload = () => resolve(element);
      element.onerror = () => reject(new Error("Falha ao rasterizar o efeito gráfico."));
      element.src = url;
    });
    const canvas = document.createElement("canvas");
    canvas.width = pixels; canvas.height = pixels;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas2D indisponível.");
    ctx.clearRect(0, 0, pixels, pixels);
    ctx.drawImage(image, 0, 0);
    const blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob(result =>
      result ? resolve(result) : reject(new Error("PNG não gerado.")), "image/png"));
    return new Uint8Array(await blob.arrayBuffer());
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function hasGraphicTexture(appearance?: GraphicAppearance): boolean {
  return requiresBakedAppearance(appearance) && Boolean(appearance?.fills.length || appearance?.filters.length);
}
