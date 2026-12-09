import {afterEach,describe,expect,it,vi} from "vitest";
import {NextRequest} from "next/server";
import {GET} from "./route";
const key="r".repeat(40);
const prior=process.env.ROFORGE_API_KEYS;
afterEach(()=>{if(prior===undefined)delete process.env.ROFORGE_API_KEYS;else process.env.ROFORGE_API_KEYS=prior;vi.restoreAllMocks();});
describe("GET /api/v1/directives",()=>{
  it("exige chave de API sem expor conteúdo",async()=>{
    process.env.ROFORGE_API_KEYS=key;
    const response=await GET(new NextRequest("http://localhost/api/v1/directives"));
    expect(response.status).toBe(401);
  });
  it("retorna metadados filtrados com chave válida",async()=>{
    process.env.ROFORGE_API_KEYS=key;
    const response=await GET(new NextRequest("http://localhost/api/v1/directives?scope=geral",{headers:{Authorization:"Bearer "+key}}));
    expect(response.status).toBe(200);
    const body=await response.json();
    expect(body.data).toHaveLength(1);
    expect(body.data[0].scope).toBe("geral");
    expect(body.data[0].authorUrl).toContain("github.com");
    expect(body.data[0]).not.toHaveProperty("content");
  });
  it("rejeita filtros desconhecidos e duplicados",async()=>{
    process.env.ROFORGE_API_KEYS=key;
    for(const suffix of ["?origin=invalid","?q=x&q=y","?other=true"]){
      const response=await GET(new NextRequest("http://localhost/api/v1/directives"+suffix,{headers:{Authorization:"Bearer "+key}}));
      expect(response.status).toBe(400);
    }
  });
});
