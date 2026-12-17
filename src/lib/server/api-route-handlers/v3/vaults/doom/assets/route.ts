import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { NextResponse } from "next/server";
import { getVaultEntry } from "@/lib/resource-catalog";

const collections = [
  ["oga-human-sprites", "sprites"],
  ["quaternius-props", "models"],
  ["oga-audio", "audio"],
  ["iconify-svg", "icons"],
  ["cmu-motion", "animations"],
  ["oga-ui-vfx", "interface-effects-banners"],
] as const;

export async function GET() {
  const vault = await getVaultEntry("doom");
  if (vault?.availability !== "available") {
    return NextResponse.json({ error: "NOT_RELEASED", availability: vault?.availability ?? "development" }, { status: 423 });
  }
  try {
    const ref = process.env.VERCEL_GIT_COMMIT_SHA || process.env.GITHUB_SHA || "ui/robot-catalog-detail-interactions";
    const base = "https://raw.githubusercontent.com/Hashzin-0/Roforge/" + ref + "/vaults/doom/archives/";
    const result = await Promise.all(collections.map(async ([directory, category]) => {
      const index = JSON.parse(await readFile(join(process.cwd(), "vaults/doom/archives", directory, "index.json"), "utf8")) as {
        assetCount: number;
        parts: Array<{ file: string; bytes: number; sha256: string; segments?: Array<{ file: string; bytes: number; sha256: string }> }>;
        [key: string]: unknown;
      };
      const url = base + directory + "/";
      return {
        ...index, category, directory,
        manifestUrl: url + (directory === "iconify-svg" ? "manifest.jsonl.gz" : "manifest.jsonl"),
        parts: index.parts.map(part => part.segments
          ? { ...part, segments: part.segments.map(segment => ({ ...segment, downloadUrl: url + encodeURIComponent(segment.file) })) }
          : { ...part, downloadUrl: url + encodeURIComponent(part.file) }),
      };
    }));
    return NextResponse.json({ collections: result }, { headers: { "Cache-Control": "public, max-age=300" } });
  } catch {
    return NextResponse.json({ error: "CATALOG_UNAVAILABLE" }, { status: 503 });
  }
}
