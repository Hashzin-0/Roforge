import {Socket} from "node:net";
import {auditCapability,type Audit,type Finding,type PackageFile} from "./converter";

export type AntivirusStatus="disabled"|"clean"|"infected"|"error";
export type AntivirusSummary={engine:"clamav";status:AntivirusStatus;scannedFiles:number;totalFiles:number;note:string};
export type EnhancedAudit=Audit&{antivirus:AntivirusSummary};
type ScanResult={status:"clean"|"infected"|"error";signature?:string};
const MAX_REPLY=1024;
function scanWithClamd(content:Buffer,timeLeftMs:number):Promise<ScanResult>{
 const host=process.env.ROFORGE_CLAMAV_HOST?.trim()??"";
 const port=Number(process.env.ROFORGE_CLAMAV_PORT??"3310");
 if(!host||!/^[a-zA-Z0-9][a-zA-Z0-9.-]{0,252}$/.test(host)||!Number.isInteger(port)||port<1||port>65535)return Promise.resolve({status:"error"});
 return new Promise(resolve=>{
  const socket=new Socket();let complete=false;let response="";
  const finish=(result:ScanResult)=>{if(complete)return;complete=true;socket.destroy();resolve(result);};
  socket.setTimeout(Math.max(250,Math.min(8000,timeLeftMs)));
  socket.once("timeout",()=>finish({status:"error"}));
  socket.once("error",()=>finish({status:"error"}));
  socket.once("close",()=>{if(!complete)finish({status:"error"});});
  socket.on("data",chunk=>{
   response+=chunk.toString("utf8");
   if(response.length>MAX_REPLY){finish({status:"error"});return;}
   const end=response.indexOf("\0");if(end<0)return;
   const reply=response.slice(0,end);
   if(/^stream: OK$/.test(reply))finish({status:"clean"});
   else if(/^stream: .{1,200} FOUND$/.test(reply))finish({status:"infected",signature:reply.slice(8,-6).replace(/[^a-zA-Z0-9_. -]/g,"").slice(0,100)});
   else finish({status:"error"});
  });
  socket.connect(port,host,()=>{
   const length=Buffer.alloc(4);length.writeUInt32BE(content.length);
   socket.write(Buffer.concat([Buffer.from("zINSTREAM\0"),length,content,Buffer.alloc(4)]));
  });
 });
}
function impactFor(code:string):string{
 if(/CREDENTIAL|SECRET|PRIVATE_KEY|EXFILTRATION|CONCEALED|SENSITIVE|PRIVILEGED/.test(code))return "Confidencialidade de dados, credenciais, identidade ou contexto do usuário.";
 if(/NETWORK|DNS|REMOTE|SSRF/.test(code))return "Saída de rede, integridade dos dados e acessos a serviços externos.";
 if(/BINARY|SIGNATURE|MALWARE|ANTIVIRUS|INCOMPLETE/.test(code))return "Integridade do pacote e confiança na cobertura da verificação.";
 return "Integridade de instruções, execução de código e permissões do agente.";
}
export async function auditCapabilityWithAntivirus(inputFiles:PackageFile[]):Promise<EnhancedAudit>{
 const base=auditCapability(inputFiles);
 const configured=Boolean(process.env.ROFORGE_CLAMAV_HOST?.trim());
 const antivirus:AntivirusSummary={engine:"clamav",status:configured?"clean":"disabled",scannedFiles:0,totalFiles:inputFiles.length,note:configured?"Verificação ClamAV requisitada.":"Antivírus não configurado: análise apenas estática; não há garantia de ausência de malware."};
 if(!configured)return {...base,findings:base.findings.map(f=>({...f,affects:impactFor(f.code),fixWhy:"A correção indicada busca impedir ou restringir o comportamento descrito e reduzir a superfície de ataque; reauditoria é obrigatória."})),antivirus};
 const findings:Finding[]=[...base.findings];
 const deadline=Date.now()+20000;
 for(const file of inputFiles){
  let data:Buffer;
  try{data=file.encoding==="base64"?Buffer.from(file.content,"base64"):Buffer.from(file.content,"utf8");}
  catch{antivirus.status="error";break;}
  if(Date.now()>=deadline){antivirus.status="error";break;}
  const result=await scanWithClamd(data,deadline-Date.now());
  if(result.status==="error"){antivirus.status="error";break;}
  antivirus.scannedFiles++;
  if(result.status==="infected"){
   antivirus.status="infected";
   findings.push({code:"MALWARE_DETECTED",severity:"critical",file:file.path,line:0,message:"ClamAV identificou uma assinatura de malware.",why:"Conteúdo reconhecido como potencialmente malicioso pelo motor de assinaturas.",fix:"Descarte o arquivo detectado; não execute nem reutilize seu conteúdo. Assinatura: "+(result.signature??"não divulgada")});
  }
 }
 if(antivirus.status==="error"){
  antivirus.note="Scanner configurado, mas a inspeção falhou ou não foi concluída. A análise é incompleta; nenhuma liberação é permitida.";
  findings.push({code:"ANTIVIRUS_INCOMPLETE",severity:"critical",file:"(package)",line:0,message:"O scanner antivírus não concluiu a análise.",why:"Falha de conexão, tempo esgotado ou resposta inválida impede validação dos arquivos.",fix:"Verifique clamd, banco de assinaturas, rede privada e limites de tamanho. Repita a auditoria."});
 }else if(antivirus.status==="infected")antivirus.note="Assinatura de ameaça detectada; pacote bloqueado.";
 else antivirus.note="ClamAV não encontrou assinaturas conhecidas. Isso não comprova ausência de malware, payloads desconhecidos ou prompt injection.";
 return {...base,status:findings.some(f=>f.severity==="critical"||f.code==="BINARY_NOT_SCANNED"||f.code==="FILE_SIGNATURE_MISMATCH")?"blocked":findings.length?"review-required":"no-static-indicators",findings:findings.map(f=>({ ...f,affects:impactFor(f.code),fixWhy:"A correção indicada busca impedir ou restringir o comportamento descrito e reduzir a superfície de ataque; reauditoria é obrigatória." })),antivirus};
}
