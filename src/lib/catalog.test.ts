import {describe,expect,it} from "vitest";
import {getCatalogIndex} from "./catalog";
describe("catálogo Roforge",()=>{
 it("classifica Skills próprias, externas e parceiras",async()=>{
  const items=await getCatalogIndex("skill");
  expect(items.filter(item=>item.origin==="own")).toHaveLength(11);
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
 it("mantém slugs únicos dentro de cada tipo",async()=>{
  const all=await Promise.all((["skill","agent","mcp","api"] as const).map(kind=>getCatalogIndex(kind)));
  for(const items of all)expect(new Set(items.map(item=>item.slug)).size).toBe(items.length);
 });
});