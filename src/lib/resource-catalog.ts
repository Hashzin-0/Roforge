import {cache} from "react";
import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {z} from "zod";
import {assetCategories,type AssetCategory} from "./asset-categories";
import {Availability} from "./resource-lifecycle";
import {loadObjaverseAssets} from "./objaverse-assets";
import {loadRobloxAssets} from "./roblox-assets";
import {loadOpenModels} from "./open-models";
import {releaseOverrides} from "./server/resource-lifecycle";
export {assetCategories} from "./asset-categories";
export type {AssetCategory} from "./asset-categories";

const origin=z.enum(["own","external","partner"]);
const url=z.string().url().refine(value=>value.startsWith("https://"),"Apenas links HTTPS.");
const categorySlugs=assetCategories.map(category=>category.slug) as [AssetCategory,...AssetCategory[]];
export const assetSchema=z.object({
 slug:z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
 title:z.string().min(1).max(140),
 description:z.string().min(1).max(600),
 categories:z.array(z.enum(categorySlugs)).min(1),
 origin,
 author:z.string().min(1),
 authorUrl:url.optional(),
 socialLinks:z.array(z.object({label:z.string().min(1).max(60),url}).strict()).max(8).optional(),
 license:z.string().min(1),
 sourceUrl:url,
 tags:z.array(z.string()),
 format:z.string().min(1).max(40),
 sizeBytes:z.number().int().nonnegative().optional(),
 previewUrl:z.string().regex(/^\/assets\/files\/[A-Za-z0-9/_-]+\.(?:png|jpg|jpeg|webp|gif|mp4|webm|mp3|wav|ogg|glb)$/).optional(),
 downloadUrl:z.string().regex(/^\/assets\/files\/[A-Za-z0-9/_-]+\.[A-Za-z0-9]+$/).optional(),
 downloadParts:z.array(z.object({label:z.string().min(1).max(100),url:z.string().regex(/^\/assets\/files\/[A-Za-z0-9/_-]+\.[A-Za-z0-9]+$/),sizeBytes:z.number().int().positive()}).strict()).min(2).max(20).optional(),
 remote:z.discriminatedUnion("provider",[
  z.object({provider:z.literal("sketchfab"),uid:z.string().regex(/^[a-f0-9]{32}$/),path:z.string().regex(/^glbs\/000-[0-9]{3}\/[a-f0-9]{32}\.glb$/)}).strict(),
  z.object({provider:z.literal("kim"),downloads:z.array(z.object({
   format:z.enum(["glb","rbxmx"]),url:z.string().url().refine(v=>v.startsWith("https://nextz0123.github.io/catalogo-3d/")),
   sha256:z.string().regex(/^[a-f0-9]{64}$/),bytes:z.number().int().positive()
  }).strict()).min(1)}).strict(),
  z.object({provider:z.literal("skyrally"),path:z.string().regex(/^assets\/models\/[A-Za-z0-9_\/-]+\.glb$/),sha256:z.string().regex(/^[a-f0-9]{64}$/),bytes:z.number().int().positive().max(99000000)}).strict(),
  z.object({provider:z.literal("open-library"),source:z.enum(["papy","mint"]),path:z.string().min(1).max(300),id:z.string().regex(/^[a-f0-9]{40,64}$/),bytes:z.number().int().positive().max(20000000)}).strict(),
  z.object({provider:z.literal("roblox-store"),assetId:z.number().int().positive().safe()}).strict(),
  z.object({provider:z.enum(["free3d","cgtrader","pixabay","itch"])}).strict()
 ]).optional(),
 remotePreviewUrl:url.optional(),
 availability:Availability.default("available"),
 previewKind:z.enum(["image","video","audio","model","none"])
}).strict();
const vaultSchema=z.object({
 slug:z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
 title:z.string().min(1),
 description:z.string().min(1),
 origin,author:z.string().min(1),authorUrl:url.optional(),sourceUrl:url.optional(),
 version:z.string(),license:z.string(),redistribution:z.enum(["restricted","permitted"]),
 notice:z.string(),availability:Availability.default("available"),tags:z.array(z.string()),sections:z.array(z.string()),
 itemCount:z.number().int().nonnegative().optional(),
 documentCount:z.number().int().nonnegative().optional()
}).strict();
export type AssetItem=z.infer<typeof assetSchema>;
export type VaultItem=z.infer<typeof vaultSchema>;
async function readCatalog<T>(file:string,schema:z.ZodType<T,z.ZodTypeDef,unknown>):Promise<T>{
 const content=await readFile(join(process.cwd(),file),"utf8");
 return schema.parse(JSON.parse(content));
}
const loadSourcePageAssets=cache(async()=>[
 ...await readCatalog("assets/source-pages.json",z.array(assetSchema)),
 ...await readCatalog("assets/kim-library.json",z.array(assetSchema))
]);
const loadAssets=cache(()=>readCatalog("assets/catalog.json",z.array(assetSchema)));
const loadVaults=cache(()=>readCatalog("vaults/catalog.json",z.array(vaultSchema)));
let assetRecords:Promise<Map<string,AssetItem>>|undefined;
function assetRecordsBySlug(){
 if(!assetRecords)assetRecords=(async()=>{
  const data=[...await loadAssets(),...await loadObjaverseAssets(),...await loadSourcePageAssets(),...await loadRobloxAssets(),...await loadOpenModels()];
  const records=new Map<string,AssetItem>();
  for(const item of data){if(records.has(item.slug))throw new Error("Asset duplicado: "+item.slug);records.set(item.slug,item);}
  return records;
 })().catch(error=>{assetRecords=undefined;throw error;});
 return assetRecords;
}
export async function getAssetIndex(category?:AssetCategory):Promise<AssetItem[]>{
 const records=await assetRecordsBySlug();
 const overrides=await releaseOverrides();
 const entries=Array.from(records.values()).filter(item=>!category||item.categories.includes(category))
  .map(item=>({...item,availability:overrides.get("catalog:asset:"+item.slug)??item.availability??"available"}));
 return entries;
}
/** Read a bounded window without materializing and copying the entire catalog. */
export async function getAssetIndexPage(offset:number,limit:number):Promise<{items:AssetItem[];total:number}>{
 if(!Number.isSafeInteger(offset)||offset<0||!Number.isSafeInteger(limit)||limit<1||limit>100)
  throw new RangeError("Paginação inválida");
 const records=await assetRecordsBySlug();
 const overrides=await releaseOverrides();
 const items:AssetItem[]=[];
 let position=0;
 for(const item of records.values()){
  if(position++<offset)continue;
  items.push({...item,availability:overrides.get("catalog:asset:"+item.slug)??item.availability??"available"});
  if(items.length===limit)break;
 }
 return {items,total:records.size};
}
export async function getAssetEntry(slug:string){
 const item=(await assetRecordsBySlug()).get(slug);
 if(!item)return null;
 const overrides=await releaseOverrides();
 return {...item,availability:overrides.get("catalog:asset:"+slug)??item.availability??"available"};
}
const doomFileSchema=z.object({path:z.string().min(1).max(600),size:z.number().int().nonnegative(),kind:z.enum(["image","text","other"])}).strict();
const loadDoomFiles=cache(()=>readCatalog("vaults/doom/index.json",z.array(doomFileSchema)));
export async function getVaultIndex():Promise<VaultItem[]>{
 const data=await loadVaults();const seen=new Set<string>();
 for(const entry of data){if(seen.has(entry.slug))throw new Error("Vault duplicado: "+entry.slug);seen.add(entry.slug);}
 const files=data.some(item=>item.slug==="doom")?await loadDoomFiles():null;
 const overrides=await releaseOverrides();
 return data.map(item=>{const original=item.slug==="doom"&&files?{...item,itemCount:files.length,documentCount:files.filter(file=>file.kind==="text").length}:item;
  return {...original,availability:overrides.get("catalog:vault:"+item.slug)??item.availability??"available"};});
}
export async function getVaultEntry(slug:string){return (await getVaultIndex()).find(item=>item.slug===slug)??null;}


