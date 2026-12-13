import {cache} from "react";
import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {z} from "zod";

const origin=z.enum(["own","external","partner"]);
const url=z.string().url().refine(value=>value.startsWith("https://"),"Apenas links HTTPS.");
export const assetCategories=[
 {slug:"3d",title:"Modelos 3D",description:"Objetos, cenários e criaturas tridimensionais."},
 {slug:"2d",title:"Assets 2D",description:"Sprites, imagens e ilustrações."},
 {slug:"r6",title:"Rigs R6",description:"Personagens e modelos compatíveis com R6."},
 {slug:"r15",title:"Rigs R15",description:"Personagens e modelos compatíveis com R15."},
 {slug:"vfx",title:"VFX",description:"Partículas, explosões, efeitos e flipbooks."},
 {slug:"ui",title:"UI",description:"Componentes, ícones, HUDs e interfaces."},
 {slug:"ux",title:"UX",description:"Interações, fluxos e padrões de experiência."},
 {slug:"sfx",title:"SFX",description:"Efeitos sonoros."},
 {slug:"music",title:"Músicas",description:"Trilhas e faixas musicais."},
 {slug:"animations",title:"Animações",description:"Movimentos e sequências para rigs e objetos."},
 {slug:"materials",title:"Materiais e texturas",description:"Materiais PBR, decals e texturas."},
 {slug:"maps",title:"Mapas e ambientes",description:"Layouts, biomas, cenários e mapas."},
 {slug:"shaders",title:"Shaders",description:"Recursos e técnicas de efeitos gráficos."}
] as const;
export type AssetCategory=typeof assetCategories[number]["slug"];
const categorySlugs=assetCategories.map(category=>category.slug) as [AssetCategory,...AssetCategory[]];
const assetSchema=z.object({
 slug:z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
 title:z.string().min(1).max(140),
 description:z.string().min(1).max(600),
 categories:z.array(z.enum(categorySlugs)).min(1),
 origin,
 author:z.string().min(1),
 authorUrl:url.optional(),
 license:z.string().min(1),
 sourceUrl:url,
 tags:z.array(z.string()).default([]),
 format:z.string().min(1).max(40),
 sizeBytes:z.number().int().nonnegative().optional(),
 previewUrl:z.string().regex(/^\/assets\/files\/[A-Za-z0-9/_-]+\.(?:png|jpg|jpeg|webp|gif|mp4|webm|mp3|wav|ogg)$/).optional(),
 downloadUrl:z.string().regex(/^\/assets\/files\/[A-Za-z0-9/_-]+\.[A-Za-z0-9]+$/).optional(),
 previewKind:z.enum(["image","video","audio","model","none"]).default("none")
}).strict();
const vaultSchema=z.object({
 slug:z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
 title:z.string().min(1),
 description:z.string().min(1),
 origin,author:z.string().min(1),authorUrl:url.optional(),sourceUrl:url.optional(),
 version:z.string(),license:z.string(),redistribution:z.enum(["restricted","permitted"]),
 notice:z.string(),tags:z.array(z.string()),sections:z.array(z.string()),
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
 return category?data.filter(item=>item.categories.includes(category)):data;
}
export async function getAssetEntry(slug:string){return (await getAssetIndex()).find(item=>item.slug===slug)??null;}
export async function getVaultIndex():Promise<VaultItem[]>{
 const data=await loadVaults();const seen=new Set<string>();
 for(const entry of data){if(seen.has(entry.slug))throw new Error("Vault duplicado: "+entry.slug);seen.add(entry.slug);}
 return data;
}
export async function getVaultEntry(slug:string){return (await getVaultIndex()).find(item=>item.slug===slug)??null;}
