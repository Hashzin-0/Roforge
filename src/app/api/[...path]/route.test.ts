import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { GET, OPTIONS } from "./route";

const ctx = (path: string[]) => ({ params: Promise.resolve({ path }) });
describe("consolidated API route dispatch", () => {
  it("returns 404 for unsupported paths without shadowing the rest of the API", async () => {
    const response = await GET(new NextRequest("https://example.test/api/unknown"), ctx(["unknown"]));
    expect(response.status).toBe(404);
  });
  it("preserves method discovery on a POST-only conversion endpoint", async () => {
    const response = await OPTIONS(new NextRequest("https://example.test/api/v2/ui/convert", { method: "OPTIONS" }), ctx(["v2", "ui", "convert"]));
    expect(response.status).toBe(204);
    expect(response.headers.get("Allow")).toContain("POST");
  });
  it("denies GET on a POST-only conversion endpoint", async () => {
    const response = await GET(new NextRequest("https://example.test/api/v2/ui/convert"), ctx(["v2", "ui", "convert"]));
    expect(response.status).toBe(405);
  });
});
