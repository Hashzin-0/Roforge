import {describe,it,expect} from "vitest";
import {assetCategories,getAssetIndex,getVaultEntry,getVaultIndex} from "./resource-catalog";
import {getVantaFiles,readVantaFile,archiveVantaFiles,resolveVaultWikilinks} from "./vault-files";
describe("Vaults e Assets do catálogo",()=>{
 it("tem slugs únicos e as subcategorias obrigatórias",()=>{expect(new Set(assetCategories.map(item=>item.slug)).size).toBe(assetCategories.length);for(const slug of ["3d","2d","r6","r15","vfx","ui","ux","sfx"])expect(assetCategories.some(item=>item.slug===slug)).toBe(true);});
 it("não publica assets sem proveniência e licença",async()=>{const assets=await getAssetIndex();expect(assets).toEqual([]);});
 it("Vanta V2.5 indica autorização especial sem apagar termos originais",async()=>{const vault=await getVaultEntry("vanta-v2-5");expect(vault?.redistribution).toBe("permitted");expect(vault?.license).toContain("Licença original");expect(vault?.sections.length).toBeGreaterThan(5);expect((await getVaultIndex()).length).toBe(1);});
 it("publica apenas arquivos originais importados e bloqueia traversal",async()=>{
  const files=await getVantaFiles("vanta-v2-5");
  expect(files.length).toBe(79);
  expect(files.some(f=>f.path==="00 Start Here/Home.md")).toBe(true);
  const data=await readVantaFile("vanta-v2-5","00 Start Here/Home.md");
  expect(data?.toString("utf8")).toContain("Vanta");
  expect(await readVantaFile("vanta-v2-5","../README.md")).toBeNull();
  expect(await readVantaFile("vanta-v2-5","/etc/passwd")).toBeNull();
  expect(await readVantaFile("unknown","00 Start Here/Home.md")).toBeNull();
  const archive=await archiveVantaFiles("vanta-v2-5");expect(archive?.readUInt32LE(0)).toBe(0x04034b50);
 });
 it("traduz links internos de notas Obsidian sem executar conteúdo",async()=>{
  const links=resolveVaultWikilinks("Consulte [[Home]] e [[missing]].","vanta-v2-5",await getVantaFiles("vanta-v2-5"));
  expect(links).toContain("/catalogo/vault/vanta-v2-5/arquivo/00%20Start%20Here/Home.md");
  expect(links).toContain("missing");
 });
});
