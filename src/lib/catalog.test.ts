import {describe,expect,it} from "vitest";
import {getCatalogArchive,getCatalogEntry,getCatalogIndex} from "./catalog";
describe("catálogo Roforge",()=>{
 it("classifica Skills próprias, externas e parceiras",async()=>{
  const items=await getCatalogIndex("skill");
  expect(items.filter(item=>item.origin==="own")).toHaveLength(12);
  expect(items.filter(item=>item.origin==="partner")).toHaveLength(56);
  expect(items.some(item=>item.slug==="deepwork-2-5"&&item.origin==="partner")).toBe(true);
  expect(items.some(item=>item.slug==="rbxui-studio"&&item.origin==="external")).toBe(true);
 });
 it("separa os três agentes externos de LihFolk das Skills",async()=>{
  const items=await getCatalogIndex("agent");
  expect(items).toHaveLength(3);
  expect(items.every(item=>item.origin==="external")).toBe(true);
 });
 it("lista APIs existentes e a referência oficial externa",async()=>{
  const items=await getCatalogIndex("api");
  expect(items.filter(item=>item.origin==="own")).toHaveLength(4);
  expect(items.some(item=>item.slug==="roblox-open-cloud"&&item.origin==="external")).toBe(true);
 });
 it("não inventa servidores MCP sem implementação ou manifesto",async()=>{
  expect(await getCatalogIndex("mcp")).toHaveLength(0);
 });
 it("expõe pacote, download e perfil do autor nas Skills",async()=>{
  const own=await getCatalogEntry("skill","3d-interactive-ui");
  expect(own?.downloadUrl).toContain("/api/catalog/skill/3d-interactive-ui/file");
  expect(own?.files?.some(file=>file.path==="references/container-selection.md")).toBe(true);
  expect(own?.files?.some(file=>file.path==="evals/cases.json")).toBe(true);
  const partner=await getCatalogEntry("skill","deepwork-2-5");
  expect(partner?.authorUrl).toBe("https://discord.com/users/1554985376731500676");
  const external=await getCatalogEntry("skill","lihfolk-ui");
  expect(external?.authorUrl).toBe("https://github.com/lihfolk-cy");
  expect(external?.downloadUrl).toContain("raw.githubusercontent.com");
 });
 it("gera o pacote ZIP completo apenas quando há arquivos adicionais",async()=>{
  const archive=await getCatalogArchive("skill","3d-interactive-ui");
  expect(archive?.readUInt32LE(0)).toBe(0x04034b50);
  expect(await getCatalogArchive("agent","council-chair")).toBeNull();
 });
 it("mantém slugs únicos dentro de cada tipo",async()=>{
  const all=await Promise.all((["skill","agent","mcp","api"] as const).map(kind=>getCatalogIndex(kind)));
  for(const items of all)expect(new Set(items.map(item=>item.slug)).size).toBe(items.length);
 });
});