import {cache} from "react";
import {lstat,readFile} from "node:fs/promises";
import {z} from "zod";
import {basename,extname,join} from "node:path";
import {createZipArchive} from "./zip-archive";
import {getVaultEntry} from "./resource-catalog";
import type {VaultFileInfo} from "@/components/catalog/vault-file-browser";

const ROOTS:Record<string,string>={"vanta-v2-5":join(process.cwd(),"vaults","vanta-v2-5","content"),doom:join(process.cwd(),"vaults","doom","content")};
const mediaTypes:Record<string,string>={".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".webp":"image/webp",".gif":"image/gif",".md":"text/plain",".txt":"text/plain",".json":"text/plain",".lua":"text/plain",".luau":"text/plain",".css":"text/plain",".yml":"text/plain",".yaml":"text/plain",".py":"text/plain",".ts":"text/plain",".tsx":"text/plain",".js":"text/plain",".mjs":"text/plain",".sh":"text/plain",".toml":"text/plain",".csv":"text/plain",".tsv":"text/plain",".mp3":"audio/mpeg",".mp4":"video/mp4",".zip":"application/zip",".rbxl":"application/octet-stream",".blend":"application/octet-stream",".blend1":"application/octet-stream",".fbx":"application/octet-stream",".glb":"model/gltf-binary",".gltf":"model/gltf+json",".obj":"text/plain",".mtl":"text/plain",".wav":"audio/wav",".ogg":"audio/ogg",".flac":"audio/flac",".mov":"video/quicktime",".webm":"video/webm",".pdf":"application/pdf",".ttf":"font/ttf",".otf":"font/otf",".psd":"application/octet-stream",".kra":"application/octet-stream",".ase":"application/octet-stream",".aseprite":"application/octet-stream",".svg":"image/svg+xml"};
export function vaultMediaType(path:string){return mediaTypes[extname(path).toLowerCase()]??"application/octet-stream";}
const FILE_INDEXES:Record<string,string>={"vanta-v2-5":join(process.cwd(),"vaults","vanta-v2-5","index.json"),doom:join(process.cwd(),"vaults","doom","index.json")};
const fileSchema=z.object({path:z.string().min(1).max(600),size:z.number().int().nonnegative().max(500_000_000),kind:z.enum(["image","text","other"])}).strict();
export const getVantaFiles=cache(async(slug:string):Promise<VaultFileInfo[]>=>{
 if(!FILE_INDEXES[slug]||(await getVaultEntry(slug))?.redistribution!=="permitted")return [];
 const raw=JSON.parse(await readFile(FILE_INDEXES[slug],"utf8")) as unknown;
 const list=z.array(fileSchema).parse(raw);if(slug==="vanta-v2-5"&&list.length!==3285)throw new Error("Vanta index mismatch");return list;
});
export function vaultFileUrl(slug:string,path:string){
 return "/catalogo/vault/"+encodeURIComponent(slug)+"/arquivo/"+path.split("/").map(encodeURIComponent).join("/");
}
export async function readVantaFile(slug:string,path:string):Promise<Buffer|null>{
 if((await getVaultEntry(slug))?.availability!=="available")return null;
 const allowedDotParts=new Set(slug==="doom"?[".obsidian",".plugins",".claude-plugin",".agent",".agents",".cursor",".codex-plugin",".devin"]:[".obsidian"]);
 if(path.length>600||path.startsWith("/")||path.includes("\\")||path.split("/").some(s=>!s||s==="."||s===".."||(s.startsWith(".")&&!allowedDotParts.has(s))))return null;
 const f=(await getVantaFiles(slug)).find(x=>x.path===path);
 if(!f)return null;
 const root=ROOTS[slug];if(!root)return null;const absolute=join(root,...path.split("/"));
 const info=await lstat(absolute);
 if(!info.isFile()||info.isSymbolicLink()||info.size!==f.size)return null;
 return readFile(absolute);
}
export type VaultArchivePart={number:number;fileCount:number;size:number};
/** Partes determinísticas independentes de build, evitando ZIP monolítico >20 MiB. */
export const getVantaArchiveParts=cache(async(slug:string):Promise<VaultArchivePart[]>=>{
 const files=await getVantaFiles(slug);
 const parts:VaultArchivePart[]=[];
 let size=0,count=0;
 for(const file of files){
  if(count>=200||size+file.size>16_000_000){
   if(count)parts.push({number:parts.length+1,fileCount:count,size});
   size=0;count=0;
  }
  size+=file.size;count++;
 }
 if(count)parts.push({number:parts.length+1,fileCount:count,size});
 return parts;
});
export async function archiveVantaFiles(slug:string,partNumber=1):Promise<Buffer|null>{
 if((await getVaultEntry(slug))?.availability!=="available")return null;
 const parts=await getVantaArchiveParts(slug);
 if(!Number.isInteger(partNumber)||partNumber<1||partNumber>parts.length)return null;
 const files=await getVantaFiles(slug);
 let start=0;
 for(let i=0;i<partNumber-1;i++)start+=parts[i].fileCount;
 const current=files.slice(start,start+parts[partNumber-1].fileCount);
 const entries=[];
 for(const file of current){
  const content=await readVantaFile(slug,file.path);if(!content)return null;
  entries.push({path:slug+"/"+file.path,content});
 }
 return createZipArchive(entries,34_000_000);
}
export function resolveVaultWikilinks(markdown:string,slug:string,files:VaultFileInfo[]):string{
 return markdown.replace(/(!?)\[\[([^\]]+)\]\]/g,(whole:string,embed:string,reference:string)=>{
  const [name,label]=reference.split("|");const lookup=name.split("#")[0].trim().replace(/\\/g,"/");
  const file=files.find(item=>item.path===lookup)||files.find(item=>item.path===lookup+".md")||
   files.find(item=>basename(item.path).toLocaleLowerCase("pt-BR")===basename(lookup).toLocaleLowerCase("pt-BR"))||
   files.find(item=>basename(item.path).toLocaleLowerCase("pt-BR")===(basename(lookup)+".md").toLocaleLowerCase("pt-BR"));
  if(!file)return label||name;
  const text=(embed?"Abrir mídia: ":"")+(label||basename(file.path));
  return "["+text+"]("+vaultFileUrl(slug,file.path)+")";
 });
}
