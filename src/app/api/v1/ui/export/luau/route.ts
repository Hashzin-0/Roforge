import { NextRequest, NextResponse } from "next/server";
import { UiDocumentSchema } from "@/lib/ui/schema";
import { exportLuau } from "@/lib/ui/luau-export";

export async function POST(request: NextRequest) {
  try {
    const body: unknown = await request.json();
    const parsed = UiDocumentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({
        error: {
          code: "VALIDATION_FAILED",
          message: "Documento de UI inválido.",
          details: parsed.error.issues.map((issue) => ({ path: issue.path.join("."), message: issue.message }))
        }
      }, { status: 400 });
    }

    return new NextResponse(exportLuau(parsed.data), {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Content-Disposition": 'attachment; filename="roforge-ui.lua"'
      }
    });
  } catch {
    return NextResponse.json({ error: { code: "INVALID_JSON", message: "Corpo JSON inválido." } }, { status: 400 });
  }
}
