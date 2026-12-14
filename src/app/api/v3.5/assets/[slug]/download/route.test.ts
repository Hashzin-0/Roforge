import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { GET } from "./route";
describe("v3.5 download de assets autorizados", () => {
  it("serve o arquivo original no catálogo com attachment seguro", async () => {
    const response = await GET(new NextRequest("http://localhost/api/v3.5/assets/npcmotion-a-person-throwing-something/download"),
      { params: Promise.resolve({ slug: "npcmotion-a-person-throwing-something" }) });
    expect(response.status).toBe(200);
    expect(response.headers.get("content-disposition")).toContain("a-person-throwing-something.rbxmx");
    expect(response.headers.get("x-content-type-options")).toBe("nosniff");
    expect((await response.arrayBuffer()).byteLength).toBe(709755);
  });
  it("não permite downloads de slugs desconhecidos", async () => {
    const response = await GET(new NextRequest("http://localhost/api/v3.5/assets/unknown/download"),
      { params: Promise.resolve({ slug: "unknown" }) });
    expect(response.status).toBe(404);
  });
});
