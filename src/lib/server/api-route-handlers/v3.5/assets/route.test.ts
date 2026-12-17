import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { GET } from "./route";
describe("GET /api/v3.5/assets", () => {
  it("lista somente assets cadastrados com licença e fonte", async () => {
    const response = await GET(new NextRequest("http://localhost/api/v3.5/assets?limit=5"));
    expect(response.status).toBe(200);
    const json = await response.json();
    expect(json.data.length).toBeGreaterThan(0);
    expect(json.data.length).toBeLessThanOrEqual(5);
    expect(json.data.every((item: { license: string; sourceUrl: string }) => item.license && item.sourceUrl.startsWith("https://"))).toBe(true);
  });
  it("rejeita categorias desconhecidas e parâmetros repetidos", async () => {
    expect((await GET(new NextRequest("http://localhost/api/v3.5/assets?category=unknown"))).status).toBe(400);
    expect((await GET(new NextRequest("http://localhost/api/v3.5/assets?q=x&q=y"))).status).toBe(400);
  });
});
