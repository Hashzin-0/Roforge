import {Sandbox} from "@vercel/sandbox";
import type {PackageFile} from "./converter";

export type SandboxScan={status:"clean"|"infected"|"unavailable"|"error";detectedFiles:number[];reason?:"capacity"|"not-configured"|"scanner-error"};
let activeScans=0;
const MAX_ACTIVE_SCANS=2;
const PREFIX="/vercel/sandbox/quarantine";
function detectedIndices(output:string,count:number){
 const result=new Set<number>();
 for(const match of output.matchAll(/\/quarantine\/([0-9]{3})(?:\b|:|$)/g)){
  const index=Number(match[1]);
  if(index>=0&&index<count)result.add(index);
 }
 return [...result];
}
/** Only vetted scanner commands run, in an ephemeral microVM with no outbound network. */
export async function scanInSandbox(files:PackageFile[]):Promise<SandboxScan>{
 const snapshotId=process.env.ROFORGE_SANDBOX_SNAPSHOT_ID?.trim();
 if(!snapshotId)return {status:"unavailable",detectedFiles:[],reason:"not-configured"};
 if(activeScans>=MAX_ACTIVE_SCANS)return {status:"unavailable",detectedFiles:[],reason:"capacity"};
 activeScans++;
 let sandbox:Sandbox|undefined;
 try{
  sandbox=await Sandbox.create({source:{type:"snapshot",snapshotId},networkPolicy:"deny-all",persistent:false,timeout:60_000});
  const dir=await sandbox.runCommand({cmd:"mkdir",args:["-p",PREFIX]});
  if(dir.exitCode!==0)return {status:"error",detectedFiles:[],reason:"scanner-error"};
  await sandbox.writeFiles(files.map((file,index)=>({
   path:PREFIX+"/"+String(index).padStart(3,"0"),
   content:Buffer.from(file.content,file.encoding==="base64"?"base64":"utf8")
  })));
  const clam=await sandbox.runCommand({cmd:"clamscan",args:[
   "--recursive","--no-summary","--infected","--max-filesize=2M",
   "--max-scansize=8M","--max-recursion=4","--max-files=200","--alert-exceeds-max=yes",PREFIX
  ]});
  if(clam.exitCode!==0&&clam.exitCode!==1)return {status:"error",detectedFiles:[],reason:"scanner-error"};
  const clamOutput=(await clam.stdout()).slice(0,16_384);
  const yara=await sandbox.runCommand({cmd:"yara",args:["-r","/opt/roforge/rules.yar",PREFIX]});
  if(yara.exitCode!==0)return {status:"error",detectedFiles:[],reason:"scanner-error"};
  const yaraOutput=(await yara.stdout()).slice(0,16_384);
  const found=[...new Set([...detectedIndices(clamOutput,files.length),...detectedIndices(yaraOutput,files.length)])];
  if(clam.exitCode===1||yaraOutput.trim()){
   return {status:"infected",detectedFiles:found.length?found:files.map((_,i)=>i)};
  }
  return {status:"clean",detectedFiles:[]};
 }catch{
  return {status:"error",detectedFiles:[],reason:"scanner-error"};
 }finally{
  if(sandbox){try{await sandbox.stop();}catch{/* The sandbox TTL still applies. */}}
  activeScans--;
 }
}
