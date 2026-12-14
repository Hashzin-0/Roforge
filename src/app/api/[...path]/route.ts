import { NextRequest, NextResponse } from "next/server";

// One physical serverless entry point for related Studio, UI conversion and catalog operations.
// Each original public URL resolves here; authentication, validation and throttling remain
// inside the existing domain-specific handlers below.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const routeModules = {
  "studio/assets": () => import("@/lib/server/api-route-handlers/studio/assets/route"),
  "studio/roblox/callback": () => import("@/lib/server/api-route-handlers/studio/roblox/callback/route"),
  "studio": () => import("@/lib/server/api-route-handlers/studio/route"),
  "v2.2/ui/convert": () => import("@/lib/server/api-route-handlers/v2.2/ui/convert/route"),
  "v2.2/ui/transfer-motion": () => import("@/lib/server/api-route-handlers/v2.2/ui/transfer-motion/route"),
  "v2.2/ui/transfer-style": () => import("@/lib/server/api-route-handlers/v2.2/ui/transfer-style/route"),
  "v2/ui/convert": () => import("@/lib/server/api-route-handlers/v2/ui/convert/route"),
  "v2/ui/transfer-motion": () => import("@/lib/server/api-route-handlers/v2/ui/transfer-motion/route"),
  "v2/ui/transfer-style": () => import("@/lib/server/api-route-handlers/v2/ui/transfer-style/route"),
  "v3/catalog/interactions": () => import("@/lib/server/api-route-handlers/v3/catalog/interactions/route"),
} as const;
type RouteKey = keyof typeof routeModules;
const allowedMethods = ["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"] as const;
type Context = { params: Promise<{ path: string[] }> };
type Handler = (request: NextRequest) => Response | Promise<Response>;
type Module = Record<string, unknown>;

async function dispatch(request: NextRequest, { params }: Context): Promise<Response> {
  const path = (await params).path.join("/");
  if (!Object.prototype.hasOwnProperty.call(routeModules, path)) {
    return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  }
  const endpointModule = (await routeModules[path as RouteKey]()) as unknown as Module;
  const available = allowedMethods.filter(method => typeof endpointModule[method] === "function");
  if (typeof endpointModule.GET === "function" && !available.includes("HEAD")) available.push("HEAD");
  if (!available.includes("OPTIONS")) available.push("OPTIONS");
  const allow = available.join(", ");

  if (request.method === "OPTIONS" && typeof endpointModule.OPTIONS !== "function") {
    return new Response(null, { status: 204, headers: { Allow: allow } });
  }
  const method = request.method === "HEAD" && typeof endpointModule.HEAD !== "function" ? "GET" : request.method;
  const selected = endpointModule[method];
  if (typeof selected !== "function") {
    return NextResponse.json({ error: "METHOD_NOT_ALLOWED" }, { status: 405, headers: { Allow: allow } });
  }
  const result = await (selected as Handler)(request);
  if (request.method === "HEAD") return new Response(null, { status: result.status, headers: result.headers });
  return result;
}

export const GET = dispatch;
export const HEAD = dispatch;
export const POST = dispatch;
export const PUT = dispatch;
export const PATCH = dispatch;
export const DELETE = dispatch;
export const OPTIONS = dispatch;
