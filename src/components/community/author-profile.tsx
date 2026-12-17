"use client";
import {useCallback,useEffect,useState,type FormEvent} from "react";
import Link from "next/link";
import Image from "next/image";
import {supabaseBrowser} from "@/lib/supabase/client";
import {useAuthUser} from "@/lib/supabase/use-auth";
import {CommunityFollow} from "@/components/community/community-social-ui";
import {ReputationCard} from "@/components/security/security-center-ui";
type Publication={id:string;kind:string;slug:string;title:string;description:string;href:string;status:string;created_at:string|null};
type Profile={id:string|null;username:string;display_name:string;avatar_url:string|null;banner_url:string|null;bio:string;links:Array<{label:string;url:string}>;institutional:boolean;can_manage:boolean;roforge_owner_only:boolean;can_assign_admin:boolean;assigned_admin_id:string|null;assigned_admin_can_transfer:boolean;can_transfer:boolean};
type Payload={profile:Profile;publications:Publication[];admin_options:Array<{id:string;label:string}>};
function messageOf(value:unknown){return value instanceof Error?value.message:"Não foi possível carregar o perfil.";}
async function request(path:string,method="GET",body?:Record<string,unknown>){
 const {data:{session}}=await supabaseBrowser().auth.getSession();
 const headers:Record<string,string>={"Content-Type":"application/json"};
 if(session?.access_token)headers.Authorization="Bearer "+session.access_token;
 const response=await fetch(path,{method,headers,body:body?JSON.stringify(body):undefined,cache:"no-store"});
 const value=await response.json().catch(()=>({error:"Resposta inválida"}));
 if(!response.ok)throw new Error(String(value.error??"Falha ao acessar perfil"));
 return value;
}
export function AuthorProfile({username}:{username:string}){
 const {user}=useAuthUser();
 const [payload,setPayload]=useState<Payload|null>(null),[error,setError]=useState(""),[busy,setBusy]=useState(false),[transferEmail,setTransferEmail]=useState("");
 const [name,setName]=useState(""),[bio,setBio]=useState(""),[avatar,setAvatar]=useState(""),[banner,setBanner]=useState(""),[assignedAdmin,setAssignedAdmin]=useState(""),[adminCanTransfer,setAdminCanTransfer]=useState(false);
 const [links,setLinks]=useState<Array<{label:string;url:string}>>([]);
 const refresh=useCallback(async()=>{
  const result=await request("/api/v1/community/profiles/"+encodeURIComponent(username)) as Payload;
  setPayload(result);setName(result.profile.display_name);setBio(result.profile.bio??"");setAvatar(result.profile.avatar_url??"");setBanner(result.profile.banner_url??"");setLinks(result.profile.links??[]);setAssignedAdmin(result.profile.assigned_admin_id??"");setAdminCanTransfer(result.profile.assigned_admin_can_transfer??false);
 },[username]);
 useEffect(()=>{let active=true;void request("/api/v1/community/profiles/"+encodeURIComponent(username)).then((result:Payload)=>{if(!active)return;setPayload(result);setName(result.profile.display_name);setBio(result.profile.bio??"");setAvatar(result.profile.avatar_url??"");setBanner(result.profile.banner_url??"");setLinks(result.profile.links??[]);setAssignedAdmin(result.profile.assigned_admin_id??"");setAdminCanTransfer(result.profile.assigned_admin_can_transfer??false);}).catch(e=>{if(active)setError(messageOf(e));});return()=>{active=false;};},[username,user?.id]);
 async function save(event:FormEvent){
  event.preventDefault();if(!payload)return;setBusy(true);setError("");
  try{
   const body:Record<string,unknown>={display_name:name,bio,banner_url:banner||null,links};
   if(payload.profile.institutional)body.avatar_url=avatar||null;
   if(payload.profile.can_assign_admin){body.assigned_admin_id=assignedAdmin||null;body.assigned_admin_can_transfer=adminCanTransfer&&!!assignedAdmin;}
   if(transferEmail.trim())body.transfer_email=transferEmail.trim();
   const path=payload.profile.institutional?"/api/v1/community/profiles/"+encodeURIComponent(payload.profile.username):"/api/v1/community/profiles/me";
   await request(path,"PATCH",body);setTransferEmail("");await refresh();
  }catch(e){setError(messageOf(e));}finally{setBusy(false);}
 }
 const title=payload?.profile.display_name??username;
 return <section className="community-section">
  {error&&<p className="community-error" role="alert">{error}</p>}
  {!payload?<p>Carregando perfil...</p>:<>
   <div className="community-profile-banner">{payload.profile.banner_url&&<Image unoptimized width={480} height={270} alt="" src={payload.profile.banner_url}/>}</div>
   <div className="community-profile-heading">{payload.profile.avatar_url&&<Image unoptimized width={96} height={96} className="community-profile-avatar" src={payload.profile.avatar_url} alt={"Avatar de "+title}/>}<div><h1>{title}</h1><p>@{payload.profile.username}</p>{payload.profile.institutional&&<small>Perfil institucional · moderação Roforge</small>}</div></div>
   {payload.profile.id&&<><CommunityFollow authorId={payload.profile.id}/><ReputationCard userId={payload.profile.id}/></>}
   <p>{payload.profile.bio||"Este perfil ainda não adicionou uma apresentação."}</p>
   <div className="community-actions">{payload.profile.links.filter(link=>link.url.startsWith("https://")).map(link=><a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>)}</div>
   {payload.profile.can_manage&&<details className="community-form"><summary>Administrar perfil</summary><form onSubmit={e=>void save(e)}>
    <label>Nome público<input required maxLength={120} value={name} onChange={e=>setName(e.target.value)}/></label>
    <label>Apresentação<textarea maxLength={1600} value={bio} onChange={e=>setBio(e.target.value)}/></label>
    {payload.profile.institutional&&<label>Avatar (HTTPS)<input type="url" value={avatar} onChange={e=>setAvatar(e.target.value)}/></label>}
    <label>Banner (HTTPS)<input type="url" value={banner} onChange={e=>setBanner(e.target.value)}/></label>
    <h3>Links públicos</h3>{links.map((item,index)=><div className="community-two" key={index}><input aria-label="Nome do link" maxLength={40} placeholder="Portfólio" value={item.label} onChange={e=>setLinks(items=>items.map((x,i)=>i===index?{...x,label:e.target.value}:x))}/><input aria-label="URL do link" type="url" placeholder="https://" value={item.url} onChange={e=>setLinks(items=>items.map((x,i)=>i===index?{...x,url:e.target.value}:x))}/></div>)}
    <button type="button" onClick={()=>setLinks(items=>items.length<8?[...items,{label:"",url:""}]:items)}>Adicionar link</button>
    {payload.profile.can_assign_admin&&!payload.profile.roforge_owner_only&&<><label>Admin responsável por este perfil<select value={assignedAdmin} onChange={e=>setAssignedAdmin(e.target.value)}><option value="">Somente owners</option>{payload.admin_options.map(item=><option key={item.id} value={item.id}>{item.label}</option>)}</select></label>{assignedAdmin&&<label className="admin-inline"><input type="checkbox" checked={adminCanTransfer} onChange={e=>setAdminCanTransfer(e.target.checked)}/> Permitir que este admin transfira a conta</label>}</>}
    {payload.profile.institutional&&!payload.profile.roforge_owner_only&&payload.profile.can_transfer&&<label>Transferir para o Gmail confirmado do autor<input type="email" autoComplete="email" placeholder="autor@gmail.com" value={transferEmail} onChange={e=>setTransferEmail(e.target.value)}/><small>A transferência só é concluída quando esse Gmail pertence a uma conta confirmada que já entrou no Roforge ao menos uma vez.</small></label>}
    <button className="community-primary" disabled={busy}>{busy?"Salvando...":"Salvar alterações"}</button>
   </form></details>}
   <h2>Publicações e recursos</h2>
   {payload.publications.length?<div className="community-grid">{payload.publications.map(item=><article className="community-card" key={item.id}><span className="community-kind">{item.kind}</span><h3><Link href={item.href}>{item.title}</Link></h3><p>{item.description}</p></article>)}</div>:<div className="catalog-empty"><strong>Este perfil ainda não possui recursos catalogados.</strong><p>Quando o autor publicar recursos ou entrar na comunidade, eles aparecerão aqui.</p><Link className="community-primary" href="/catalogo/comunidade/enviar">Enviar uma publicação</Link></div>}
  </>}
 </section>;
}
