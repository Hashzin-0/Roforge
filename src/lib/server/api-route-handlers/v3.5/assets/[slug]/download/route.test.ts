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
  it("disponibiliza RBXMs encapsulados e ambos os ZIPs grandes por streaming",async()=>{
    for(const [slug,part,size,name] of [
      ["rewards-roblox-system","",5502,"rewards-roblox-system.zip"],
      ["r15-movement-system-upload","",243637,"r15-movement-system-upload.zip"],
      ["stylized-tree-upload","?part=1",69388171,"stylized-tree-part-01.zip"],
      ["stylized-tree-upload","?part=2",59939069,"stylized-tree-part-02.zip"]
    ] as const){
      const url="http://localhost/api/v3.5/assets/"+slug+"/download"+part;
      const response=await GET(new NextRequest(url),{params:Promise.resolve({slug})});
      expect(response.status).toBe(200);
      expect(response.headers.get("content-disposition")).toContain(name);
      expect(response.headers.get("content-length")).toBe(String(size));
      expect(response.headers.get("content-type")).toBe("application/zip");
      if(size>32_000_000){
        const reader=response.body!.getReader();
        const first=await reader.read();
        expect(first.done).toBe(false);
        expect(first.value!.byteLength).toBeGreaterThan(0);
        await reader.cancel();
      }else{
        expect((await response.arrayBuffer()).byteLength).toBe(size);
      }
    }
  });
  it("rejeita parâmetros de parte inválidos",async()=>{
    for(const query of ["?part=0","?part=3","?part=../x","?part=1&part=2","?unknown=1"]){
      const slug="stylized-tree-upload";
      const response=await GET(new NextRequest("http://localhost/api/v3.5/assets/"+slug+"/download"+query),{params:Promise.resolve({slug})});
      expect(response.status).toBe(400);
    }
  });
  it("não permite downloads de slugs desconhecidos", async () => {
    const response = await GET(new NextRequest("http://localhost/api/v3.5/assets/unknown/download"),
      { params: Promise.resolve({ slug: "unknown" }) });
    expect(response.status).toBe(404);
  });
});
