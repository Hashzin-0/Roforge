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
  it("serve os novos ZIP e RAR realmente importados, com cabeçalhos de attachment", async () => {
    for(const [slug,size,extension] of [
      ["shuriken-meadow-sky-islands",1963368,"zip"],
      ["gvesster-free-icon-pack-v3-1-basic",6372630,"zip"],
      ["gfxcomet-blade-ball-stats-2",51317,"zip"],
      ["tree-pack-upload",7553570,"rar"]
    ] as const){
      const response=await GET(new NextRequest("http://localhost/api/v3.5/assets/"+slug+"/download"),{params:Promise.resolve({slug})});
      expect(response.status).toBe(200);
      expect(response.headers.get("content-disposition")).toContain(slug+"."+extension);
      expect(response.headers.get("x-content-type-options")).toBe("nosniff");
      expect(response.headers.get("content-length")).toBe(String(size));
      expect((await response.arrayBuffer()).byteLength).toBe(size);
    }
  });
  it("não permite downloads de slugs desconhecidos", async () => {
    const response = await GET(new NextRequest("http://localhost/api/v3.5/assets/unknown/download"),
      { params: Promise.resolve({ slug: "unknown" }) });
    expect(response.status).toBe(404);
  });
});
