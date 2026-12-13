import { NextResponse } from "next/server";
export function GET() { return NextResponse.json({ data: {
  schemaVersion: "1.0", projectType: "stateless-editor", publicApi: true,
  capabilities: { engine2d: "/api/v2", engine3d: "/api/v2.5",
    catalog: "/api/v3", assets: "/api/v4", documentation: "/api/v1.5/docs" }
} }, { headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } }); }
