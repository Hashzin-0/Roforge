import {it,expect} from "vitest";
import {createHash} from "node:crypto";
it("checks public model integrity and ranges",async()=>{
 const results=await Promise.all([["https://cdn.mint.gg/owned-artifacts/e01d7a71c3c62bb2fc18bff17a46f7d195cec2bf17cc15c91a57b6727862d0e8",3018400],["https://cdn.mint.gg/owned-artifacts/584cb6641c03764816665f312b8bf6a8e22144516b288f4117114f41ba819d21",1897100],["https://cdn.mint.gg/owned-artifacts/b3a5af1167a9f937baa7533db878d59adbe4a75c758fd3e356e3c1876b6b623f",2395136],["https://cdn.mint.gg/owned-artifacts/179e06fe50bdb42dfbbe715e4f8ae96b20e8b07421889705255408a54cd909cb",1419932],["https://cdn.mint.gg/owned-artifacts/fc129765240dac79d676aa8f53701495afb96a9b43445e13d6106ea750c5ac78",1619692]].map(async ([url,size])=>{
  try {
   const r=await fetch(String(url),{signal:AbortSignal.timeout(30000)});const b=Buffer.from(await r.arrayBuffer());
   const part=await fetch(String(url),{headers:{Range:"bytes=0-11"},signal:AbortSignal.timeout(30000)});
   await part.body?.cancel();
   return {status:r.status,size:b.length===size,magic:b.subarray(0,4).toString(),digest:createHash("sha256").update(b).digest("hex")===String(url).split("/").at(-1),range:part.status===206};
  }catch(e){return {error:String(e)}}
 }));
 expect(results).toEqual(Array.from({length:5},()=>({status:200,size:true,magic:"glTF",digest:true,range:true})));
},45000);
