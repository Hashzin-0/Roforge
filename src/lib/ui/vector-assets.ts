import type { UiDocument, UiNode, VectorShape } from "./schema";
import { buildVectorPath } from "./vector-geometry";

type ZipEntry = { name: string; data: Uint8Array };

function safeName(value: string): string {
  return value.normalize("NFKD").replace(/[^a-zA-Z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "shape";
}

function shapeSvg(shape: VectorShape): string {
  const fill = shape.closed === false ? "none" : shape.fill;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1000 1000"><path d="${buildVectorPath(shape)}" fill="${fill}" stroke="${shape.stroke}" stroke-width="${shape.strokeWidth * 10}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

async function rasterize(shape: VectorShape): Promise<Uint8Array> {
  const svgBlob = new Blob([shapeSvg(shape)], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(svgBlob);
  try {
    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const element = new Image();
      element.onload = () => resolve(element);
      element.onerror = () => reject(new Error("Não foi possível rasterizar uma forma vetorial."));
      element.src = url;
    });
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 1024;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas 2D indisponível para exportar os assets.");
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const png = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("Falha ao gerar PNG.")), "image/png");
    });
    return new Uint8Array(await png.arrayBuffer());
  } finally {
    URL.revokeObjectURL(url);
  }
}

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function concat(parts: Uint8Array[]): Uint8Array {
  const output = new Uint8Array(parts.reduce((total, part) => total + part.length, 0));
  let offset = 0;
  for (const part of parts) { output.set(part, offset); offset += part.length; }
  return output;
}

function createZip(entries: ZipEntry[]): Uint8Array {
  const encoder = new TextEncoder();
  const local: Uint8Array[] = [];
  const central: Uint8Array[] = [];
  let offset = 0;
  for (const entry of entries) {
    const name = encoder.encode(entry.name);
    const crc = crc32(entry.data);
    const header = new Uint8Array(30 + name.length);
    const view = new DataView(header.buffer);
    view.setUint32(0, 0x04034b50, true); view.setUint16(4, 20, true);
    view.setUint16(6, 0, true); view.setUint16(8, 0, true);
    view.setUint16(10, 0, true); view.setUint16(12, 33, true);
    view.setUint32(14, crc, true); view.setUint32(18, entry.data.length, true);
    view.setUint32(22, entry.data.length, true); view.setUint16(26, name.length, true);
    view.setUint16(28, 0, true); header.set(name, 30);
    local.push(header, entry.data);

    const directory = new Uint8Array(46 + name.length);
    const directoryView = new DataView(directory.buffer);
    directoryView.setUint32(0, 0x02014b50, true); directoryView.setUint16(4, 20, true);
    directoryView.setUint16(6, 20, true); directoryView.setUint16(8, 0, true);
    directoryView.setUint16(10, 0, true); directoryView.setUint16(12, 0, true);
    directoryView.setUint16(14, 33, true); directoryView.setUint32(16, crc, true);
    directoryView.setUint32(20, entry.data.length, true); directoryView.setUint32(24, entry.data.length, true);
    directoryView.setUint16(28, name.length, true); directoryView.setUint16(30, 0, true);
    directoryView.setUint16(32, 0, true); directoryView.setUint16(34, 0, true);
    directoryView.setUint16(36, 0, true); directoryView.setUint32(38, 0, true);
    directoryView.setUint32(42, offset, true); directory.set(name, 46);
    central.push(directory);
    offset += header.length + entry.data.length;
  }
  const centralBytes = concat(central);
  const end = new Uint8Array(22);
  const endView = new DataView(end.buffer);
  endView.setUint32(0, 0x06054b50, true); endView.setUint16(4, 0, true);
  endView.setUint16(6, 0, true); endView.setUint16(8, entries.length, true);
  endView.setUint16(10, entries.length, true); endView.setUint32(12, centralBytes.length, true);
  endView.setUint32(16, offset, true); endView.setUint16(20, 0, true);
  return concat([...local, centralBytes, end]);
}

function flatten(node: UiNode): UiNode[] {
  return [node, ...node.children.flatMap(flatten)];
}

export async function downloadRobloxPackage(document: UiDocument, luau: string): Promise<void> {
  const vectorNodes = flatten(document.root).filter((node) => node.editorData?.vectorShape);
  const entries: ZipEntry[] = [
    { name: "roforge-ui.lua", data: new TextEncoder().encode(luau) },
    { name: "roforge-ui.json", data: new TextEncoder().encode(JSON.stringify(document, null, 2)) }
  ];
  const assets: Array<{ nodeId: string; nodeName: string; file: string; robloxClass: "ImageLabel"; property: "Image" }> = [];
  for (const node of vectorNodes) {
    const file = `assets/${safeName(node.name)}-${safeName(node.id)}.png`;
    entries.push({ name: file, data: await rasterize(node.editorData!.vectorShape!) });
    assets.push({ nodeId: node.id, nodeName: node.name, file, robloxClass: "ImageLabel", property: "Image" });
  }
  entries.push({
    name: "assets-manifest.json",
    data: new TextEncoder().encode(JSON.stringify({
      version: 1,
      note: "O Roblox Studio gera o asset ID durante a importação. Associe o ID gerado à propriedade Image da instância indicada.",
      assets
    }, null, 2))
  });
  entries.push({
    name: "IMPORTAR-ASSETS.txt",
    data: new TextEncoder().encode([
      "ROFORGE — IMPORTAÇÃO DE FORMAS VETORIAIS",
      "",
      "1. Abra o Roblox Studio e importe cada PNG da pasta assets pelo Importer ou Asset Manager.",
      "2. O Studio cria o asset e disponibiliza o ID automaticamente.",
      "3. No Explorer, selecione a instância ImageLabel indicada em assets-manifest.json.",
      "4. Defina a propriedade Image com o asset URI gerado pelo Studio (rbxassetid://...).",
      "5. O arquivo Luau inclui comentários nos pontos que dependem desses assets.",
      "",
      "As imagens têm fundo transparente e foram rasterizadas a partir dos vetores editáveis do documento."
    ].join("\n"))
  });
  const zip = createZip(entries);
  const zipBuffer = zip.buffer.slice(zip.byteOffset, zip.byteOffset + zip.byteLength) as ArrayBuffer;
  const blob = new Blob([zipBuffer], { type: "application/zip" });
  const url = URL.createObjectURL(blob);
  const anchor = window.document.createElement("a");
  anchor.href = url;
  anchor.download = `${safeName(document.name)}-roblox-package.zip`;
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
