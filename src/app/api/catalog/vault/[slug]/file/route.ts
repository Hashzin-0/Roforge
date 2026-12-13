import {NextRequest} from "next/server";
import {basename} from "node:path";
import {getRateLimitKey} from "@/lib/server/request-guard";
import {checkRateLimit} from "@/lib/server/rate-limit";
import {getVantaFiles,readVantaFile,vaultMediaType} from "@/lib/vault-files";
type Props={params:Promise<{slug:string}>};
export async function GET(request:NextRequest,{params}:Props){
 const limit=checkRateLimit("vault-file:"+getRateLimitKey(request),60,60_000);
 if(!limit.allowed)return new Response("Muitas requisições.",{status:429,headers:{"Retry-After":String(Math.ceil((limit.resetAt-Date.now())/1000))}});
 const {slug}=await params;
 const path=new URL(request.url).searchParams.get("path")??"";
 if(!path||path.length>600||!((await getVantaFiles(slug)).some(f=>f.path===path)))return new Response("Arquivo não encontrado.",{status:404});
 const data=await readVantaFile(slug,path);if(!data)return new Response("Arquivo não encontrado.",{status:404});
 const kind=vaultMediaType(path);
 const inline=(kind.startsWith("image/")||kind==="audio/mpeg"||kind==="video/mp4")&&new URL(request.url).searchParams.get("download")!=="1";
 const disposition=(inline?"inline":"attachment")+'; filename="'+basename(path).replace(/[^\p{L}\p{N}._ -]/gu,"_")+'"';
 return new Response(new Uint8Array(data),{headers:{"Content-Type":kind,"Content-Disposition":disposition,"X-Content-Type-Options":"nosniff","Content-Security-Policy":"sandbox","Cache-Control":"public,max-age=3600","Content-Length":String(data.length)}});
}
