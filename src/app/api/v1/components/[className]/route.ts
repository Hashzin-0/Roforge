import { NextResponse } from "next/server";
import { components } from "@/lib/registry/components";

export async function GET(_request: Request, context: { params: Promise<{ className: string }> }) {
  const { className } = await context.params;
  const component = components.find((item) => item.className.toLowerCase() === className.toLowerCase());

  if (!component) {
    return NextResponse.json({ error: { code: "NOT_FOUND", message: "Classe não encontrada no catálogo inicial." } }, { status: 404 });
  }

  return NextResponse.json({ data: component });
}
