import {describe,it,expect,vi} from "vitest";
// Test the real Vault index reader outside Next.js request context; only bypass
// the Data Cache wrapper, which requires incrementalCache in a running server.
vi.mock("next/cache",()=>({unstable_cache:(callback: (...args: unknown[])=>unknown)=>callback}));
import {existsSync,readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {deflateSync} from "node:zlib";
import {join} from "node:path";
import {assetCategories,getAssetIndex,getVaultEntry,getVaultIndex} from "./resource-catalog";
import {getVantaFiles,getVantaArchiveParts,getVantaArchiveOmissions,MAX_VAULT_ZIP_BYTES,readVantaFile,archiveVantaFiles,resolveVaultWikilinks,vaultFileUrl,vaultRawFileUrl} from "./vault-files";
describe("Vaults e Assets do catálogo",()=>{
 it("compacta o índice grande do Doom abaixo do limite por item do Data Cache",()=>{
  const raw=JSON.parse(readFileSync(join(process.cwd(),"vaults/doom/index.json"),"utf8")) as unknown;
  const encoded=deflateSync(Buffer.from(JSON.stringify(raw))).toString("base64");
  expect(Buffer.byteLength(JSON.stringify(encoded),"utf8")).toBeLessThan(2_000_000);
 });
 it("tem slugs únicos e as subcategorias obrigatórias",()=>{expect(new Set(assetCategories.map(item=>item.slug)).size).toBe(assetCategories.length);for(const slug of ["3d","2d","r6","r15","vfx","ui","ux","sfx"])expect(assetCategories.some(item=>item.slug===slug)).toBe(true);});
 it("cadastra 24 assets com downloads e autorização específica declarada",async()=>{
  const assets=await getAssetIndex();
  expect(assets.filter(item=>!item.remote)).toHaveLength(24);
  expect(assets.every(item=>item.sourceUrl.startsWith("https://")&&item.license&&item.format)).toBe(true);
  expect((await getAssetIndex("ui")).length).toBe(6);
  expect((await getAssetIndex("maps")).length).toBe(12);
  expect(assets.filter(item=>item.availability==="soon"&&item.author==="Autor não identificado")).toHaveLength(0);
  expect(assets.filter(item=>item.author==="Shuriken Studio")).toHaveLength(6);
  expect(assets.filter(item=>item.author==="gvesster")).toHaveLength(2);
  expect(assets.filter(item=>item.slug.startsWith("shuriken-")).every(item=>item.downloadUrl&&item.license.includes("proíbe redistribuir")&&item.license.includes("autorização específica"))).toBe(true);
  expect(assets.find(item=>item.slug==="gfxcomet-blade-ball-stats-2")?.downloadUrl).toMatch(/\.zip$/);
 });
 it("verifica que os 12 pacotes publicados são os bytes originais SHA-256 da remessa",async()=>{
  const manifest=JSON.parse(readFileSync(join(process.cwd(),"assets/import-sources-2026-12-15.json"),"utf8")) as {entries:{slug:string;bytes:number;sha256:string;destination:string}[]};
  expect(manifest.entries).toHaveLength(12);
  const assets=await getAssetIndex();
  for(const record of manifest.entries){
   const entry=assets.find(item=>item.slug===record.slug);
   expect(entry?.downloadUrl).toBe("/"+record.destination.replace("public/",""));
   const bytes=readFileSync(join(process.cwd(),record.destination));
   expect(bytes.length).toBe(record.bytes);
   expect(createHash("sha256").update(bytes).digest("hex")).toBe(record.sha256);
  }
 });

 it("publica Rewards, R15 e dois ZIPs independentes do Stylized Tree",async()=>{
  const assets=await getAssetIndex();
  for(const [slug,size] of [["rewards-roblox-system",5502],["r15-movement-system-upload",243637]] as const){
   const asset=assets.find(item=>item.slug===slug);
   expect(asset?.availability).toBe("available");
   expect(asset?.downloadUrl).toMatch(/\.zip$/);
   expect(readFileSync(join(process.cwd(),"public",asset!.downloadUrl!.slice(1))).length).toBe(size);
  }
  const trees=assets.find(item=>item.slug==="stylized-tree-upload");
  expect(trees?.availability).toBe("available");
  expect(trees?.downloadParts?.map(item=>item.sizeBytes)).toEqual([69388171,59939069]);
  expect(trees?.downloadParts?.map(item=>readFileSync(join(process.cwd(),"public",item.url.slice(1))).length)).toEqual([69388171,59939069]);
 });
 it("publica o primeiro asset de animação R15 sem alterar a sequência original",async()=>{
  const items=await getAssetIndex("animations");
  const r15=await getAssetIndex("r15");
  const asset=items.find(item=>item.slug==="npcmotion-a-person-throwing-something");
  expect(asset).toBeDefined();
  expect(r15.some(item=>item.slug===asset?.slug)).toBe(true);
  expect(asset?.author).toBe("NPCMotion");
  expect(asset?.authorUrl).toBe("https://www.npcmotion.com/");
  expect(asset?.sourceUrl).toBe("https://www.npcmotion.com/free-roblox-animations/a-person-throwing-something-f31bacaf");
  expect(asset?.previewKind).toBe("none");
  const file=readFileSync(join(process.cwd(),"public/assets/files/npcmotion/a-person-throwing-something.rbxmx"));
  expect(file.length).toBe(709755);
  expect(createHash("sha256").update(file).digest("hex")).toBe("c8cb4ac2e2757571f956be8aed23b357b61d9c3a1ae94c8029a4e22ef0560558");
  const xml=file.toString("utf8");
  expect(xml).toContain('<Item class="KeyframeSequence" referent="RBXSEQ">');
  expect((xml.match(/<Item class="Keyframe" /g)??[])).toHaveLength(90);
  expect(xml).not.toMatch(/<Item class="(?:Script|LocalScript|ModuleScript)"/);
 });
 it("Vanta V2.5 indica autorização especial sem apagar termos originais",async()=>{const vault=await getVaultEntry("vanta-v2-5");expect(vault?.redistribution).toBe("permitted");expect(vault?.license).toContain("Licença original");expect(vault?.sections.length).toBeGreaterThan(5);expect((await getVaultIndex()).length).toBe(2);expect((await getVaultEntry("doom"))?.itemCount).toBe((await getVantaFiles("doom")).length);});
 it("publica apenas arquivos originais importados e bloqueia traversal",async()=>{
  const files=await getVantaFiles("vanta-v2-5");
  expect(files.length).toBe(3285);
  expect(files.some(f=>f.path===".obsidian/app.json")).toBe(true);
  expect(files.some(f=>f.path==="Dimensions/Media/Stadium emblems 2026-11-30.zip")).toBe(true);
  for(const oldPath of ["00 Start Here","01 UI","START HERE.txt"])expect(existsSync(join(process.cwd(),oldPath))).toBe(false);
  expect(files.some(f=>f.path==="00 Start Here/Home.md")).toBe(true);expect(files.some(f=>f.path==="03 Animation/Animation Index.md")).toBe(true);
  const data=await readVantaFile("vanta-v2-5","00 Start Here/Home.md");
  expect(data?.toString("utf8")).toContain("Vanta");
  expect((await readVantaFile("vanta-v2-5","00 Start Here/Vanta Studio Methods.md"))?.toString("utf8")).toContain("Vanta");
  expect(await readVantaFile("vanta-v2-5","../README.md")).toBeNull();
  expect(await readVantaFile("vanta-v2-5","/etc/passwd")).toBeNull();
  expect(await readVantaFile("unknown","00 Start Here/Home.md")).toBeNull();
  const parts=await getVantaArchiveParts("vanta-v2-5"),omissions=await getVantaArchiveOmissions("vanta-v2-5");expect(parts.reduce((total,part)=>total+part.fileCount,0)+omissions.length).toBe(files.length);expect(parts.every(part=>part.size<=MAX_VAULT_ZIP_BYTES)).toBe(true);expect(omissions.some(file=>file.path==="Dimensions/Media/Stadium emblems 2026-11-30.zip")).toBe(true);const archive=await archiveVantaFiles("vanta-v2-5",1);expect(archive?.readUInt32LE(0)).toBe(0x04034b50);expect(archive?.length).toBeLessThan(4_400_000);expect(await archiveVantaFiles("vanta-v2-5",99)).toBeNull();
  expect(vaultFileUrl("vanta-v2-5","00 Start Here/Vanta Studio Methods.md")).toBe("/catalogo/vault/vanta-v2-5/arquivo/00%20Start%20Here/Vanta%20Studio%20Methods.md");
  expect(vaultRawFileUrl("https://github.com/Hashzin-0/Roforge/tree/main/vaults/vanta-v2-5/content","Dimensions/Media/a.zip")).toContain("/raw/refs/heads/main/vaults/vanta-v2-5/content/Dimensions/Media/a.zip");
 });
 it("mantém Doom disponível, com arquivos clicáveis e bloqueio de traversal",async()=>{const files=await getVantaFiles("doom");expect(files.length).toBeGreaterThan(9);expect(files.length).toBe((await getVaultEntry("doom"))?.itemCount);expect(files.some(x=>x.path==="14 Reference Library/DOOM_CATALOGS.json")).toBe(true);expect(await readVantaFile("doom","00 Start Here/Home.md")).not.toBeNull();expect((await getVaultEntry("doom"))?.availability).toBe("available");expect(await readVantaFile("doom","../vanta-v2-5/index.json")).toBeNull();});
 it("traduz links internos de notas Obsidian sem executar conteúdo",async()=>{
  const links=resolveVaultWikilinks("Consulte [[Home]] e [[missing]].","vanta-v2-5",await getVantaFiles("vanta-v2-5"));
  expect(links).toContain("/catalogo/vault/vanta-v2-5/arquivo/00%20Start%20Here/Home.md");
  expect(links).toContain("missing");
 });
 it("permite leitura inerte de Skills com diretorios ocultos licenciados, sem permitir arquivos secretos",async()=>{
  const skill=await readVantaFile("doom","18 Skills and Agents/Filhao2019/.plugins/cartoony-ui/skills/cartoony-ui/SKILL.md");
  expect(skill).not.toBeNull();
  expect(await readVantaFile("doom","18 Skills and Agents/Filhao2019/.git/config")).toBeNull();
  expect(await readVantaFile("doom","12 Skills e Ferramentas de IA/AI Game Dev Skills/Installed-Skills/3d-character-modeling/.git-metadata/config")).not.toBeNull();
  expect(await readVantaFile("doom","18 Skills and Agents/Filhao2019/../LICENSE")).toBeNull();
 });

});

