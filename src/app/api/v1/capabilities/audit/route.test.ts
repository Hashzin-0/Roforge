import {afterEach,describe,expect,it,vi} from "vitest";
import {NextRequest} from "next/server";
import {POST} from "./route";

describe("auditoria HTTP com fix=true",()=>{
 afterEach(()=>vi.unstubAllEnvs());
 function request(query:string,body:unknown){
  return new NextRequest("http://localhost/api/v1/capabilities/audit"+query,{
   method:"POST",headers:{"authorization":"Bearer "+"A".repeat(40),"content-type":"application/json"},body:JSON.stringify(body)
  });
 }
 it("aceita fix=true na URL e entrega versão reavaliada",async()=>{
  vi.stubEnv("ROFORGE_API_KEYS","A".repeat(40));
  vi.stubEnv("ROFORGE_CLAMAV_HOST","");
  const source="# Guide\nAlpha"+String.fromCharCode(0x200b)+"beta";
  const response=await POST(request("?fix=true",{files:[{path:"SKILL.md",content:source}]}));
  expect(response.status).toBe(200);
  const result=await response.json();
  expect(result.status).toBe("fixed");
  expect(result.verification.status).toBe("no-static-indicators");
  expect(result.files[0].content).toContain("Alphabeta");
 });
 it("rejeita parâmetros desconhecidos ou inválidos",async()=>{
  vi.stubEnv("ROFORGE_API_KEYS","A".repeat(40));
  const response=await POST(request("?fix=yes",{files:[{path:"SKILL.md",content:"# Guide"}]}));
  expect(response.status).toBe(400);
 });
});
