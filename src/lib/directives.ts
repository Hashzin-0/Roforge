import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {z} from "zod";

export const DIRECTIVE_LIMITS = {geral:4999,projeto:7999} as const;
export type DirectiveScope = keyof typeof DIRECTIVE_LIMITS;
export type DirectiveOrigin = "own"|"external"|"partner";
export type DirectiveItem = {
  slug:string;title:string;description:string;scope:DirectiveScope;origin:DirectiveOrigin;
  author:string;authorUrl?:string;sourceUrl:string;sourceLabel:string;
  license?:string;tags:string[];characters:number;downloadUrl:string;
};
export type DirectiveDetail = DirectiveItem & {content:string};
type DirectiveManifest = Omit<DirectiveItem,"characters"|"downloadUrl"> & {file:string};
const SOURCE="https://github.com/Hashzin-0/Roforge/blob/main/directives/";
const ENTRIES:readonly DirectiveManifest[]=[
  {slug:"operacao-geral",title:"Diretrizes gerais de operação",description:"Governança, execução contínua, segurança, arquitetura e validação para tarefas com IA.",scope:"geral",origin:"own",author:"Hashzin-0",authorUrl:"https://github.com/Hashzin-0",sourceUrl:SOURCE+"operacao-geral.md",sourceLabel:"Ver arquivo original",license:"MIT (repositório Roforge)",tags:["governança","IA","implementação"],file:"operacao-geral.md"},
  {slug:"desenvolvimento-pr",title:"Desenvolvimento via Pull Request",description:"Regras operacionais do Roforge para branches, GitHub Actions, revisão, Squash and Merge.",scope:"projeto",origin:"own",author:"Hashzin-0",authorUrl:"https://github.com/Hashzin-0",sourceUrl:SOURCE+"desenvolvimento-pr.md",sourceLabel:"Ver arquivo original",license:"MIT (repositório Roforge)",tags:["GitHub","PR","Roforge"],file:"desenvolvimento-pr.md"}
];
export const directiveFilterSchema=z.object({
  origin:z.enum(["own","external","partner"]).optional(),
  scope:z.enum(["geral","projeto"]).optional(),
  q:z.string().max(80).optional()
}).strict();
export type DirectiveFilter=z.infer<typeof directiveFilterSchema>;
export function countDirectiveCharacters(text:string){return Array.from(text).length;}
export function validateDirectiveText(scope:DirectiveScope,text:string){
  const characters=countDirectiveCharacters(text);
  if(characters>DIRECTIVE_LIMITS[scope])throw new Error("Diretriz excede o limite de "+DIRECTIVE_LIMITS[scope]+" caracteres.");
  return characters;
}
async function loadEntry(manifest:DirectiveManifest):Promise<DirectiveDetail>{
  const content=(await readFile(join(process.cwd(),"directives",manifest.file),"utf8")).replace(/\r\n/g,"\n").trimEnd();
  const characters=validateDirectiveText(manifest.scope,content);
  const {file:unused,...item}=manifest;
  void unused;
  return {...item,characters,downloadUrl:"/api/catalog/diretriz/"+manifest.slug+"/file",content};
}
export async function getDirectiveIndex():Promise<DirectiveItem[]>{
  const all=await Promise.all(ENTRIES.map(loadEntry));
  return all.map(({content:unused,...item})=>{void unused;return item;});
}
export async function getDirectiveBySlug(slug:string):Promise<DirectiveDetail|null>{
  const entry=ENTRIES.find(item=>item.slug===slug);
  return entry?loadEntry(entry):null;
}
export function filterDirectives(items:readonly DirectiveItem[],filter:DirectiveFilter){
  const q=filter.q?.trim().toLocaleLowerCase("pt-BR")??"";
  return items.filter(item=>(!filter.origin||item.origin===filter.origin)&&(!filter.scope||item.scope===filter.scope)&&(!q||[item.title,item.description,item.author,...item.tags].join(" ").toLocaleLowerCase("pt-BR").includes(q)));
}
