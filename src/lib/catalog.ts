import { cache } from "react";
import { lstat, readFile, readdir, stat } from "node:fs/promises";
import { basename, dirname, extname, join, relative, resolve, sep } from "node:path";
import {createZipArchive} from "./zip-archive";
import {loadSkillCuration,type CuratedSkillReference,type SkillShowcaseResult} from "./skill-curation";
type Manifest = { name:string; displayName:string; description?:string; entrypoint?:string; license?:string; tags?:string[]; upstream?:{author?:string;repository?:string;skill?:string;redistributionStatus?:string;referenceCommit?:string}; skills?:Array<{id:string;name:string;category:string;path:string}>; catalog?:{directSkills?:string[];adjacentSkills?:string[];agents?:string[]} };
export type CatalogKind = "skill"|"agent"|"mcp"|"api";
export type CatalogOrigin = "own"|"external"|"partner";
export type CatalogFile = {path:string;url?:string;size:number;downloadable:boolean};
export type CatalogInstallCommand = {label:string;command:string;environment:string;sourceUrl:string};
export type CatalogItem = {slug:string;title:string;description:string;category:string;author:string;authorUrl?:string;origin:CatalogOrigin;kind:CatalogKind;tags:string[];sourceUrl?:string;sourceLabel:string;downloadUrl?:string;packageUrl?:string;files?:CatalogFile[];references?:CuratedSkillReference[];showcaseResults?:SkillShowcaseResult[];installCommands?:CatalogInstallCommand[];note?:string;method?:"GET"|"POST"|"PATCH"|"DELETE";endpoint?:string;content?:string};
type CatalogRecord = CatalogItem & {contentPath?:string;packageRoot?:string;entrypointPath?:string};
const ROOT=process.cwd(), SKILLS_ROOT=join(ROOT,"skills");
const REPOSITORY="https://github.com/Hashzin-0/Roforge";
const OPEN_CLOUD_DOCS="https://create.roblox.com/docs/pt-br/cloud";
const RBXUI_INSTALL_SOURCE="https://github.com/MarkRuiz00/RbxUiStudio/blob/main/README.md#quick-start";
const LIHFOLK_INSTALL_SOURCE="https://github.com/lihfolk-cy/v2-vault/blob/43ba05dbad93e9ff4e4b06633d10260ca59f0602/README.md#install";
const RBXUI_INSTALL_COMMANDS:CatalogInstallCommand[]=[
 {label:"Instalar e iniciar o editor RbxUI Studio",environment:"Terminal · Node.js 20+",command:"git clone https://github.com/MarkRuiz00/RbxUiStudio.git\ncd RbxUiStudio/tool\nnpm install\nnpm start",sourceUrl:RBXUI_INSTALL_SOURCE},
 {label:"Instalar a Skill e registrar o MCP",environment:"Claude Code",command:"git clone https://github.com/MarkRuiz00/RbxUiStudio.git ~/.claude/skills/rbxui-studio\nclaude mcp add -s user rbxui -- node ~/.claude/skills/rbxui-studio/tool/studio/mcp.mjs",sourceUrl:RBXUI_INSTALL_SOURCE}
];
const LIHFOLK_INSTALL_COMMANDS:CatalogInstallCommand[]=[
 {label:"Instalar o plugin LihFolk",environment:"Claude Code · terminal de comandos do Claude",command:"/plugin marketplace add lihfolk-cy/v2-vault\n/plugin install lihfolk@lihfolk",sourceUrl:LIHFOLK_INSTALL_SOURCE}
];
async function readJson<T>(path:string):Promise<T>{return JSON.parse(await readFile(path,"utf8")) as T;}
function summaryFromMarkdown(markdown:string,fallback:string):string{
 const body=markdown.replace(/^---\r?\n[\s\S]*?\r?\n---\s*/,"");
 for(const raw of body.split(/\r?\n/)){const line=raw.trim();if(!line||line.startsWith("#")||line.startsWith(String.fromCharCode(96).repeat(3))||line.startsWith("|")||/^[-*>]/.test(line))continue;
 const clean=line.replace(/\[([^\]]+)\]\([^)]+\)/g,"$1").replace(/[*_]/g,"").split(String.fromCharCode(96)).join("").replace(/\s+/g," ").trim();
 if(clean.length>=35)return clean.length>220?clean.slice(0,217)+"...":clean;}
 return fallback;
}
const apiEntries:CatalogItem[]=[
 {slug:"directives-list",title:"Listar diretrizes",description:"Consulta metadados de diretrizes com filtros de origem, tipo e texto, incluindo autor e fonte.",category:"Diretrizes",author:"Roforge",origin:"own",kind:"api",tags:["diretrizes","governança","catálogo"],method:"GET",endpoint:"/api/v1/directives",sourceUrl:"https://github.com/Hashzin-0/Roforge/blob/main/docs/openapi.yaml",sourceLabel:"Ver contrato OpenAPI",content:"## Contrato\n\n**Método:** GET\n\n**Rota:** /api/v1/directives\n\nFiltros opcionais: origin (own, external, partner), scope (geral, projeto) e q (até 80 caracteres). Exige Bearer API key. Resposta: data[] com autoria, perfil, licença, fonte, download, tipo, origem e contagem de caracteres; meta.count."},
 {slug:"directive-detail",title:"Consultar diretriz",description:"Retorna conteúdo completo de uma diretriz versionada, com autoria, proveniência e contagem de caracteres.",category:"Diretrizes",author:"Roforge",origin:"own",kind:"api",tags:["diretrizes","texto","catálogo"],method:"GET",endpoint:"/api/v1/directives/{slug}",sourceUrl:"https://github.com/Hashzin-0/Roforge/blob/main/docs/openapi.yaml",sourceLabel:"Ver contrato OpenAPI",content:"## Contrato\n\n**Método:** GET\n\n**Rota:** /api/v1/directives/{slug}\n\nExige Bearer API key. Retorna data com todos os metadados da diretriz e o texto completo. Erros: 400 slug inválido; 401 chave inválida; 404 não encontrada; 429 limite de uso."},
 {slug:"components-list",title:"Listar componentes",description:"Retorna o subconjunto curado de classes Roblox disponíveis no registry, com filtros opcionais por categoria e busca textual.",category:"Registry Roblox",author:"Roforge",origin:"own",kind:"api",tags:["components","registry","roblox"],method:"GET",endpoint:"/api/v1/components",sourceUrl:"https://github.com/Hashzin-0/Roforge/blob/main/docs/openapi.yaml",sourceLabel:"Ver contrato OpenAPI",content:"## Contrato\n\n**Método:** GET\n\n**Rota:** /api/v1/components\n\nQuery params: q para busca por classe/descrição e category para filtrar categoria.\n\nA resposta contém data e meta, incluindo contagem e status do catálogo. O registry atual é um subconjunto inicial curado, não uma lista completa de todas as classes do Roblox."},
 {slug:"component-detail",title:"Consultar componente",description:"Consulta os metadados de uma classe Roblox específica no registry.",category:"Registry Roblox",author:"Roforge",origin:"own",kind:"api",tags:["components","registry","roblox"],method:"GET",endpoint:"/api/v1/components/{className}",sourceUrl:"https://github.com/Hashzin-0/Roforge/blob/main/docs/openapi.yaml",sourceLabel:"Ver contrato OpenAPI",content:"## Contrato\n\n**Método:** GET\n\n**Rota:** /api/v1/components/{className}\n\nO parâmetro className identifica a classe. Retorna os metadados encontrados ou 404 quando a classe não existe no subconjunto atual do registry."},
 {slug:"ui-validate",title:"Validar documento UI",description:"Valida a estrutura de um documento UI schema 1.0 e os tipos de valores Roblox aceitos pelo schema.",category:"Documentos UI",author:"Roforge",origin:"own",kind:"api",tags:["validation","zod","ui-document"],method:"POST",endpoint:"/api/v1/ui/validate",sourceUrl:"https://github.com/Hashzin-0/Roforge/blob/main/docs/openapi.yaml",sourceLabel:"Ver contrato OpenAPI",content:"## Contrato\n\n**Método:** POST\n\n**Rota:** /api/v1/ui/validate\n\nBody: documento no formato UiDocument (schema 1.0).\n\nRetorna valid true e o documento validado, ou 400 com erros estruturados por caminho. A rota possui limitação básica de requisições em memória."},
 {slug:"ui-export-luau",title:"Exportar UI para Luau",description:"Valida um documento UI e o converte para código Luau exportável.",category:"Exportação",author:"Roforge",origin:"own",kind:"api",tags:["luau","export","ui-document"],method:"POST",endpoint:"/api/v1/ui/export/luau",sourceUrl:"https://github.com/Hashzin-0/Roforge/blob/main/docs/openapi.yaml",sourceLabel:"Ver contrato OpenAPI",content:"## Contrato\n\n**Método:** POST\n\n**Rota:** /api/v1/ui/export/luau\n\nBody: documento no formato UiDocument (schema 1.0).\n\nRetorna código Luau como text/plain para download. Documentos inválidos retornam 400 com detalhes de validação."},
 {slug:"roblox-open-cloud",title:"Roblox Open Cloud",description:"APIs REST oficiais para automatizar recursos Roblox, incluindo experiências, servidores, Data Stores, Memory Stores, usuários, inventário e publicação de assets.",category:"Plataforma Roblox",author:"Roblox",origin:"external",kind:"api",tags:["roblox","open-cloud","rest","oauth","api-key"],sourceUrl:OPEN_CLOUD_DOCS,sourceLabel:"Documentação oficial",note:"Referência externa catalogada. Não significa que o Roforge já esteja autenticado ou integrado a esses endpoints.",content:"## Visão geral\n\nO Roblox Open Cloud expõe APIs REST para automação de recursos da plataforma. A documentação oficial organiza os endpoints por recurso e domínio.\n\n## Autenticação\n\nA documentação recomenda usar API Keys ou OAuth 2.0 sempre que disponíveis. Credenciais devem permanecer no servidor e receber apenas os escopos necessários.\n\n## Situação no Roforge\n\nEsta entrada é uma referência externa. Nenhuma integração Open Cloud está declarada como implementada neste projeto."}
];
async function loadCatalogRecords():Promise<CatalogRecord[]>{
 const records:CatalogRecord[]=[];
 const directories=await readdir(SKILLS_ROOT,{withFileTypes:true});
 for(const directory of directories){if(!directory.isDirectory()||directory.name==="external")continue;try{
  const root=join(SKILLS_ROOT,directory.name),manifest=await readJson<Manifest>(join(root,"manifest.json")),contentPath=join(root,manifest.entrypoint??"SKILL.md");
  let markdown="";try{markdown=await readFile(contentPath,"utf8");}catch{}
  records.push({slug:manifest.name,title:manifest.displayName,description:manifest.description||summaryFromMarkdown(markdown,"Skill especializada para desenvolvimento Roblox."),category:"Desenvolvimento Roblox",author:"Roforge",authorUrl:"https://github.com/Hashzin-0",origin:"own",kind:"skill",tags:manifest.tags??["roblox"],sourceUrl:REPOSITORY+"/tree/main/skills/"+directory.name,sourceLabel:"Ver pacote da Skill",packageUrl:REPOSITORY+"/tree/main/skills/"+directory.name,note:manifest.license?"Licença declarada: "+manifest.license:undefined,contentPath,packageRoot:root,entrypointPath:manifest.entrypoint??"SKILL.md"});
 }catch{/* Diretórios sem manifesto não entram no catálogo. */}}
 const luksRoot=join(SKILLS_ROOT,"external","luks"),luks=await readJson<Manifest>(join(luksRoot,"manifest.json"));
 for(const skill of luks.skills??[]){const contentPath=join(ROOT,skill.path);let markdown="";try{markdown=await readFile(contentPath,"utf8");}catch{}
  records.push({slug:skill.id,title:skill.name,description:summaryFromMarkdown(markdown,"Skill da coleção de Luks."),category:skill.category,author:luks.upstream?.author??"Luks",authorUrl:"https://discord.com/users/1554985376731500676",origin:"partner",kind:"skill",tags:["roblox",skill.category,"luks"],sourceUrl:REPOSITORY+"/blob/main/"+skill.path,sourceLabel:"Abrir Skill no Roforge",packageUrl:REPOSITORY+"/tree/main/"+skill.path.slice(0,skill.path.lastIndexOf("/")),note:luks.upstream?.redistributionStatus,contentPath,packageRoot:dirname(contentPath),entrypointPath:basename(contentPath)});}
 const rbxRoot=join(SKILLS_ROOT,"external","rbxui-studio"),rbx=await readJson<Manifest>(join(rbxRoot,"manifest.json"));
 records.push({slug:"rbxui-studio",title:"RbxUiStudio",description:rbx.description??"Skill externa de design de UI Roblox.",category:"Roblox UI & UX",author:rbx.upstream?.author??"MarkRuiz00",authorUrl:"https://github.com/MarkRuiz00",origin:"external",kind:"skill",tags:rbx.tags??["roblox","ui"],sourceUrl:rbx.upstream?.skill,sourceLabel:"Skill original no GitHub",downloadUrl:"https://raw.githubusercontent.com/MarkRuiz00/RbxUiStudio/main/SKILL.md",packageUrl:rbx.upstream?.repository,note:"Referência externa. A licença MIT do repositório foi conferida; assets de terceiros mantêm seus próprios termos.",installCommands:RBXUI_INSTALL_COMMANDS,contentPath:join(rbxRoot,"README.md")});
 const lihRoot=join(SKILLS_ROOT,"external","lihfolk-v2"),lih=await readJson<Manifest>(join(lihRoot,"manifest.json")),up=lih.upstream,commit=up?.referenceCommit??"main",base=(up?.repository??"https://github.com/lihfolk-cy/v2-vault").replace(/\/$/,"");
 const descriptions:Record<string,string>={"lihfolk-ui":"Design system de menus cartoon/simulator, componentes, temas, HUD, botões e padrões de interação.","lihfolk-figma":"Pipeline Figma para Roblox ScreenGui, frames, variáveis, mapeamento de propriedades e conversão de JSON.","roblox-ui-builder":"Construção e revisão de HUDs e menus responsivos, safe areas, layout, input, motion e acessibilidade.","quality-score":"Rubricas e avaliação de qualidade, incluindo rubrica e receita específicas para UI.","lihfolk-systems":"Inventário, loja, ovos, quests e recompensas; foco primário em lógica de jogo e serviços.","lihfolk-lookup":"Agente de consulta ao vault para localizar fatos, limites e armadilhas de desenvolvimento Roblox.","council-chair":"Agente que consolida avaliações independentes, evidências, divergências e veredito.","council-member":"Agente revisor independente que avalia uma dimensão com lente e rubrica atribuídas."};
 const rawBase=base.replace(/^https:\/\/github\.com\//,"https://raw.githubusercontent.com/");
 for(const id of [...(lih.catalog?.directSkills??[]),...(lih.catalog?.adjacentSkills??[])])records.push({slug:id,title:id,description:descriptions[id]??"Skill externa relacionada ao desenvolvimento Roblox.",category:"Roblox UI & UX",author:up?.author??"LihFolk",authorUrl:"https://github.com/lihfolk-cy",origin:"external",kind:"skill",tags:["roblox","ui","ux","lihfolk"],sourceUrl:base+"/blob/"+commit+"/skills/"+id+"/SKILL.md",sourceLabel:"Abrir Skill original",downloadUrl:rawBase+"/"+commit+"/skills/"+id+"/SKILL.md",packageUrl:base+"/tree/"+commit+"/skills/"+id,installCommands:LIHFOLK_INSTALL_COMMANDS,note:up?.redistributionStatus});
 for(const id of lih.catalog?.agents??[])records.push({slug:id,title:id,description:descriptions[id]??"Agente externo de apoio ao desenvolvimento Roblox.",category:"Agentes de desenvolvimento",author:up?.author??"LihFolk",authorUrl:"https://github.com/lihfolk-cy",origin:"external",kind:"agent",tags:["roblox","agent","lihfolk"],sourceUrl:base+"/blob/"+commit+"/agents/"+id+".md",sourceLabel:"Abrir agente original",downloadUrl:rawBase+"/"+commit+"/agents/"+id+".md",packageUrl:base+"/tree/"+commit+"/agents",installCommands:LIHFOLK_INSTALL_COMMANDS,note:up?.redistributionStatus});
 records.push(...apiEntries);
 const unique=new Set<string>();for(const item of records){const key=item.kind+":"+item.slug;if(unique.has(key))throw new Error("Entrada duplicada no catálogo: "+key);unique.add(key);}
 return records.sort((a,b)=>a.title.localeCompare(b.title,"pt-BR"));
}
const getCatalogRecords=cache(loadCatalogRecords);
const DOWNLOADABLE_EXTENSIONS=new Set([".md",".mdx",".txt",".json",".mjs",".js",".ts",".tsx",".yaml",".yml",".toml",".lua",".sh"]);
async function collectPackageFiles(root:string,slug:string,current=root):Promise<CatalogFile[]>{
 const entries=await readdir(current,{withFileTypes:true});const files:CatalogFile[]=[];
 for(const entry of entries.sort((a,b)=>Number(b.isDirectory())-Number(a.isDirectory())||a.name.localeCompare(b.name,"pt-BR"))){
  if(entry.name.startsWith(".")||entry.name==="node_modules")continue;
  const absolute=join(current,entry.name);
  if(entry.isDirectory()){files.push(...await collectPackageFiles(root,slug,absolute));continue;}
  if(!entry.isFile())continue;
  const path=relative(root,absolute).split(sep).join("/"),extension=extname(entry.name).toLowerCase(),downloadable=DOWNLOADABLE_EXTENSIONS.has(extension),{size}=await stat(absolute);
  files.push({path,size,downloadable,url:downloadable?"/api/catalog/skill/"+encodeURIComponent(slug)+"/file?path="+encodeURIComponent(path):undefined});
 }
 return files;
}
export async function getCatalogIndex(kind?:CatalogKind):Promise<CatalogItem[]>{
 const records=await getCatalogRecords();
 return records.filter(item=>!kind||item.kind===kind).map(record=>{const item={...record};delete item.contentPath;delete item.packageRoot;delete item.entrypointPath;return item;});
}
export async function getCatalogEntry(kind:CatalogKind,slug:string):Promise<CatalogItem|null>{
 const record=(await getCatalogRecords()).find(item=>item.kind===kind&&item.slug===slug);if(!record)return null;
 const {contentPath,packageRoot,entrypointPath,...item}=record;
 const files=packageRoot?await collectPackageFiles(packageRoot,slug):undefined;
 const curated=kind==="skill"&&item.origin==="own"&&packageRoot?await loadSkillCuration(slug,packageRoot):undefined;
 const downloadUrl=item.downloadUrl??(packageRoot&&entrypointPath?"/api/catalog/skill/"+encodeURIComponent(slug)+"/file?path="+encodeURIComponent(entrypointPath):undefined);
 if(!contentPath)return {...item,files,downloadUrl,...curated};
 try{return {...item,files,downloadUrl,...curated,content:await readFile(contentPath,"utf8")};}catch{return {...item,files,downloadUrl,...curated};}
}
export async function getCatalogFile(kind:CatalogKind,slug:string,path:string):Promise<{content:string;fileName:string}|null>{
 const record=(await getCatalogRecords()).find(item=>item.kind===kind&&item.slug===slug);
 if(!record?.packageRoot||!path||path.includes("\\")||path.startsWith("/")||path.split("/").some(part=>!part||part==="."||part===".."))return null;
 const absolute=resolve(record.packageRoot,path),relativePath=relative(record.packageRoot,absolute);
 if(!relativePath||relativePath===".."||relativePath.startsWith(".."+sep))return null;
 if(!DOWNLOADABLE_EXTENSIONS.has(extname(absolute).toLowerCase()))return null;
 try{const info=await lstat(absolute);if(!info.isFile()||info.isSymbolicLink()||info.size>2_000_000)return null;return {content:await readFile(absolute,"utf8"),fileName:basename(absolute)};}catch{return null;}
}

export async function getCatalogArchive(kind:"skill"|"agent",slug:string):Promise<Buffer|null>{
 const record=(await getCatalogRecords()).find(item=>item.kind===kind&&item.slug===slug);
 if(!record?.packageRoot)return null;
 const files=await collectPackageFiles(record.packageRoot,slug);
 if(files.length<=1)return null;
 if(files.length>250)throw new Error("Quantidade de arquivos excede o limite do pacote.");
 const entries:{path:string;content:Buffer}[]=[];let totalBytes=0;
 for(const file of files){
  const absolute=resolve(record.packageRoot,file.path),relativePath=relative(record.packageRoot,absolute);
  if(!relativePath||relativePath===".."||relativePath.startsWith(".."+sep))return null;
  const info=await lstat(absolute);
  if(!info.isFile()||info.isSymbolicLink())return null;
  totalBytes+=info.size;
  if(info.size>5_000_000||totalBytes>20_000_000)throw new Error("Pacote excede o limite de tamanho.");
  entries.push({path:slug+"/"+file.path,content:await readFile(absolute)});
 }
 return createZipArchive(entries);
}
