import {it,expect} from "vitest";
import {loadOpenModels} from "./open-models";
import {downloadOpenModel} from "./server/open-model-download";
import {fetchAssetChunk} from "./server/asset-fetch";
it.skipIf(!process.env.CI)("verifies live GLB downloads and MCP ranges from both sources",async()=>{
 const all=await loadOpenModels();
 for(const source of ["papy","mint"] as const){
  const samples=all.filter(x=>x.remote?.provider==="open-library"&&x.remote.source===source).filter(x=>(x.sizeBytes??0)>131072).slice(0,2);
  expect(samples).toHaveLength(2);
  for(const item of samples){
   if(item.remote?.provider!=="open-library")throw new Error("Missing source");
   const data=await downloadOpenModel(item.remote);
   expect(data.length).toBe(item.sizeBytes);
   const chunk=await fetchAssetChunk(item,1);
   expect(Buffer.from(chunk.data,"base64").equals(data.subarray(1,1+chunk.bytes))).toBe(true);
  }
 }
},120000);
