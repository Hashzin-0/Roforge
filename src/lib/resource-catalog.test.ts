import {describe,it,expect} from "vitest";
import {assetCategories,getAssetIndex,getVaultEntry,getVaultIndex} from "./resource-catalog";
describe("Vaults e Assets do catálogo",()=>{
 it("tem slugs únicos e as subcategorias obrigatórias",()=>{expect(new Set(assetCategories.map(item=>item.slug)).size).toBe(assetCategories.length);for(const slug of ["3d","2d","r6","r15","vfx","ui","ux","sfx"])expect(assetCategories.some(item=>item.slug===slug)).toBe(true);});
 it("não publica assets sem proveniência e licença",async()=>{const assets=await getAssetIndex();expect(assets).toEqual([]);});
 it("Vanta 2.5 apenas referenciado, sem arquivos redistribuídos",async()=>{const vault=await getVaultEntry("vanta-v2-5");expect(vault?.redistribution).toBe("restricted");expect(vault?.license).toContain("redistribuição proibida");expect(vault?.sections.length).toBeGreaterThan(5);expect((await getVaultIndex()).length).toBe(1);});
});
