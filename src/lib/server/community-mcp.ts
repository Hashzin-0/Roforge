import {NextRequest} from "next/server";
import {handleCommunity} from "@/lib/server/community-api";
type Obj=Record<string,unknown>;
type ResponseText={content:Array<{type:"text";text:string}>;isError?:boolean};
const id={type:"string",format:"uuid"} as const;
const text={type:"string"} as const;
const basic={type:"object",properties:{},additionalProperties:true} as const;
const defs=[
 ["community_upload","Enviar Skill/Agent/MCP/asset com arquivos; audita automaticamente antes de publicar.",{namespace:text,kind:text,slug:text,title:text,description:text,files:{type:"array",items:basic}}],
 ["community_list","Listar submissões públicas e filtros.",{namespace:text,sort:text,q:text,limit:{type:"integer"}}],
 ["community_status","Consultar submissão e status (privado somente do autor).",{namespace:text,id}],
 ["community_audit","Consultar relatório completo da auditoria da submissão própria.",{namespace:text,id}],
 ["community_update","Atualizar metadados da publicação própria, preservando arquivos e auditoria.",{namespace:text,id,changes:basic}],
 ["community_delete","Remover contribuição própria.",{namespace:text,id}],
 ["community_star","Adicionar ou remover estrela de uma publicação.",{namespace:text,submission_id:id,active:{type:"boolean"}}],
 ["community_hype","Adicionar ou remover Hype para ranking Top.",{namespace:text,submission_id:id,active:{type:"boolean"}}],
 ["community_comment","Criar comentário na publicação.",{namespace:text,submission_id:id,body:text}],
 ["community_comments","Listar comentários.",{namespace:text,id}],
 ["community_review","Enviar avaliação com evidência de uso e de resultado, imagens/vídeos Base64; exige antivírus ativo.",{namespace:text,submission_id:id,rating:text,task_description:text,commentary:text,before:basic,after:basic}],
 ["community_reviews","Listar avaliações verificadas.",{namespace:text,id}],
 ["community_evidence","Obter URL temporária de evidência verificada.",{namespace:text,id,stage:text}],
 ["community_rankings","Consultar classificação Top baseada em Hypes.",{namespace:text,limit:{type:"integer"}}],
 ["community_profile","Consultar perfil público e trabalhos do autor.",{username:text}],
 ["community_profile_update","Editar perfil próprio autenticado.",{changes:basic}],
 ["community_report","Denunciar contribuição.",{namespace:text,submission_id:id,reason:text}],
 ["community_moderate","Moderação institucional, requer permissão administrativa.",{namespace:text,entity:text,id,decision:text,roforge_verified:{type:"boolean"}}]
] as const;
export const COMMUNITY_WRITE_TOOLS=[
 "community_upload","community_update","community_delete","community_star","community_hype","community_comment",
 "community_review","community_profile_update","community_report","community_moderate"
] as const;
export const COMMUNITY_TOOL_NAMES=defs.map(d=>d[0]);
const optional=new Set(["namespace","sort","q","limit","active","roforge_verified"]);
export const communityToolDefinitions=defs.map(([name,description,props])=>({
 name,description,
 inputSchema:{type:"object",properties:props,required:Object.keys(props).filter(key=>!optional.has(key)),additionalProperties:true}
}));
const isObj=(value:unknown):value is Obj=>typeof value==="object"&&value!==null&&!Array.isArray(value);
function output(data:unknown,error=false):ResponseText {
 const string=JSON.stringify(data);
 return {content:[{type:"text",text:string.length>700000?JSON.stringify({error:"RESULT_TOO_LARGE"}):string}],...(error||string.length>700000?{isError:true}:{})};
}
export async function callCommunityTool(request:NextRequest,name:string,args:unknown):Promise<ResponseText>{
 if(!isObj(args))return output({error:"INVALID_INPUT"},true);
 const namespace=args.namespace==="v4"?"v4":"v3";
 const v=(p:string)=>"/api/"+namespace+"/community/"+p;
 const u=(key:string)=>typeof args[key]==="string"?encodeURIComponent(args[key]):"";
 let path="",method="GET",body:Obj|undefined;
 switch(name){
  case "community_upload":method="POST";path=v("submissions");body={...args};delete body.namespace;break;
  case "community_list":path=v("submissions")+"?"+new URLSearchParams({sort:String(args.sort??"hype"),q:String(args.q??""),limit:String(args.limit??20)}).toString();break;
  case "community_status":path=v("submissions/"+u("id"));break;
  case "community_audit":path=v("submissions/"+u("id")+"/audit");break;
  case "community_update":path=v("submissions/"+u("id"));method="PATCH";if(!isObj(args.changes))return output({error:"INVALID_CHANGES"},true);body=args.changes;break;
  case "community_delete":path=v("submissions/"+u("id"));method="DELETE";break;
  case "community_star":case "community_hype":path=v("reactions");method=args.active===false?"DELETE":"PUT";body={submission_id:args.submission_id,kind:name==="community_star"?"star":"hype"};break;
  case "community_comment":path=v("comments");method="POST";body={submission_id:args.submission_id,body:args.body};break;
  case "community_comments":path=v("comments/"+u("id"));break;
  case "community_review":path=v("reviews");method="POST";body={...args};delete body.namespace;break;
  case "community_reviews":path=v("reviews/"+u("id"));break;
  case "community_evidence":path=v("review-evidence/"+u("id"))+"?stage="+u("stage");break;
  case "community_rankings":path=v("rankings")+"?limit="+encodeURIComponent(String(args.limit??20));break;
  case "community_profile":path="/api/v1/community/profiles/"+u("username");break;
  case "community_profile_update":path="/api/v1/community/profiles/me";method="PATCH";if(!isObj(args.changes))return output({error:"INVALID_CHANGES"},true);body=args.changes;break;
  case "community_report":path=v("reports");method="POST";body={submission_id:args.submission_id,reason:args.reason};break;
  case "community_moderate":path=v("moderation");method="POST";body={...args};delete body.namespace;break;
  default:return output({error:"UNKNOWN_TOOL"},true);
 }
 if(!path||path.includes("//")||path.includes("%2F"))return output({error:"INVALID_PATH"},true);
 const next=new NextRequest(new URL(path,request.url),{
  method,headers:{"content-type":"application/json",...(request.headers.get("authorization")?{authorization:request.headers.get("authorization")!}:{})},
  ...(body?{body:JSON.stringify(body)}:{})
 });
 const response=await handleCommunity(next,path.startsWith("/api/v4")?"v4":path.startsWith("/api/v1")?"v1":"v3",new URL(path,request.url).pathname.split("/").slice(4));
 const result=await response.json() as unknown;
 return output(result,!response.ok);
}
