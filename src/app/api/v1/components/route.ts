import { NextRequest, NextResponse } from "next/server";
import { components } from "@/lib/registry/components";
import { checkRateLimit } from "@/lib/server/rate-limit";

export function GET(request: NextRequest) {
  const key = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const rate = checkRateLimit(`catalog:${key}`, 120, 60_000);
  if (!rate.allowed) {
    return NextResponse.json({ error: { code: "RATE_LIMITED", message: "Limite de consultas excedido." } }, {
      status: 429,
      headers: { "Retry-After": String(Math.ceil((rate.resetAt - Date.now()) / 1000)) }
    });
  }

  const category = request.nextUrl.searchParams.get("category");
  const query = request.nextUrl.searchParams.get("q")?.toLowerCase();
  const filtered = components.filter((item) =>
    (!category || item.category === category) &&
    (!query || item.className.toLowerCase().includes(query) || item.description.toLowerCase().includes(query))
  );

  return NextResponse.json({
    data: filtered,
    meta: { count: filtered.length, catalogStatus: "initial-curated-subset" }
  }, { headers: { "Cache-Control": "public, max-age=60, stale-while-revalidate=300" } });
}
