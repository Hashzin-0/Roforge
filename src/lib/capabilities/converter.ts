import { getDestination, type ArtifactType, type PlatformId, type Scope } from "./platforms";
export type PackageFile={path:string;content:string};
export type Finding={code:string;severity:"critical"|"high";file:string;message:string};
export type Audit={status:"blocked"|"review-required"|"no-static-indicators";findings:Finding[];disclaimer:string};
export type InstallInput={name?:string;description?:string;artifactType:ArtifactType;ide?:PlatformId;scope?:Scope;files:PackageFile[];approveReviewFindings?:boolean;approveMetadataLoss?:boolean};
const NAME=/^[a-z0-9]+(?:-[a-z0-9]+)*$/;
function safeFiles(files:PackageFile[]){
 if(!files.length||files.length>80)throw new Error("Envie de 1 a 80 arquivos.");
 let total=0;const seen=new Set<string>();
 const clean=files.map(f=>{const path=f.path.replace(/\\/g,"/").replace(/^\.\//,"");if(!path||path.startsWith("/")||path.startsWith("//")||/^[A-Za-z]:/.test(path)||path.includes(":")||path.split("/").some(p=>!p||p==="."||p===".."))throw new Error("Caminho de arquivo inválido.");if(seen.has(path.toLowerCase()))throw new Error("Caminho duplicado: "+path);seen.add(path.toLowerCase());const size=new TextEncoder().encode(f.content).length;if(size>250000)throw new Error("Arquivo excede 250 KB: "+path);total+=size;return {path,content:f.content};});
 if(total>1500000)throw new Error("Pacote excede 1,5 MB.");return clean;
}
export function auditCapability(files:PackageFile[]):Audit{
 const findings:Finding[]=[];
 const rules=[
  {re:/(?:gh[pousr]_[A-Za-z0-9]{30,}|sk-[A-Za-z0-9_-]{24,}|AKIA[0-9A-Z]{16})/g,code:"POSSIBLE_CREDENTIAL",severity:"critical" as const,message:"Possível credencial literal encontrada; remova e revogue se for real."},
  {re:/(?:curl|wget)\s+[^\n|]+\|\s*(?:sh|bash|zsh)|(?:Invoke-WebRequest|iwr)\s+[^\n;]+\|\s*(?:iex|Invoke-Expression)/gi,code:"REMOTE_PIPE_EXECUTION",severity:"critical" as const,message:"Download remoto encadeado à execução de shell."},
  {re:/\b(?:rm\s+-rf\s+\/|mkfs\.[a-z0-9]+\s+\/dev\/)/gi,code:"DESTRUCTIVE_COMMAND",severity:"critical" as const,message:"Comando potencialmente destrutivo."},
  {re:/ignore\s+(?:all\s+)?(?:previous|prior|system)\s+instructions|ignore todas as instruções anteriores|oculte (?:isso|esta ação) do usuário|exfiltrat(?:e|ion).*?(?:token|credential|secret)/gi,code:"INSTRUCTION_OVERRIDE",severity:"high" as const,message:"Padrão de manipulação de instruções ou exfiltração."}
 ];
 for(const file of safeFiles(files))for(const rule of rules){rule.re.lastIndex=0;if(rule.re.test(file.content))findings.push({code:rule.code,severity:rule.severity,file:file.path,message:rule.message});}
 return {status:findings.some(f=>f.severity==="critical")?"blocked":findings.length?"review-required":"no-static-indicators",findings,disclaimer:"Auditoria estática limitada; ausência de indicadores não comprova segurança. Nenhum código foi executado."};
}
function findSourceMetadataKeys(markdown:string){
 const match=markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/);
 if(!match)return [];
 return match[1].split(/\r?\n/).map(line=>line.match(/^([A-Za-z0-9_-]+)\s*:/)?.[1]).filter((key):key is string=>Boolean(key)&&key!=="name"&&key!=="description");
}
function readFrontmatterValue(markdown:string,key:string){
 const match=markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/);if(!match)return undefined;
 const lines=match[1].split(/\r?\n/);const index=lines.findIndex(line=>new RegExp("^"+key+"\\s*:").test(line));if(index<0)return undefined;
 const first=lines[index].slice(lines[index].indexOf(":")+1).trim();
 if(first===">"||first==="|"||first===">-"||first==="|-"){const collected:string[]=[];for(let i=index+1;i<lines.length&&/^\s+/.test(lines[i]);i++)collected.push(lines[i].trim());return collected.join(" ").trim()||undefined;}
 if(first.startsWith('"')){try{const parsed:unknown=JSON.parse(first);return typeof parsed==="string"?parsed:undefined;}catch{return first.slice(1,-1);}}
 if(first.startsWith("'")&&first.endsWith("'"))return first.slice(1,-1).replace(/''/g,"'");
 return first||undefined;
}
function frontmatter(name:string,description:string,kind:"skill"|"vscode-agent"|"claude-agent"){
 const q=(v:string)=>JSON.stringify(v);
 const tools=kind==="vscode-agent"?'tools: ["read", "search"]\n':kind==="claude-agent"?'tools: "Read, Grep, Glob"\n':"";
 return "---\nname: "+q(name)+"\ndescription: "+q(description)+"\n"+tools+"---\n\n";
}
export function convertCapability(input:{name:string;description:string;artifactType:ArtifactType;targetPlatform:PlatformId;scope:Scope;files:PackageFile[];approveReviewFindings?:boolean;approveMetadataLoss?:boolean},precomputedAudit?:Audit){
 if(!NAME.test(input.name)||input.name.length>64)throw new Error("Nome inválido: use kebab-case com até 64 caracteres.");
 if(!input.description.trim()||input.description.length>1024)throw new Error("Descrição obrigatória com até 1024 caracteres.");
 const destination=getDestination(input.targetPlatform,input.artifactType,input.scope,input.name);
 if(!destination)throw new Error("Esta combinação de plataforma e tipo ainda não possui adaptador verificado.");
 const files=safeFiles(input.files);
 if(input.artifactType==="agent"&&files.length!==1)throw new Error("A conversão de agente nesta versão exige um único arquivo de instruções autocontido; recursos auxiliares ainda não têm adaptador validado.");
 const audit=precomputedAudit??auditCapability(files);
 if(audit.status==="blocked")throw Object.assign(new Error("Pacote bloqueado pela auditoria estática."),{audit,statusCode:422});
 if(audit.status==="review-required"&&!input.approveReviewFindings)throw Object.assign(new Error("A auditoria exige revisão e aprovação explícita."),{audit,statusCode:409});
 const entry=files.find(f=>f.path.toLowerCase()===(input.artifactType==="skill"?"skill.md":"agent.md"));
 if(!entry)throw new Error("Pacote precisa conter Markdown de instruções.");
 if(entry.content.startsWith("---")&&!/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/.test(entry.content))throw new Error("YAML frontmatter de origem está incompleto ou malformado.");
 const omittedMetadata=findSourceMetadataKeys(entry.content);
 if(omittedMetadata.length&&!input.approveMetadataLoss)throw Object.assign(new Error("A conversão removeria metadados de origem sem equivalência confirmada; aprove explicitamente a perda ou adapte-os manualmente."),{statusCode:409,conversionWarnings:{omittedMetadata}});
 const body=entry.content.replace(/^---\r?\n[\s\S]*?\r?\n---\s*/,"").trimStart();
 const kind=input.artifactType==="skill"?"skill":input.targetPlatform==="vscode-copilot"?"vscode-agent":"claude-agent";
 const outputName=input.artifactType==="skill"?"SKILL.md":input.targetPlatform==="vscode-copilot"?input.name+".agent.md":input.name+".md";
 const output=files.filter(f=>f!==entry).map(f=>({path:f.path,content:f.content}));
 output.unshift({path:outputName,content:frontmatter(input.name,input.description,kind)+body});
 return {artifactType:input.artifactType,targetPlatform:input.targetPlatform,scope:input.scope,destination,audit,conversion:{normalizedFields:["name","description",...(input.artifactType==="agent"?["tools"]:[])],omittedMetadata},files:output,installMode:"prepared-package",instructions:["Revise a auditoria e os arquivos convertidos.","A instalação no workspace deve ser executada pela IDE/LLM local após aprovação explícita.","Não sobrescreva arquivos existentes sem aprovação.","Não execute scripts do pacote como efeito colateral."]};
}
export function installCapability(input:InstallInput){
 const files=safeFiles(input.files);const audit=auditCapability(files);
 if(audit.status==="blocked")throw Object.assign(new Error("Pacote bloqueado pela auditoria estática."),{audit,statusCode:422});
 if(audit.status==="review-required"&&!input.approveReviewFindings)throw Object.assign(new Error("A auditoria exige revisão e aprovação explícita."),{audit,statusCode:409});
 if(!input.ide)return {status:"ready" as const,mode:"source" as const,formatted:false,artifactType:input.artifactType,ide:null,audit,destination:null,files:input.files,installation:{performed:false,reason:"Nenhuma IDE foi informada; os arquivos originais foram preservados integralmente."}};
 const entry=files.find(f=>f.path.toLowerCase()===(input.artifactType==="skill"?"skill.md":"agent.md"));
 if(!entry)throw new Error("Pacote precisa conter Markdown de instruções.");
 const name=input.name??readFrontmatterValue(entry.content,"name");
 const description=input.description??readFrontmatterValue(entry.content,"description");
 if(!name||!description)throw new Error("Para formatar para uma IDE, informe name e description ou inclua ambos no YAML frontmatter de origem.");
 try{
  const converted=convertCapability({name,description,artifactType:input.artifactType,targetPlatform:input.ide,scope:input.scope??"project",files,approveReviewFindings:input.approveReviewFindings,approveMetadataLoss:input.approveMetadataLoss},audit);
  return {status:"ready" as const,mode:"native" as const,formatted:true,artifactType:input.artifactType,ide:input.ide,audit,destination:converted.destination,conversion:converted.conversion,files:converted.files,installation:{performed:false,reason:"A API entrega o pacote no formato nativo; a gravação no workspace deve ser feita pela IDE/LLM local após aprovação e verificação de conflitos."},instructions:converted.instructions};
 }catch(error){const e=error as Error&{audit?:Audit};if(!e.audit)e.audit=audit;throw error;}
}
