import {describe,expect,it} from "vitest";
import {skyUrl,loadRobloxAssets} from "./roblox-assets";
import {assetDownloadInfo} from "./asset-download-info";
describe("Roblox assets",()=>{
 it("pins original files and rejects traversal",()=>{
  expect(skyUrl("assets/models/props/forest/stone_well/stone_well.glb")).toContain("/4e1a95797d6f7a207ec57c901d6961643252fec9/");
  expect(()=>skyUrl("assets/models/../../private.glb")).toThrow();
 });
 it("separates licensed downloads from Creator Store references",async()=>{
  const items=await loadRobloxAssets();
  expect(new Set(items.map(x=>x.slug)).size).toBe(items.length);
  const sky=items.find(x=>x.remote?.provider==="skyrally")!;
  expect(assetDownloadInfo(sky)).toHaveProperty("downloads");
  const store=items.find(x=>x.remote?.provider==="roblox-store");
  if(store)expect(assetDownloadInfo(store)).not.toHaveProperty("downloads");
 });
});
