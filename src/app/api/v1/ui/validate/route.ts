import { NextRequest, NextResponse } from "next/server";
import { UiDocumentSchema } from "@/lib/ui/schema";
import { checkRateLimit } from "@/lib/server/rate-limit";

export async function POST(request: NextRequest) {
  const key = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const rate = checkRateLimit(`validate:${key}`, 30, 60_000);
  if (!rate.allowed) {
    return NextResponse.json({ error: { code: "RATE_LIMITED", message: "Limite de validações excedido." } }, { status: 429 });
  }

  try {
    const body: unknown = await request.json();
    const result = UiDocumentSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json({
        valid: false,
        errors: result.error.issues.map((issue) => ({ path: issue.path.join("."), message: issue.message }))
      }, { status: 400 });
    }
    return NextResponse.json({ valid: true, data: result.data });
  } catch {
    return NextResponse.json({ error: { code: "INVALID_JSON", message: "Corpo JSON inválido." } }, { status: 400 });
  }
}
