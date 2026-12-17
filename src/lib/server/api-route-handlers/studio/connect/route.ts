import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { liveIdentity } from "@/lib/server/mcp-live";
import { adminAssetsDb, robloxPublicOrigin } from "@/lib/server/studio-assets";
import { checkRateLimit } from "@/lib/server/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const json = (body: unknown, status = 200) => NextResponse.json(body, {
  status, headers: { "Cache-Control": "no-store", "Referrer-Policy": "no-referrer", "X-Content-Type-Options": "nosniff" }
});
export async function GET(request: NextRequest) {
  const id = z.string().uuid().safeParse(request.nextUrl.searchParams.get("request"));
  if (!id.success) return json({ error: "INVALID_REQUEST" }, 400);
  const auth = await liveIdentity(request);
  if (!auth) return json({ error: "AUTH_REQUIRED" }, 401);
  const { data, error } = await adminAssetsDb().from("studio_connection_requests")
    .select("studio_name,expires_at,session_id").eq("id", id.data).maybeSingle();
  if (error || !data || Date.parse(data.expires_at) <= Date.now()) return json({ error: "CONNECTION_EXPIRED" }, 410);
  return json({ studio_name: data.studio_name, approved: Boolean(data.session_id), comparison_code: id.data.slice(0, 8).toUpperCase() });
}
export async function POST(request: NextRequest) {
  try {
    if (request.headers.get("origin") !== robloxPublicOrigin()) return json({ error: "ORIGIN_MISMATCH" }, 403);
    const auth = await liveIdentity(request);
    if (!auth) return json({ error: "AUTH_REQUIRED" }, 401);
    if (!checkRateLimit("studio-connect-approve:" + auth.userId, 10, 60_000).allowed) return json({ error: "RATE_LIMITED" }, 429);
    const input = z.object({ request_id: z.string().uuid() }).strict().safeParse(await request.json());
    if (!input.success) return json({ error: "INVALID_REQUEST" }, 400);
    const { error } = await adminAssetsDb().rpc("approve_studio_connection", { p_request_id: input.data.request_id, p_owner_id: auth.userId });
    if (error) return json({ error: "CONNECTION_EXPIRED_OR_APPROVED" }, 409);
    return json({ approved: true });
  } catch { return json({ error: "CONNECTION_FAILED" }, 503); }
}
