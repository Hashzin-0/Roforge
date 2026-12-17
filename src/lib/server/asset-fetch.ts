import type {AssetItem} from "../resource-catalog";
import {skyUrl} from "../roblox-assets";
import {sketchfabDownloadInfo} from "../objaverse-assets";

export const ASSET_CHUNK_BYTES=131072;
function allowed(url:URL){
 const host=url.hostname;
 return url.protocol==="https:"&&!url.username&&!url.password&&!url.port&&
  (host==="raw.githubusercontent.com"||host==="nextz0123.github.io"||host==="huggingface.co"||host.endsWith(".hf.co")||host.endsWith(".huggingface.co"));
}
export async function fetchAssetChunk(item:AssetItem,offset:number,part=1,fetcher:typeof fetch=fetch){
 if(!Number.isSafeInteger(offset)||offset<0||offset>2_000_000_000||!Number.isSafeInteger(part)||part<1)throw new Error("INVALID_INPUT");
 const remote=item.remote;
 let target:string;
 let sha256:string|undefined;
 if(remote?.provider==="skyrally"&&part===1){target=skyUrl(remote.path);sha256=remote.sha256;}
 else if(remote?.provider==="sketchfab"&&part===1)target=sketchfabDownloadInfo(remote).mirrorDownload.url;
 else if(remote?.provider==="kim"&&remote.downloads[part-1]){
  target=remote.downloads[part-1].url;sha256=remote.downloads[part-1].sha256;
 }else throw new Error("DOWNLOAD_UNAVAILABLE");
 const end=offset+ASSET_CHUNK_BYTES-1;
 let response:Response|undefined;
 const signal=AbortSignal.timeout(15000);
 for(let redirects=0;redirects<=4;redirects++){
  const url=new URL(target);
  if(!allowed(url))throw new Error("HOST_NOT_ALLOWED");
  response=await fetcher(url,{headers:{Range:"bytes="+offset+"-"+end,"Accept-Encoding":"identity"},redirect:"manual",signal,cache:"no-store"});
  if([301,302,303,307,308].includes(response.status)){
   const location=response.headers.get("location");
   await response.body?.cancel();
   if(!location)throw new Error("INVALID_REDIRECT");
   target=new URL(location,url).href;continue;
  }
  break;
 }
 if(!response||response.status!==206){await response?.body?.cancel();throw new Error("RANGE_UNAVAILABLE");}
 const range=response.headers.get("content-range")?.match(/^bytes (\d+)-(\d+)\/(\d+)$/);
 if(!range||Number(range[1])!==offset||Number(range[2])>end||!response.body){await response.body?.cancel();throw new Error("INVALID_RANGE");}
 const reader=response.body.getReader(), chunks:Uint8Array[]=[];
 let size=0;
 try{
  for(;;){const {value,done}=await reader.read();if(done)break;size+=value.length;
   if(size>ASSET_CHUNK_BYTES)throw new Error("CHUNK_TOO_LARGE");chunks.push(value);}
 }finally{await reader.cancel().catch(()=>undefined);}
 if(size!==Number(range[2])-offset+1)throw new Error("INCOMPLETE_CHUNK");
 const total=Number(range[3]);
 return {encoding:"base64",data:Buffer.concat(chunks).toString("base64"),offset,bytes:size,totalBytes:total,
  nextOffset:offset+size<total?offset+size:null,sha256};
}
