import {cache} from "react";
import {lstat,readdir,readFile} from "node:fs/promises";
import {basename,extname,join} from "node:path";
import {createZipArchive} from "./zip-archive";
import {getVaultEntry} from "./resource-catalog";
import type {VaultFileInfo} from "@/components/catalog/vault-file-browser";

const ROOT=join(process.cwd(),"vaults","vanta-v2-5","content");
const extensions=new Set([".md",".txt",".png",".jpg",".jpeg",".webp",".gif",".lua",".luau",".json",".css",".yml",".yaml"]);
const images=new Set([".png",".jpg",".jpeg",".webp",".gif"]);
const mediaTypes:Record<string,string>={".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".webp":"image/webp",".gif":"image/gif",".md":"text/plain",".txt":"text/plain",".json":"text/plain",".lua":"text/plain",".luau":"text/plain",".css":"text/plain",".yml":"text/plain",".yaml":"text/plain"};
export function vaultMediaType(path:string){return mediaTypes[extname(path).toLowerCase()]??"application/octet-stream";}
async function walkVault(dir:string,subpath=""):Promise<VaultFileInfo[]>{
 const entries=await readdir(dir,{withFileTypes:true});const result:VaultFileInfo[]=[];
 for(const entry of entries){
  if(entry.name.startsWith("."))continue;
  const path=subpath?subpath+"/"+entry.name:entry.name;
  if(entry.isDirectory()){result.push(...await walkVault(join(dir,entry.name),path));continue;}
  if(!entry.isFile()||!extensions.has(extname(entry.name).toLowerCase()))continue;
  const info=await lstat(join(dir,entry.name));
  if(!info.isFile()||info.isSymbolicLink()||info.size>5_000_000)continue;
  result.push({path,size:info.size,kind:images.has(extname(entry.name).toLowerCase())?"image":"text"});
 }
 return result.sort((a,b)=>a.path.localeCompare(b.path,"pt-BR"));
}
export const getVantaFiles=cache(async(slug:string):Promise<VaultFileInfo[]>=>{
 if(slug!=="vanta-v2-5"||(await getVaultEntry(slug))?.redistribution!=="permitted")return [];
 return walkVault(ROOT);
});
export function vaultFileUrl(slug:string,path:string){
 return "/catalogo/vault/"+encodeURIComponent(slug)+"/arquivo/"+path.split("/").map(encodeURIComponent).join("/");
}
export async function readVantaFile(slug:string,path:string):Promise<Buffer|null>{
 if(path.length>600||path.startsWith("/")||path.includes("\\")||path.split("/").some(s=>!s||s==="."||s===".."||s.startsWith(".")))return null;
 const f=(await getVantaFiles(slug)).find(x=>x.path===path);
 if(!f)return null;
 const absolute=join(ROOT,...path.split("/"));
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
 return createZipArchive(entries);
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
