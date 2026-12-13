import {describe,it,expect} from "vitest";
import {existsSync} from "node:fs";
import {join} from "node:path";
import {assetCategories,getAssetIndex,getVaultEntry,getVaultIndex} from "./resource-catalog";
import {getVantaFiles,getVantaArchiveParts,readVantaFile,archiveVantaFiles,resolveVaultWikilinks} from "./vault-files";
describe("Vaults e Assets do catálogo",()=>{
 it("tem slugs únicos e as subcategorias obrigatórias",()=>{expect(new Set(assetCategories.map(item=>item.slug)).size).toBe(assetCategories.length);for(const slug of ["3d","2d","r6","r15","vfx","ui","ux","sfx"])expect(assetCategories.some(item=>item.slug===slug)).toBe(true);});
 it("publica somente assets com fonte, formato e licença identificados",async()=>{const assets=await getAssetIndex();expect(assets).toHaveLength(8);expect(assets.every(item=>item.sourceUrl.startsWith("https://")&&item.license&&item.format==="WEBP")).toBe(true);expect((await getAssetIndex("ui")).length).toBe(2);expect((await getAssetIndex("maps")).length).toBe(3);});
 it("Vanta V2.5 indica autorização especial sem apagar termos originais",async()=>{const vault=await getVaultEntry("vanta-v2-5");expect(vault?.redistribution).toBe("permitted");expect(vault?.license).toContain("Licença original");expect(vault?.sections.length).toBeGreaterThan(5);expect((await getVaultIndex()).length).toBe(1);});
 it("publica apenas arquivos originais importados e bloqueia traversal",async()=>{
  const files=await getVantaFiles("vanta-v2-5");
  expect(files.length).toBe(3285);
  expect(files.some(f=>f.path===".obsidian/app.json")).toBe(true);
  expect(files.some(f=>f.path==="Dimensions/Media/Stadium emblems 2026-11-30.zip")).toBe(true);
  for(const oldPath of ["00 Start Here","01 UI","START HERE.txt"])expect(existsSync(join(process.cwd(),oldPath))).toBe(false);
  expect(files.some(f=>f.path==="00 Start Here/Home.md")).toBe(true);expect(files.some(f=>f.path==="03 Animation/Animation Index.md")).toBe(true);
  const data=await readVantaFile("vanta-v2-5","00 Start Here/Home.md");
  expect(data?.toString("utf8")).toContain("Vanta");
  expect(await readVantaFile("vanta-v2-5","../README.md")).toBeNull();
  expect(await readVantaFile("vanta-v2-5","/etc/passwd")).toBeNull();
  expect(await readVantaFile("unknown","00 Start Here/Home.md")).toBeNull();
  const parts=await getVantaArchiveParts("vanta-v2-5");expect(parts.reduce((total,part)=>total+part.fileCount,0)).toBe(files.length);const archive=await archiveVantaFiles("vanta-v2-5",1);expect(archive?.readUInt32LE(0)).toBe(0x04034b50);expect(await archiveVantaFiles("vanta-v2-5",99)).toBeNull();
  expect(parts.some(part=>part.size>20_000_000)).toBe(true);
 });
 it("traduz links internos de notas Obsidian sem executar conteúdo",async()=>{
  const links=resolveVaultWikilinks("Consulte [[Home]] e [[missing]].","vanta-v2-5",await getVantaFiles("vanta-v2-5"));
  expect(links).toContain("/catalogo/vault/vanta-v2-5/arquivo/00%20Start%20Here/Home.md");
  expect(links).toContain("missing");
 });
});
