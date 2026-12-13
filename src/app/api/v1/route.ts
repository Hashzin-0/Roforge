import { NextResponse } from "next/server";
export function GET() { return NextResponse.json({ data: {
  product: "Roforge", namespace: "v1", domain: "core", apiStatus: "operational",
  namespaces: ["v1", "v1.5", "v2", "v2.5", "v3", "v4"],
  documentation: "/api/v1.5/docs", public: true
} }, { headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } }); }
