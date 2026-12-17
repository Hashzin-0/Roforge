"use client";
import {useCallback,useEffect,useMemo,useState} from "react";
import Link from "next/link";
import {useRouter,useSearchParams} from "next/navigation";
import {ArrowLeft,ArrowUpRight,ExternalLink,Plug,Search,X} from "lucide-react";
import {SiteHero} from "@/components/site-hero";
import {CatalogInfoPanel} from "@/components/catalog/catalog-info-panel";
import {MarkdownContent} from "@/components/catalog/markdown-content";
import {CatalogResourceExtras} from "@/components/community/catalog-resource-extras";
import {CommunityDetail} from "@/components/community/community-ui";
import {AvailabilityNotice} from "@/components/catalog/wishlist-ui";
import {CatalogInstallCommands} from "@/components/catalog/catalog-install-commands";
import {SkillDownloadActions} from "@/components/catalog/skill-download-actions";
import type {CatalogItem} from "@/lib/catalog";
import {catalogDisplayMode} from "@/lib/catalog-mode";

export type AdaptiveKind="agent"|"mcp"|"plugin";
type CommunityEntry={id:string;kind:string;title:string;description:string;category:string;status:string;version:string;license:string;source_url?:string|null;availability?: "available"|"development"|"soon";author?:{username:string;display_name:string}|null;roforge_verified?:boolean;};
type AdaptiveItem={id:string;slug:string;title:string;description:string;category:string;author:string;origin:string;sourceUrl?:string;version?:string;availability?: "available"|"development"|"soon";builtIn?:CatalogItem;community?:CommunityEntry};
const labels:Record<AdaptiveKind,{title:string;description:string;singular:string}> ={
 agent:{title:"Agentes",description:"Agentes próprios, externos, parceiros e publicados pela comunidade.",singular:"Agente"},
 mcp:{title:"Servidores MCP",description:"Servidores Model Context Protocol mantidos pelo Roforge e pela comunidade.",singular:"Servidor MCP"},
 plugin:{title:"Plugins",description:"Extensões e integrações Roblox publicadas com auditoria de segurança.",singular:"Plugin"}
};
function playSelectionFeedback(){
 try{
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const context=new window.AudioContext(),oscillator=context.createOscillator(),volume=context.createGain();
  oscillator.type="sine";oscillator.frequency.setValueAtTime(520,context.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(660,context.currentTime+0.055);
  volume.gain.setValueAtTime(0.012,context.currentTime);
  volume.gain.exponentialRampToValueAtTime(0.0001,context.currentTime+0.075);
  oscillator.connect(volume);volume.connect(context.destination);
  oscillator.start();oscillator.stop(context.currentTime+0.078);
  oscillator.onended=()=>{void context.close();};
 }catch{/* Audio remains optional when browser playback is unavailable. */}
}
function ResourceDetail({item,kind}:{item:AdaptiveItem;kind:AdaptiveKind}){
 const built=item.builtIn;
 return <div className="adaptive-detail-content">
 <SiteHero variant="detail" eyebrow={<>{labels[kind].singular.toUpperCase()} / {item.origin.toUpperCase()}</>} title={item.title} description={item.description}
  aside={<CatalogInfoPanel entries={[{label:"Autor / mantenedor",value:item.author},{label:"Origem",value:item.origin},{label:"Categoria",value:item.category},...(item.version?[{label:"Versão",value:item.version}]:[])]} note={built?.note}/>}>
  {built?.tags?.length?<div className="detail-tags">{built.tags.map(tag=><span key={tag}>{tag}</span>)}</div>:null}
  {item.sourceUrl&&<a className="button-secondary detail-source-button" href={item.sourceUrl} target="_blank" rel="noopener noreferrer"><ExternalLink size={15}/>Consultar fonte original<ArrowUpRight size={14}/></a>}
 </SiteHero>
 {item.community?<CommunityDetail id={item.community.id} namespace="v3"/>:<>
  <AvailabilityNotice availability={built?.availability??"available"} resourceKey={"catalog:"+kind+":"+item.slug}/>
  {built?.kind==="agent"&&<SkillDownloadActions kind="agent" slug={item.slug} availability={built.availability} markdownUrl={built.downloadUrl} hasCompletePackage={(built.files?.length??0)>1}/>}
  {built?.content?<section className="detail-content"><div className="detail-content-heading"><h2>Documentação</h2></div><MarkdownContent content={built.content}/></section>:<p>A documentação completa permanece disponível na fonte original.</p>}
  {built?.installCommands&&<CatalogInstallCommands commands={built.installCommands}/>}
  <CatalogResourceExtras resourceKey={"catalog:"+kind+":"+item.slug}/>
 </>}
 </div>;
}
function ResourceTile({item,onOpen,open,kind}:{item:AdaptiveItem;onOpen:()=>void;open:boolean;kind:AdaptiveKind}){
 return <button type="button" className={"adaptive-resource-tile"+(open?" is-selected":"")} onClick={onOpen} aria-label={"Abrir "+labels[kind].singular.toLowerCase()+" "+item.title}>
  <span className="adaptive-resource-type">{item.origin==="community"?"COMUNIDADE":item.origin==="own"?"PRÓPRIO":item.origin==="partner"?"PARCEIRO":"EXTERNO"} <span aria-hidden="true">/</span> {item.category}</span>
  <strong>{item.title}</strong><small>{item.description}</small>
  <span className="adaptive-resource-tile-foot"><span>{item.author}</span><ArrowUpRight size={17}/></span>
 </button>;
}
export function AdaptiveCatalog({kind,items,initialSlug}:{kind:AdaptiveKind;items:CatalogItem[];initialSlug?:string}){
 const router=useRouter(),params=useSearchParams(),[community,setCommunity]=useState<CommunityEntry[]>([]),[communityTotal,setCommunityTotal]=useState(0),[loading,setLoading]=useState(true),[error,setError]=useState("");
 const [search,setSearch]=useState(""),[origin,setOrigin]=useState("all");
 const selectedSlug=initialSlug??params.get("item");
 const reload=useCallback(async()=>{
  setLoading(true);setError("");
  try{
   const response=await fetch("/api/v3/community/submissions?kind="+encodeURIComponent(kind)+"&sort=recent&limit=100",{cache:"no-store"});
   if(!response.ok)throw new Error("Publicações comunitárias temporariamente indisponíveis.");
   const result=await response.json() as {results?:CommunityEntry[];total?:number};
   const approved=(result.results??[]).filter(row=>row.kind===kind&&row.status==="approved");
   setCommunity(approved);setCommunityTotal(Math.max(result.total??approved.length,approved.length));
  }catch(e){setError(e instanceof Error?e.message:"Falha ao consultar a comunidade.");setCommunity([]);setCommunityTotal(0);}
  finally{setLoading(false);}
 },[kind]);
 useEffect(()=>{void reload();},[reload]);
 const resources=useMemo<AdaptiveItem[]>(()=>[
  ...items.map(item=>({id:"catalog:"+item.slug,slug:item.slug,title:item.title,description:item.description,category:item.category,author:item.author,origin:item.origin,sourceUrl:item.sourceUrl,availability:item.availability,builtIn:item})),
  ...community.map(item=>({id:"community:"+item.id,slug:item.id,title:item.title,description:item.description,category:item.category,author:item.author?.display_name??"Comunidade",origin:"community",sourceUrl:item.source_url??undefined,version:item.version,availability:item.availability,community:item}))
 ],[items,community]);
 const approvedCount=items.length+communityTotal;
 const mode=catalogDisplayMode(approvedCount);
 const selected=resources.find(item=>item.slug===selectedSlug);
 const visible=resources.filter(item=>(origin==="all"||item.origin===origin)&&[item.title,item.description,item.category,item.author].join(" ").toLocaleLowerCase("pt-BR").includes(search.toLocaleLowerCase("pt-BR")));
 const root="/catalogo/"+kind;
 const select=(item:AdaptiveItem)=>{
  playSelectionFeedback();
  router.push(mode==="pages"?root+"/"+encodeURIComponent(item.slug):root+"?item="+encodeURIComponent(item.slug),{scroll:false});
 };
 const close=useCallback(()=>router.push(root,{scroll:false}),[root,router]);
 useEffect(()=>{if(!selectedSlug||initialSlug)return;const onKey=(event:KeyboardEvent)=>{if(event.key==="Escape")close();};window.addEventListener("keydown",onKey);return()=>window.removeEventListener("keydown",onKey);},[close,initialSlug,selectedSlug]);
 useEffect(()=>{if(!loading&&mode==="pages"&&!initialSlug&&selectedSlug&&selected)router.replace(root+"/"+encodeURIComponent(selected.slug),{scroll:false});},[loading,mode,initialSlug,selectedSlug,selected,root,router]);
 return <div className="adaptive-catalog" data-mode={mode}>
  {initialSlug&&<div className="detail-back"><Link href={root}><ArrowLeft size={15}/>Todos os {labels[kind].title.toLowerCase()}</Link></div>}
  {!initialSlug&&<header className="adaptive-catalog-header"><div><span className="eyebrow">BIBLIOTECA / {kind.toUpperCase()}</span><h1>{labels[kind].title}</h1><p>{labels[kind].description}</p></div>
   <Link className="community-primary adaptive-publish" href={"/catalogo/comunidade/enviar?kind="+kind}><Plug size={16}/>Publicar {labels[kind].singular.toLowerCase()}</Link></header>}
  {loading&&!selected?<div className="adaptive-loading" role="status">Consultando publicações aprovadas…</div>:<>
  {error&&<p className="community-error" role="alert">{error} Os registros do Roforge continuam disponíveis.</p>}
  {initialSlug?<>{selected?<ResourceDetail item={selected} kind={kind}/>:<p className="catalog-empty">Recurso não encontrado ou não publicado.</p>}</>
  :mode==="empty"?<section className="adaptive-empty"><Plug size={28}/><h2>Ainda não há {labels[kind].title.toLowerCase()} publicados.</h2><p>Publicações passam por auditoria de segurança antes de entrar no catálogo.</p>{kind==="plugin"&&<p>Roforge Studio permanece em desenvolvimento e ainda não está publicado na Creator Store. <a href="https://github.com/Hashzin-0/Roforge/tree/main/plugins/roforge-studio" target="_blank" rel="noopener noreferrer">Código-fonte do plugin</a>.</p>}</section>
  :mode==="single"?<div className="adaptive-single">{resources[0]&&<ResourceDetail item={resources[0]} kind={kind}/>}</div>
  :<section className="adaptive-browse">
    <div className="adaptive-browse-heading"><h2>{approvedCount} recursos publicados</h2><span>{mode==="drawer"?"Detalhes sem sair do catálogo":"Páginas individuais sob demanda"}</span></div>
    <div className="adaptive-filters"><label><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar recursos..." aria-label="Buscar recursos"/></label><select value={origin} onChange={e=>setOrigin(e.target.value)} aria-label="Filtrar por origem"><option value="all">Todas as origens</option><option value="own">Próprias</option><option value="external">Externas</option><option value="partner">Parceiros</option><option value="community">Comunidade</option></select></div>
    <div className="adaptive-resource-scroller">{visible.map(item=><ResourceTile key={item.id} item={item} kind={kind} open={item.slug===selectedSlug} onOpen={()=>select(item)}/>)}</div>
    {!visible.length&&<p>Nenhum recurso corresponde aos filtros.</p>}
    {mode==="pages"&&communityTotal>community.length&&<p className="adaptive-caption">Exibindo as 100 publicações comunitárias mais recentes. Use os filtros para localizar outras publicações.</p>}
   </section>}
  {mode==="drawer"&&!initialSlug&&selected&&<div className="adaptive-drawer-layer"><button className="adaptive-drawer-scrim" type="button" aria-label="Fechar detalhes" onClick={close}/><aside className="adaptive-drawer" role="dialog" aria-modal="true" aria-label={"Detalhes de "+selected.title}><div className="adaptive-drawer-top"><span>{labels[kind].singular} / detalhes</span><button type="button" onClick={close} aria-label="Fechar"><X size={20}/></button></div><ResourceDetail item={selected} kind={kind}/></aside></div>}
  </>}
  <footer className="site-footer"><span>ROFORGE / {kind.toUpperCase()}</span><span>{approvedCount} recurso(s) aprovado(s)</span></footer>
 </div>;
}
