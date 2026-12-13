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
  expect(items.filter(item=>item.origin==="own")).toHaveLength(16);
  expect(items.some(item=>item.slug==="directives-list"&&item.endpoint==="/api/v1/directives")).toBe(true);
  expect(items.some(item=>item.slug==="directive-detail"&&item.endpoint==="/api/v1/directives/{slug}")).toBe(true);
  expect(items.some(item=>item.slug==="roblox-open-cloud"&&item.origin==="external")).toBe(true);
 });

 it("cobre todas as rotas HTTP efetivamente implementadas no catálogo de APIs",async()=>{
  const own=(await getCatalogIndex("api")).filter(item=>item.origin==="own");
  const actualRoutes=[
   "/api/v1/directives","/api/v1/directives/{slug}","/api/v1/components","/api/v1/components/{className}",
   "/api/v1/ui/validate","/api/v1/ui/export/luau","/api/v1/ui/export/rbxmx",
   "/api/v1/capabilities/platforms","/api/v1/capabilities/audit","/api/v1/capabilities/convert","/api/v1/capabilities/install",
   "/api/catalog/{kind}/{slug}/archive","/api/catalog/diretriz/{slug}/file","/api/catalog/skill/{slug}/file",
   "/api/catalog/skill/{slug}/references","/api/catalog/skill/{slug}/showcase"
  ];
  expect(own.map(item=>item.endpoint).sort()).toEqual(actualRoutes.sort());
  expect(own.every(item=>item.method==="GET"||item.method==="POST")).toBe(true);
  expect(own.every(item=>item.content?.includes("pública e anônima"))).toBe(true);
  expect(own.some(item=>item.content?.includes("Exige Bearer"))).toBe(false);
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
  const anime=await getCatalogEntry("skill","anime-td-maps");
   expect(anime?.author).toBe("Kim");
   expect(anime?.authorUrl).toBe("https://discord.com/users/1102529638443528202");
   expect(anime?.origin).toBe("external");
   const external=await getCatalogEntry("skill","lihfolk-ui");
  expect(external?.authorUrl).toBe("https://github.com/lihfolk-cy");
  expect(external?.downloadUrl).toContain("raw.githubusercontent.com");
 });
 it("exibe somente comandos de instalação atribuídos a fontes reais",async()=>{
  const rbx=await getCatalogEntry("skill","rbxui-studio");
  expect(rbx?.installCommands).toHaveLength(2);
  expect(rbx?.installCommands?.[0].command).toContain("npm install");
  expect(rbx?.installCommands?.[1].command).toContain("claude mcp add");
  const lihSkill=await getCatalogEntry("skill","lihfolk-ui");
  const lihAgent=await getCatalogEntry("agent","council-chair");
  expect(lihSkill?.installCommands?.[0].command).toContain("/plugin install lihfolk@lihfolk");
  expect(lihAgent?.installCommands?.[0].environment).toContain("Claude Code");
  expect(lihAgent?.installCommands?.[0].sourceUrl).toContain("43ba05db");
  const own=await getCatalogEntry("skill","3d-interactive-ui");
  expect(own?.installCommands).toBeUndefined();
  const partner=await getCatalogEntry("skill","deepwork-2-5");
  expect(partner?.installCommands).toBeUndefined();
 });
 it("gera o pacote ZIP completo apenas quando há arquivos adicionais",async()=>{
  const archive=await getCatalogArchive("skill","3d-interactive-ui");
  expect(archive?.readUInt32LE(0)).toBe(0x04034b50);
  expect(await getCatalogArchive("agent","council-chair")).toBeNull();
 });
 it("publica curadoria somente para Skills próprias, sem inventar resultados",async()=>{
  const own=await getCatalogEntry("skill","3d-interactive-ui");
  expect(own?.references?.some(ref=>ref.id==="R23")).toBe(true);
  expect(own?.references?.some(ref=>ref.id==="R21")).toBe(false);
  expect(own?.showcaseResults).toEqual([]);
  expect(own?.files?.some(file=>file.path==="references/curated-references.json")).toBe(true);
  expect((await getCatalogEntry("skill","kardec-installer"))?.references).toEqual([]);
  expect((await getCatalogEntry("skill","lihfolk-ui"))?.references).toBeUndefined();
 });
 it("mantém slugs únicos dentro de cada tipo",async()=>{
  const all=await Promise.all((["skill","agent","mcp","api"] as const).map(kind=>getCatalogIndex(kind)));
  for(const items of all)expect(new Set(items.map(item=>item.slug)).size).toBe(items.length);
 });
});