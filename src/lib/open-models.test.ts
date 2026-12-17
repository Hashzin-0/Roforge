import {describe,expect,it,vi} from "vitest";
import {createHash} from "node:crypto";
import {loadOpenModels,openModelUrl,type OpenModelSource} from "./open-models";
import {downloadOpenModel} from "./server/open-model-download";
describe("Modelos externos CC0",()=>{
 it("carrega 10 mil arquivos únicos de fontes autorizadas",async()=>{
  const items=await loadOpenModels();
  expect(items).toHaveLength(10000);
  expect(new Set(items.map(x=>x.slug)).size).toBe(10000);
  for(const item of items){
   expect(item.remote?.provider).toBe("open-library");
   if(item.remote?.provider==="open-library")expect(openModelUrl(item.remote)).toMatch(/^https:\/\/(?:cdn\.mint\.gg|raw\.githubusercontent\.com)\//);
  }
 });
 it("rejeita caminhos e origens arbitrárias",()=>{
  expect(()=>openModelUrl({provider:"open-library",source:"papy",path:"../private.glb",id:"a".repeat(40),bytes:12})).toThrow();
  expect(()=>openModelUrl({provider:"open-library",source:"mint",path:"https://example.com",id:"a".repeat(64),bytes:12})).toThrow();
 });
 it("verifica tamanho, cabeçalho e identidade Git do GLB",async()=>{
  const bytes=Buffer.alloc(12);bytes.write("glTF");bytes.writeUInt32LE(2,4);bytes.writeUInt32LE(12,8);
  const id=createHash("sha1").update("blob 12\0").update(bytes).digest("hex");
  const item:OpenModelSource={provider:"open-library",source:"papy",path:"packs/test/models/sample/sample.glb",id,bytes:12};
  expect(await downloadOpenModel(item,vi.fn(async()=>new Response(bytes)))).toEqual(bytes);
  await expect(downloadOpenModel({...item,id:"a".repeat(40)},vi.fn(async()=>new Response(bytes)))).rejects.toThrow("SOURCE_MISMATCH");
  await expect(downloadOpenModel(item,vi.fn(async()=>new Response("bad")))).rejects.toThrow();
 });
});
