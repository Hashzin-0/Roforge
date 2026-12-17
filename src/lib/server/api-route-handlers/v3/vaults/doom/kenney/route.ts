import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { NextResponse } from "next/server";
import { z } from "zod";
import {getVaultEntry} from "@/lib/resource-catalog";

const partSchema=z.object({
 filename:z.string().regex(/^kenney-cc0-[0-9]{3}\.zip$/),
 fileCount:z.number().int().positive(),
 uncompressedBytes:z.number().int().positive(),
 size:z.number().int().positive().max(95_000_000),
 sha256:z.string().regex(/^[a-f0-9]{64}$/)
});
const schema=z.object({
 sourceRepository:z.literal("shorepine/kenney"),
 sourceCommitSha:z.string().regex(/^[0-9a-f]{40}$/),
 license:z.literal("CC0-1.0"),
 creator:z.string(),
 fileCount:z.number().int().positive(),
 uncompressedBytes:z.number().int().positive(),
 parts:z.array(partSchema).nonempty(),
 exclusions:z.string()
}).passthrough();
const origin="https://raw.githubusercontent.com/Hashzin-0/Roforge/fix/anime-td-maps-kim-credit/vaults/doom/archives/kenney-cc0/";

export async function GET(){
 const vault=await getVaultEntry("doom");
 if(vault?.availability!=="available")return NextResponse.json({error:"NOT_RELEASED",availability:vault?.availability??"development"},{status:423,headers:{"Cache-Control":"no-store"}});
 try{
  const raw=await readFile(join(process.cwd(),"vaults/doom/archives/kenney-cc0/index.json"),"utf8");
  const data=schema.parse(JSON.parse(raw));
  if(data.parts.reduce((n,p)=>n+p.fileCount,0)!==data.fileCount)throw new Error("Contagem de ZIPs invalida");
  if(data.parts.reduce((n,p)=>n+p.uncompressedBytes,0)!==data.uncompressedBytes)throw new Error("Tamanho original divergente");
  return NextResponse.json({
   sourceRepository:data.sourceRepository,
   sourceCommitSha:data.sourceCommitSha,
   creator:data.creator,
   license:data.license,
   fileCount:data.fileCount,
   uncompressedBytes:data.uncompressedBytes,
   manifestUrl:origin+"manifest.jsonl.gz",
   exclusions:data.exclusions,
   parts:data.parts.map(p=>({...p,downloadUrl:origin+encodeURIComponent(p.filename)}))
  },{headers:{"Cache-Control":"public, max-age=300"}});
 }catch{
  return NextResponse.json({error:"Acervo Kenney indisponivel ou inconsistente."},{status:503});
 }
}
