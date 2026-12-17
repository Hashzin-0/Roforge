import {it,expect} from "vitest";
it("checks public model source availability",async()=>{
 const results=await Promise.all(["https://cdn.mint.gg/owned-artifacts/e01d7a71c3c62bb2fc18bff17a46f7d195cec2bf17cc15c91a57b6727862d0e8","https://cdn.mint.gg/owned-artifacts/584cb6641c03764816665f312b8bf6a8e22144516b288f4117114f41ba819d21","https://cdn.mint.gg/owned-artifacts/b3a5af1167a9f937baa7533db878d59adbe4a75c758fd3e356e3c1876b6b623f","https://cdn.mint.gg/owned-artifacts/179e06fe50bdb42dfbbe715e4f8ae96b20e8b07421889705255408a54cd909cb","https://cdn.mint.gg/owned-artifacts/fc129765240dac79d676aa8f53701495afb96a9b43445e13d6106ea750c5ac78"].map(async url=>{
  try {const r=await fetch(url,{headers:{Range:"bytes=0-11"},signal:AbortSignal.timeout(20000)});
   const reader=r.body?.getReader();const part=await reader?.read();await reader?.cancel();
   return {status:r.status,magic:Buffer.from(part?.value??[]).subarray(0,4).toString()};
  }catch(e){return {error:String(e)};}
 }));
 console.log("SOURCE_PROBE",JSON.stringify(results));
 expect(results.every(x=>x.magic==="glTF")).toBe(true);
},30000);
