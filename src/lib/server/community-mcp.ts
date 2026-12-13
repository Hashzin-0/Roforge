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
 ["community_comment","Criar comentário com sentimento positivo, negativo ou neutro.",{namespace:text,submission_id:id,body:text,sentiment:text}],
 ["community_comments","Listar comentários.",{namespace:text,id}],
 ["community_review","Enviar avaliação com evidência de uso e de resultado, imagens/vídeos Base64; exige antivírus ativo.",{namespace:text,submission_id:id,rating:text,task_description:text,commentary:text,before:basic,after:basic}],
 ["community_reviews","Listar avaliações verificadas.",{namespace:text,id}],
 ["community_evidence","Obter URL temporária de evidência verificada.",{namespace:text,id,stage:text}],
 ["community_evidence_precheck","Triagem local de evidências antes/depois; não comprova execução nem autenticidade; exige autenticação.",{namespace:text,before:basic,after:basic}],
 ["community_rankings","Consultar classificação Top baseada em Hypes.",{namespace:text,limit:{type:"integer"}}],
 ["community_profile","Consultar perfil público e trabalhos do autor.",{username:text}],
 ["community_profile_update","Editar perfil próprio autenticado.",{changes:basic}],
 ["community_report","Denunciar contribuição.",{namespace:text,submission_id:id,reason:text}],
 ["community_moderate","Moderação institucional, requer permissão administrativa.",{namespace:text,entity:text,id,decision:text,roforge_verified:{type:"boolean"}}],
 ["community_follow","Seguir autor e escolher categorias de novas publicações.",{author_id:id,categories:{type:"array",items:text}}],
 ["community_unfollow","Deixar de seguir autor.",{author_id:id}],
 ["community_follows","Listar autores acompanhados.",{}],
 ["community_notifications","Consultar notificações pessoais.",{limit:{type:"integer"}}],
 ["community_notification_read","Marcar notificação como lida.",{id}],
 ["community_notification_read_all","Marcar todas as notificações como lidas.",{}],
 ["community_watch","Acompanhar atualizações de publicação específica.",{namespace:text,submission_id:id,on_release:{type:"boolean"},on_security:{type:"boolean"},on_support:{type:"boolean"},on_discussion:{type:"boolean"},on_request:{type:"boolean"}}],
 ["community_unwatch","Deixar de acompanhar publicação.",{namespace:text,submission_id:id}],
 ["community_watches","Listar publicações acompanhadas.",{namespace:text}],
 ["community_threads","Listar discussões ou pedidos em grupos; pedidos têm estados não visto/visto, analisando/em andamento e finalizados/recusados/duplicados.",{namespace:text,submission_id:id,kind:text,group:text,status:text}],
 ["community_thread_create","Criar discussão ou pedido comunitário.",{namespace:text,submission_id:id,kind:text,title:text,body:text}],
 ["community_thread_detail","Ler tópico e respostas.",{namespace:text,id}],
 ["community_thread_status","Mudar indicador do tópico em sua mesma página.",{namespace:text,id,status:text}],
 ["community_thread_reply","Responder a discussão ou pedido.",{namespace:text,thread_id:id,body:text}],
 ["community_request_seen","Marcar pedido não visto como visto pelo autor da publicação.",{namespace:text,id}],
 ["community_request_vote","Apoiar ou retirar apoio de pedido.",{namespace:text,thread_id:id,active:{type:"boolean"}}],
 ["community_versions","Listar versões auditadas e changelog.",{namespace:text,submission_id:id}],
 ["community_version_upload","Enviar nova versão para auditoria e publicação, sem herdar aprovação anterior.",{namespace:text,submission_id:id,version:text,changelog:text,files:{type:"array",items:basic}}],
 ["community_version_download","Obter URL temporária para arquivo de versão aprovada.",{namespace:text,submission_id:id,version:text,path:text}],
 ["community_support","Declarar status de suporte do próprio pacote.",{namespace:text,id,status:text}]
] as const;
export const COMMUNITY_WRITE_TOOLS=[
 "community_upload","community_update","community_delete","community_star","community_hype","community_comment",
 "community_review","community_evidence_precheck","community_profile_update","community_report","community_moderate",
 "community_follow","community_unfollow","community_notification_read","community_notification_read_all",
 "community_watch","community_unwatch","community_thread_create","community_thread_status","community_thread_reply","community_request_seen",
 "community_request_vote","community_version_upload","community_support"
] as const;
export const COMMUNITY_TOOL_NAMES=defs.map(d=>d[0]);
const optional=new Set(["namespace","sort","q","limit","active","roforge_verified","categories","group","status","on_release","on_security","on_support","on_discussion","on_request","sentiment"]);
export const communityToolDefinitions=defs.map(([name,description,props])=>({
 name,description,
 inputSchema:{type:"object",properties:props,required:Object.keys(props).filter(key=>!optional.has(key)||(key==="status"&&["community_thread_status","community_support"].includes(name))),additionalProperties:true}
}));
const isObj=(value:unknown):value is Obj=>typeof value==="object"&&value!==null&&!Array.isArray(value);
function output(data:unknown,error=false):ResponseText {
 const string=JSON.stringify(data);
 return {content:[{type:"text",text:string.length>700000?JSON.stringify({error:"RESULT_TOO_LARGE"}):string}],...(error||string.length>700000?{isError:true}:{})};
}
export async function callCommunityTool(request:NextRequest,name:string,args:unknown):Promise<ResponseText>{
 if(!isObj(args))return output({error:"INVALID_INPUT"},true);
 const namespace=(args.namespace==="v3.5"||args.namespace==="v4")?"v3.5":"v3";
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
  case "community_comment":path=v("comments");method="POST";body={submission_id:args.submission_id,body:args.body,sentiment:args.sentiment??"neutral"};break;
  case "community_comments":path=v("comments/"+u("id"));break;
  case "community_review":path=v("reviews");method="POST";body={...args};delete body.namespace;break;
  case "community_reviews":path=v("reviews/"+u("id"));break;
  case "community_evidence":path=v("review-evidence/"+u("id"))+"?stage="+u("stage");break;
  case "community_evidence_precheck":path=v("evidence-precheck");method="POST";body={before:args.before,after:args.after};break;
  case "community_rankings":path=v("rankings")+"?limit="+encodeURIComponent(String(args.limit??20));break;
  case "community_profile":path="/api/v1/community/profiles/"+u("username");break;
  case "community_profile_update":path="/api/v1/community/profiles/me";method="PATCH";if(!isObj(args.changes))return output({error:"INVALID_CHANGES"},true);body=args.changes;break;
  case "community_report":path=v("reports");method="POST";body={submission_id:args.submission_id,reason:args.reason};break;
  case "community_moderate":path=v("moderation");method="POST";body={...args};delete body.namespace;break;
  case "community_follow":path="/api/v1/community/follows/"+u("author_id");method="PUT";body={categories:args.categories??[]};break;
  case "community_unfollow":path="/api/v1/community/follows/"+u("author_id");method="DELETE";break;
  case "community_follows":path="/api/v1/community/follows";break;
  case "community_notifications":path="/api/v1/community/notifications?limit="+encodeURIComponent(String(args.limit??30));break;
  case "community_notification_read":path="/api/v1/community/notifications/"+u("id");method="PATCH";break;
  case "community_notification_read_all":path="/api/v1/community/notifications/read-all";method="POST";break;
  case "community_watch":path=v("watches");method="PUT";body={...args};delete body.namespace;break;
  case "community_unwatch":path=v("watches");method="DELETE";body={submission_id:args.submission_id};break;
  case "community_watches":path=v("watches");break;
  case "community_threads":path=v("threads/"+u("submission_id"))+"?"+new URLSearchParams({kind:String(args.kind??"discussion"),...(args.group?{group:String(args.group)}:{}),...(args.status?{status:String(args.status)}:{})});break;
  case "community_thread_create":path=v("threads");method="POST";body={submission_id:args.submission_id,kind:args.kind,title:args.title,body:args.body};break;
  case "community_thread_detail":path=v("thread/"+u("id"));break;
  case "community_thread_status":path=v("thread/"+u("id"));method="PATCH";body={status:args.status};break;
  case "community_request_seen":path=v("thread/"+u("id")+"/seen");method="POST";break;
  case "community_thread_reply":path=v("thread-replies");method="POST";body={thread_id:args.thread_id,body:args.body};break;
  case "community_request_vote":path=v("request-votes");method=args.active===false?"DELETE":"PUT";body={thread_id:args.thread_id};break;
  case "community_versions":path=v("versions/"+u("submission_id"));break;
  case "community_version_upload":path=v("versions");method="POST";body={submission_id:args.submission_id,version:args.version,changelog:args.changelog,files:args.files};break;
  case "community_version_download":path=v("versions/"+u("submission_id")+"/download")+"?"+new URLSearchParams({version:String(args.version??""),path:String(args.path??"")});break;
  case "community_support":path=v("support/"+u("id"));method="PATCH";body={status:args.status};break;
  default:return output({error:"UNKNOWN_TOOL"},true);
 }
 if(!path||path.includes("//")||path.includes("%2F"))return output({error:"INVALID_PATH"},true);
 const next=new NextRequest(new URL(path,request.url),{
  method,headers:{"content-type":"application/json",...(request.headers.get("authorization")?{authorization:request.headers.get("authorization")!}:{})},
  ...(body?{body:JSON.stringify(body)}:{})
 });
 const response=await handleCommunity(next,path.startsWith("/api/v3.5")?"v3.5":path.startsWith("/api/v1")?"v1":"v3",new URL(path,request.url).pathname.split("/").slice(4));
 const result=await response.json() as unknown;
 return output(result,!response.ok);
}
