import {cache} from "react";
import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {z} from "zod";
import {assetCategories,type AssetCategory} from "./asset-categories";
import {Availability} from "./resource-lifecycle";
import {releaseOverrides} from "./server/resource-lifecycle";
export {assetCategories} from "./asset-categories";
export type {AssetCategory} from "./asset-categories";

const origin=z.enum(["own","external","partner"]);
const url=z.string().url().refine(value=>value.startsWith("https://"),"Apenas links HTTPS.");
const categorySlugs=assetCategories.map(category=>category.slug) as [AssetCategory,...AssetCategory[]];
const assetSchema=z.object({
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
async function readCatalog<T>(file:string,schema:z.ZodType<T>):Promise<T>{
 const content=await readFile(join(process.cwd(),file),"utf8");
 return schema.parse(JSON.parse(content));
}
const loadAssets=cache(()=>readCatalog("assets/catalog.json",z.array(assetSchema)));
const loadVaults=cache(()=>readCatalog("vaults/catalog.json",z.array(vaultSchema)));
export async function getAssetIndex(category?:AssetCategory):Promise<AssetItem[]>{
 const data=await loadAssets();
 const known=new Set<string>();
 for(const entry of data){if(known.has(entry.slug))throw new Error("Asset duplicado: "+entry.slug);known.add(entry.slug);}
 const overrides=await releaseOverrides();
 const entries=data.map(item=>({...item,availability:overrides.get("catalog:asset:"+item.slug)??item.availability??"available"}));
 return category?entries.filter(item=>item.categories.includes(category)):entries;
}
export async function getAssetEntry(slug:string){return (await getAssetIndex()).find(item=>item.slug===slug)??null;}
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
